import "server-only";
import { cache } from "react";
import { db, hasDatabase } from "./db";
import {
  settingDefaults, defaultHeroSlides, defaultStats, defaultHighlights, defaultProgrammes, defaultPeople,
  defaultMilestones, defaultAwards, defaultDocuments, defaultCaseStories, defaultPartners,
} from "./defaults";
import { PATCH_V2_FLAG, SEED_FLAG } from "./seed";

// Public content getters. Until the database has been seeded (first admin login), or if it is
// unreachable, these return the starting content from lib/defaults.ts so the site never looks empty.

export type HeroSlideRow = { id: string; imageUrl: string; alt: string; caption: string };
export type StatRow = { id: string; value: number; suffix: string; label: string };
export type HighlightRow = { id: string; area: string; title: string; tag: string; imageUrl: string; body: string };
export type ProgrammeRow = { id: string; title: string; theme: string; years: string; phase: string; imageUrl: string; location: string; partner: string; body: string };
export type PersonRow = { id: string; group: string; name: string; education: string; role: string; photoUrl: string; heading: string; quote: string; message: string };
export type MilestoneRow = { id: string; year: string; title: string; body: string; supportedBy: string };
export type AwardRow = { id: string; year: string; title: string; by: string; imageUrl: string };
export type DocumentRow = { id: string; title: string; category: string; period: string; description: string; fileUrl: string };
export type PartnerRow = { id: string; name: string; logoUrl: string; website: string };
export type CaseStoryRow = { id: string; slug: string; title: string; subtitle: string; programme: string; summary: string; body: string; quote: string; quoteBy: string; coverUrl: string; fileUrl: string };

const withIds = <T extends object>(rows: T[], prefix: string) => rows.map((r, i) => ({ id: `${prefix}-${i}`, ...r }));

const isSeeded = cache(async () => {
  if (!hasDatabase()) return false;
  try {
    return !!(await db().setting.findUnique({ where: { key: SEED_FLAG } }));
  } catch (e) {
    console.error("[site-data]", e);
    return false;
  }
});

export const isContentSeeded = () => isSeeded();

async function load<T>(query: () => Promise<T[]>, fallback: T[]): Promise<T[]> {
  if (!(await isSeeded())) return fallback;
  try {
    return await query();
  } catch (e) {
    console.error("[site-data]", e);
    return fallback;
  }
}

const live = { where: { published: true }, orderBy: [{ sort: "asc" as const }, { createdAt: "asc" as const }] };

export const getSettings = cache(async (): Promise<Record<string, string>> => {
  const s = { ...settingDefaults };
  if (!(await isSeeded())) return s;
  try {
    for (const row of await db().setting.findMany()) if (row.key in s) s[row.key] = row.value;
  } catch (e) {
    console.error("[site-data]", e);
  }
  return s;
});

export const getHeroSlides = cache(() => load<HeroSlideRow>(() => db().heroSlide.findMany(live), withIds(defaultHeroSlides, "hero")));
export const getStats = cache(() => load<StatRow>(() => db().stat.findMany(live), withIds(defaultStats, "stat")));
export const getHighlights = cache(() => load<HighlightRow>(() => db().highlight.findMany(live), withIds(defaultHighlights, "hl")));
export const getProgrammes = cache(() => load<ProgrammeRow>(() => db().programme.findMany(live), withIds(defaultProgrammes, "prog")));
export const getMilestones = cache(() => load<MilestoneRow>(() => db().milestone.findMany(live), withIds(defaultMilestones, "ms")));
export const getAwards = cache(() => load<AwardRow>(() => db().award.findMany(live), withIds(defaultAwards, "aw")));
export const getDocuments = cache(() => load<DocumentRow>(() => db().document.findMany(live), withIds(defaultDocuments, "doc")));
export const getCaseStories = cache(() => load<CaseStoryRow>(() => db().caseStory.findMany(live), withIds(defaultCaseStories, "cs")));
export const getPeople = cache(() =>
  load<PersonRow>(
    () => db().person.findMany(live),
    withIds(defaultPeople.map((p) => ({ heading: "", quote: "", message: "", ...p })), "person"),
  ),
);

/** Partner logos. Until update 2 has been applied (next admin visit), show the starting logos. */
export const getPartners = cache(async (): Promise<PartnerRow[]> => {
  const fallback = withIds(defaultPartners, "partner");
  if (!hasDatabase()) return fallback;
  try {
    if (!(await db().setting.findUnique({ where: { key: PATCH_V2_FLAG } }))) return fallback;
    return await db().partner.findMany(live);
  } catch (e) {
    console.error("[site-data]", e);
    return fallback;
  }
});

export async function getCaseStory(slug: string) {
  return (await getCaseStories()).find((s) => s.slug === slug) ?? null;
}

/** "a\nb" → ["a","b"]; "x | y" lines → [["x","y"]] */
export const lines = (v: string) => v.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
export const pairs = (v: string) => lines(v).map((l) => { const [a, ...b] = l.split("|"); return [a.trim(), b.join("|").trim()] as [string, string]; });
