import Link from "next/link";
import { db } from "@/lib/db";
import { collections } from "@/lib/cms";
import { PageHead, Panel } from "@/components/admin/ui";

export default async function ContentIndex() {
  const counts = await Promise.all(collections.map((c) =>
    (db() as unknown as Record<string, { count(): Promise<number> }>)[c.model].count().catch(() => 0)));
  return (
    <div className="flex flex-col gap-6">
      <PageHead title="Website content" sub="Edit every section of the website. Changes appear on the live site within a few minutes." />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
        {collections.map((c, i) => (
          <Link key={c.key} href={`/admin/content/${c.key}`} className="group">
            <Panel className="flex h-full flex-col gap-2 p-6 transition group-hover:border-forest">
              <span className="flex items-center justify-between gap-3">
                <span className="font-display text-xl font-bold text-forest">{c.label}</span>
                <span className="rounded-full bg-sand px-2.5 py-1 text-xs font-semibold text-forest">{counts[i]}</span>
              </span>
              <span className="text-sm leading-relaxed text-muted">{c.description}</span>
            </Panel>
          </Link>
        ))}
        <Link href="/admin/settings" className="group">
          <Panel className="flex h-full flex-col gap-2 border-gold bg-[#FFF9EC] p-6 transition group-hover:border-forest">
            <span className="font-display text-xl font-bold text-forest">Site text &amp; contact details</span>
            <span className="text-sm leading-relaxed text-muted">Address, phone numbers, emails, map, social links, homepage and About page text, registrations and partners.</span>
          </Panel>
        </Link>
      </div>
    </div>
  );
}
