import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getCollection } from "@/lib/cms";
import { PageHead } from "@/components/admin/ui";
import CmsForm from "@/components/admin/CmsForm";

type Props = { params: Promise<{ collection: string; id: string }>; searchParams: Promise<{ group?: string }> };

export default async function EditItem({ params, searchParams }: Props) {
  const [{ collection, id }, { group }] = await Promise.all([params, searchParams]);
  const c = getCollection(collection);
  if (!c) notFound();
  let initial: Record<string, unknown> = { published: true };
  if (id === "new") {
    if (group && c.groupField) initial[c.groupField] = group;
  } else {
    const row = await (db() as unknown as Record<string, { findUnique(a: object): Promise<Record<string, unknown> | null> }>)[c.model].findUnique({ where: { id } });
    if (!row) notFound();
    initial = row;
  }
  // Only plain values go to the client form.
  const values: Record<string, string | number | boolean> = { published: Boolean(initial.published ?? true) };
  for (const f of c.fields) {
    const v = initial[f.name];
    values[f.name] = f.type === "number" ? Number(v ?? 0) : f.type === "boolean" ? Boolean(v) : String(v ?? "");
  }
  const slug = typeof initial.slug === "string" ? initial.slug : "";
  return (
    <div className="flex flex-col gap-6">
      <Link href={`/admin/content/${c.key}`} className="text-sm font-semibold text-forest hover:underline">← {c.label}</Link>
      <PageHead title={id === "new" ? `Add ${c.singular}` : `Edit ${c.singular}`} sub={slug ? `Page address: /stories/${slug}` : c.description} />
      <CmsForm collectionKey={c.key} id={id === "new" ? null : id} initial={values} />
    </div>
  );
}
