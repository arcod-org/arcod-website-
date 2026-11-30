"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { adminBucket } from "@/lib/firebase-admin";
import { getCollection, settingSections, type Collection, type Field } from "@/lib/cms";
import { slugify } from "@/lib/utils";

export type CmsResult = { ok?: boolean; error?: string; id?: string };
type Row = Record<string, unknown> & { id: string; sort: number };

/** Minimal typed view of the Prisma delegates used by the content manager. */
type Delegate = {
  findMany(a?: object): Promise<Row[]>;
  findUnique(a: object): Promise<Row | null>;
  findFirst(a: object): Promise<Row | null>;
  create(a: object): Promise<Row>;
  update(a: object): Promise<Row>;
  delete(a: object): Promise<Row>;
};
const delegate = (c: Collection) => (db() as unknown as Record<string, Delegate>)[c.model];

/** Every public page reads this content, so refresh the whole site. */
function refreshSite() {
  revalidatePath("/", "layout");
}

/** Firebase download URL → storage path (only for files we uploaded under media/). */
function storagePathFromUrl(url: unknown): string | null {
  if (typeof url !== "string") return null;
  const m = url.match(/^https:\/\/firebasestorage\.googleapis\.com\/v0\/b\/[^/]+\/o\/([^?]+)/);
  if (!m) return null;
  const path = decodeURIComponent(m[1]);
  return path.startsWith("media/") ? path : null;
}
async function deleteFileByUrl(url: unknown) {
  const path = storagePathFromUrl(url);
  if (!path) return;
  try { await adminBucket().file(path).delete({ ignoreNotFound: true }); } catch (e) { console.error("[storage delete]", e); }
}
const fileFields = (c: Collection) => c.fields.filter((f) => f.type === "image" || f.type === "file").map((f) => f.name);

const link = z.string().trim().max(1500).refine((v) => v === "" || v.startsWith("/") || /^https:\/\//.test(v), "Upload a file, or paste a link starting with https:// (or a /images/… path)");

function fieldSchema(f: Field): z.ZodTypeAny {
  if (f.type === "number") {
    const n = z.coerce.number({ invalid_type_error: `${f.label}: enter a number` }).int(`${f.label}: whole numbers only`).min(0).max(100_000_000);
    return f.required ? n : n.default(0);
  }
  if (f.type === "boolean") return z.boolean().default(false);
  if (f.type === "select") {
    const values = (f.options ?? []).map((o) => o.value) as [string, ...string[]];
    return z.enum(values, { errorMap: () => ({ message: `Choose ${f.label.toLowerCase()}` }) });
  }
  let s: z.ZodTypeAny = f.type === "image" || f.type === "file" || f.link ? link : z.string().trim().max(f.max ?? 2000, `${f.label} is too long (max ${f.max ?? 2000} characters)`);
  if (f.required) s = (s as z.ZodString).refine((v: string) => v.length > 0, f.type === "image" || f.type === "file" ? `${f.label}: please upload a file` : `${f.label} is required`);
  return s.default("");
}
const schemaFor = (c: Collection) => z.object({
  ...Object.fromEntries(c.fields.map((f) => [f.name, fieldSchema(f)])),
  published: z.boolean().default(true),
});

async function uniqueSlug(d: Delegate, base: string) {
  const root = slugify(base).slice(0, 80) || "story";
  let slug = root;
  for (let i = 2; await d.findUnique({ where: { slug } }); i++) slug = `${root}-${i}`;
  return slug;
}

export async function saveCmsItem(key: string, id: string | null, input: Record<string, unknown>): Promise<CmsResult> {
  await requireAdmin();
  const c = getCollection(key);
  if (!c) return { error: "Unknown section" };
  const parsed = schemaFor(c).safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const data = parsed.data as Record<string, unknown>;
  const d = delegate(c);
  try {
    if (id) {
      const prev = await d.findUnique({ where: { id } });
      if (!prev) return { error: "This item no longer exists." };
      await d.update({ where: { id }, data });
      // Remove replaced uploads from storage so it doesn't fill up.
      for (const f of fileFields(c)) if (prev[f] && prev[f] !== data[f]) await deleteFileByUrl(prev[f]);
      refreshSite();
      return { ok: true, id };
    }
    const last = await d.findFirst({ orderBy: { sort: "desc" }, select: { sort: true } });
    const extra: Record<string, unknown> = { sort: (Number(last?.sort) || 0) + 10 };
    if (c.slugFrom) extra.slug = await uniqueSlug(d, String(data[c.slugFrom] ?? ""));
    const row = await d.create({ data: { ...data, ...extra } });
    refreshSite();
    return { ok: true, id: row.id };
  } catch (e) {
    console.error("[cms save]", e);
    return { error: "Could not save. Please try again." };
  }
}

export async function deleteCmsItem(key: string, id: string): Promise<CmsResult> {
  await requireAdmin();
  const c = getCollection(key);
  if (!c) return { error: "Unknown section" };
  const d = delegate(c);
  const prev = await d.findUnique({ where: { id } });
  if (!prev) return { ok: true };
  await d.delete({ where: { id } });
  for (const f of fileFields(c)) await deleteFileByUrl(prev[f]);
  refreshSite();
  revalidatePath(`/admin/content/${key}`);
  return { ok: true };
}

export async function toggleCmsPublished(key: string, id: string): Promise<CmsResult> {
  await requireAdmin();
  const c = getCollection(key);
  if (!c) return { error: "Unknown section" };
  const d = delegate(c);
  const prev = await d.findUnique({ where: { id } });
  if (!prev) return { error: "Not found" };
  await d.update({ where: { id }, data: { published: !prev.published } });
  refreshSite();
  revalidatePath(`/admin/content/${key}`);
  return { ok: true };
}

/** Moves an item one place up or down in the display order. */
export async function moveCmsItem(key: string, id: string, dir: -1 | 1): Promise<CmsResult> {
  await requireAdmin();
  const c = getCollection(key);
  if (!c) return { error: "Unknown section" };
  const d = delegate(c);
  const g = c.groupField;
  const rows = await d.findMany({ orderBy: [{ sort: "asc" }, { createdAt: "asc" }], select: { id: true, sort: true, ...(g ? { [g]: true } : {}) } });
  const i = rows.findIndex((r) => r.id === id);
  if (i < 0) return { ok: true };
  // Swap with the nearest item in the same group (e.g. Governing Body), since that's the order visitors see.
  let j = i + dir;
  while (g && j >= 0 && j < rows.length && rows[j][g] !== rows[i][g]) j += dir;
  if (j < 0 || j >= rows.length) return { ok: true };
  [rows[i], rows[j]] = [rows[j], rows[i]];
  await db().$transaction(rows.map((r, k) => (db() as unknown as Record<string, { update(a: object): never }>)[c.model].update({ where: { id: r.id }, data: { sort: (k + 1) * 10 } })));
  refreshSite();
  revalidatePath(`/admin/content/${key}`);
  return { ok: true };
}

const settingLabels = new Map(settingSections.flatMap((s) => s.fields.map((f) => [f.key, f.label] as const)));
const settingKeys = new Set(settingLabels.keys());

export async function saveSettings(values: Record<string, string>): Promise<CmsResult> {
  await requireAdmin();
  const entries = Object.entries(values).filter(([k]) => settingKeys.has(k));
  for (const [k, v] of entries) {
    if (typeof v !== "string" || v.length > 10000) return { error: `“${settingLabels.get(k)}” is too long.` };
  }
  const email = values.notifyEmail?.trim();
  if (email && !z.string().email().safeParse(email).success) return { error: "“Contact-form messages are emailed to” must be a valid email address." };
  for (const k of ["mapLink", "mapEmbed", "razorpayUrl", "facebook", "instagram", "youtube"]) {
    const v = values[k]?.trim();
    if (v && !/^https:\/\//.test(v)) return { error: `“${settingLabels.get(k)}” must be a link starting with https://` };
  }
  try {
    await db().$transaction(entries.map(([key, value]) => db().setting.upsert({ where: { key }, update: { value: value.trim() }, create: { key, value: value.trim() } })));
  } catch (e) {
    console.error("[settings save]", e);
    return { error: "Could not save. Please try again." };
  }
  refreshSite();
  return { ok: true };
}
