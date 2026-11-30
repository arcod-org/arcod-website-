import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getCollection } from "@/lib/cms";
import { PageHead, Panel } from "@/components/admin/ui";
import ActionButton from "@/components/admin/ActionButton";
import { deleteCmsItem, moveCmsItem, toggleCmsPublished } from "../../../cms-actions";

type Props = { params: Promise<{ collection: string }>; searchParams: Promise<{ group?: string }> };
type Row = Record<string, unknown> & { id: string; published: boolean };

export default async function CollectionList({ params, searchParams }: Props) {
  const [{ collection }, { group }] = await Promise.all([params, searchParams]);
  const c = getCollection(collection);
  if (!c) notFound();
  const rows = await (db() as unknown as Record<string, { findMany(a: object): Promise<Row[]> }>)[c.model]
    .findMany({ orderBy: [{ sort: "asc" }, { createdAt: "asc" }] });
  const gf = c.groupField ? c.fields.find((f) => f.name === c.groupField) : undefined;
  const label = (field: string, v: unknown) => c.fields.find((f) => f.name === field)?.options?.find((o) => o.value === v)?.label ?? String(v ?? "");
  const shown = group && gf ? rows.filter((r) => r[gf.name] === group) : rows;

  return (
    <div className="flex flex-col gap-6">
      <Link href="/admin/content" className="text-sm font-semibold text-forest hover:underline">← All content</Link>
      <PageHead title={c.label} sub={c.description}>
        <Link href={`/admin/content/${c.key}/new${group ? `?group=${group}` : ""}`} className="btn-dark">+ Add {c.singular}</Link>
      </PageHead>

      {gf && (
        <div className="flex flex-wrap gap-2">
          <Link href={`/admin/content/${c.key}`} className={`chip inline-flex items-center border-line ${!group ? "bg-forest text-white" : ""}`}>All ({rows.length})</Link>
          {gf.options!.map((o) => {
            const n = rows.filter((r) => r[gf.name] === o.value).length;
            return <Link key={o.value} href={`/admin/content/${c.key}?group=${o.value}`} className={`chip inline-flex items-center border-line ${group === o.value ? "bg-forest text-white" : ""}`}>{o.label} ({n})</Link>;
          })}
        </div>
      )}

      <Panel className="divide-y divide-line">
        {shown.length === 0 && <p className="p-8 text-center text-muted">Nothing here yet. Click “Add {c.singular}”.</p>}
        {shown.map((r) => {
          const img = c.imageField ? String(r[c.imageField] ?? "") : "";
          return (
            <div key={r.id} className={`flex flex-wrap items-center gap-4 p-4 ${r.published ? "" : "opacity-60"}`}>
              {c.imageField && (
                <span className="relative size-16 flex-none overflow-hidden rounded-xl bg-sand">
                  {img && <Image src={img} alt="" fill sizes="64px" className="object-cover" />}
                </span>
              )}
              <Link href={`/admin/content/${c.key}/${r.id}`} className="flex min-w-[200px] flex-1 flex-col gap-0.5">
                <span className="font-semibold text-forest">{String(r[c.titleField] || "(untitled)")}</span>
                <span className="text-[13px] text-muted">{c.subFields.map((f) => label(f, r[f])).filter(Boolean).join(" · ")}</span>
              </Link>
              <span className={`rounded-full px-2.5 py-1.5 text-xs font-semibold ${r.published ? "bg-[#E1EEE6] text-[#1E5A40]" : "bg-[#ECEBE6] text-muted"}`}>{r.published ? "Shown" : "Hidden"}</span>
              <span className="flex flex-wrap gap-1">
                <ActionButton label="Move up" action={moveCmsItem.bind(null, c.key, r.id, -1)} className="bg-sand text-forest">↑</ActionButton>
                <ActionButton label="Move down" action={moveCmsItem.bind(null, c.key, r.id, 1)} className="bg-sand text-forest">↓</ActionButton>
                <Link href={`/admin/content/${c.key}/${r.id}`} className="inline-flex min-h-11 items-center rounded-[10px] bg-sand px-3 text-[13px] font-semibold text-forest">Edit</Link>
                <ActionButton label={r.published ? "Hide from website" : "Show on website"} action={toggleCmsPublished.bind(null, c.key, r.id)} className="bg-sand text-forest">{r.published ? "Hide" : "Show"}</ActionButton>
                <ActionButton label="Delete" confirmText={`Delete this ${c.singular}? This cannot be undone.`} action={deleteCmsItem.bind(null, c.key, r.id)} className="bg-[#FBE9E7] text-[#A3261A]">Delete</ActionButton>
              </span>
            </div>
          );
        })}
      </Panel>
      <p className="text-[13px] text-muted">Tip: use ↑ ↓ to change the order items appear on the website. “Hide” keeps an item but removes it from the website.</p>
    </div>
  );
}
