import type { MetadataRoute } from "next";
import { db, hasDatabase } from "@/lib/db";
import { getCaseStories } from "@/lib/site-data";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://arcod.net";
  const pages = ["", "/about", "/programmes", "/stories", "/events", "/gallery", "/contact", "/privacy", "/terms", "/refund-policy"].map((p) => ({ url: base + p, lastModified: new Date() }));
  let events: MetadataRoute.Sitemap = [];
  if (hasDatabase()) {
    try {
      const rows = await db().event.findMany({ where: { status: "PUBLISHED", publishAt: { lte: new Date() } }, select: { slug: true, updatedAt: true } });
      events = rows.map((e) => ({ url: `${base}/events/${e.slug}`, lastModified: e.updatedAt }));
    } catch {}
  }
  const stories = (await getCaseStories()).map((s) => ({ url: `${base}/stories/${s.slug}`, lastModified: new Date() }));
  return [...pages, ...stories, ...events];
}
