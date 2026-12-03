import "server-only";
import { db } from "./db";
import { curatedGallery } from "./content";
import {
  settingDefaults, defaultHeroSlides, defaultStats, defaultHighlights, defaultProgrammes, defaultPeople,
  defaultMilestones, defaultAwards, defaultDocuments, defaultCaseStories, defaultPartners, termsTextV1,
} from "./defaults";

export const SEED_FLAG = "__seeded_v1";
export const PATCH_V2_FLAG = "__patch_v2_partners";
export const PATCH_V3_FLAG = "__patch_v3_registration_pdf";
export const PATCH_V5_FLAG = "__patch_v5_terms_domestic";
export const PATCH_V6_FLAG = "__patch_v6_domain_arcod_net";

const sorted = <T extends object>(rows: T[]) => rows.map((r, i) => ({ ...r, sort: (i + 1) * 10 }));
const featuredOnHome = new Set(["/images/lamp-trip.jpg", "/images/lamp-kabaddi1.jpg", "/images/lamp-dance.jpg", "/images/ev-walkathon.jpg", "/images/ag-tomato.jpg"]);

/**
 * Copies the starting content into the database exactly once (guarded by a flag), so
 * ARCOD can edit everything from the admin panel. Tables that already have rows are skipped.
 * Called automatically when an admin opens the panel.
 */
export async function ensureSeeded() {
  const prisma = db();
  if (await prisma.setting.findUnique({ where: { key: SEED_FLAG } })) return;

  await prisma.$transaction(async (tx) => {
    if (await tx.setting.findUnique({ where: { key: SEED_FLAG } })) return;
    const empty = async (n: Promise<number>) => (await n) === 0;

    for (const [key, value] of Object.entries(settingDefaults)) {
      await tx.setting.upsert({ where: { key }, update: {}, create: { key, value } });
    }
    if (await empty(tx.heroSlide.count())) await tx.heroSlide.createMany({ data: sorted(defaultHeroSlides) });
    if (await empty(tx.stat.count())) await tx.stat.createMany({ data: sorted(defaultStats) });
    if (await empty(tx.highlight.count())) await tx.highlight.createMany({ data: sorted(defaultHighlights) });
    if (await empty(tx.programme.count())) await tx.programme.createMany({ data: sorted(defaultProgrammes) });
    if (await empty(tx.person.count())) await tx.person.createMany({ data: sorted(defaultPeople) });
    if (await empty(tx.milestone.count())) await tx.milestone.createMany({ data: sorted(defaultMilestones) });
    if (await empty(tx.award.count())) await tx.award.createMany({ data: sorted(defaultAwards) });
    if (await empty(tx.document.count())) await tx.document.createMany({ data: sorted(defaultDocuments) });
    if (await empty(tx.caseStory.count())) await tx.caseStory.createMany({ data: sorted(defaultCaseStories) });
    if (await empty(tx.media.count())) {
      const base = Date.now();
      await tx.media.createMany({
        data: curatedGallery.map((g, i) => ({
          title: g.title,
          caption: "caption" in g ? g.caption : "",
          album: g.album,
          type: "PHOTO" as const,
          url: g.src,
          featured: featuredOnHome.has(g.src),
          publishAt: new Date(base - i * 60_000), // keeps the curated order (newest first)
        })),
      });
    }
    await tx.setting.create({ data: { key: SEED_FLAG, value: new Date().toISOString() } });
  }, { timeout: 30_000 });
}

/**
 * Update 2 (30 Nov 2026), applied once on the next admin visit:
 * adds partner logos, Sujay's qualification and the new Ashoka photo — only where ARCOD
 * hasn't already changed those values themselves.
 */
export async function applyPatches() {
  await applyPatchV2();
  await applyPatchV3();
  await applyPatchV5();
  await applyPatchV6();
}

/** Update 6 (3 Dec 2026): the website's address is arcod.net, not arcod.in — fix it in the saved legal pages. */
async function applyPatchV6() {
  const prisma = db();
  if (await prisma.setting.findUnique({ where: { key: PATCH_V6_FLAG } })) return;
  await prisma.$transaction(async (tx) => {
    if (await tx.setting.findUnique({ where: { key: PATCH_V6_FLAG } })) return;
    for (const key of ["privacyText", "termsText", "refundText"]) {
      const row = await tx.setting.findUnique({ where: { key } });
      if (row && /\barcod\.in\b/.test(row.value)) {
        await tx.setting.update({ where: { key }, data: { value: row.value.replace(/\barcod\.in\b/g, "arcod.net") } });
      }
    }
    await tx.setting.create({ data: { key: PATCH_V6_FLAG, value: new Date().toISOString() } });
  }, { timeout: 30_000 });
}

/** Update 5 (1 Dec 2026): Terms now say online donations are for Indian donors — only if ARCOD hasn't edited the Terms. */
async function applyPatchV5() {
  const prisma = db();
  if (await prisma.setting.findUnique({ where: { key: PATCH_V5_FLAG } })) return;
  await prisma.$transaction(async (tx) => {
    if (await tx.setting.findUnique({ where: { key: PATCH_V5_FLAG } })) return;
    const saved = await tx.setting.findUnique({ where: { key: "termsText" } });
    if (saved && saved.value.trim() === termsTextV1.trim()) {
      await tx.setting.update({ where: { key: "termsText" }, data: { value: settingDefaults.termsText } });
    }
    await tx.setting.create({ data: { key: PATCH_V5_FLAG, value: new Date().toISOString() } });
  }, { timeout: 30_000 });
}

/** Update 3 (1 Dec 2026): adds the registration-details PDF under Compliance, once. */
async function applyPatchV3() {
  const prisma = db();
  if (await prisma.setting.findUnique({ where: { key: PATCH_V3_FLAG } })) return;
  await prisma.$transaction(async (tx) => {
    if (await tx.setting.findUnique({ where: { key: PATCH_V3_FLAG } })) return;
    const doc = defaultDocuments.find((d) => d.fileUrl === "/reports/registration-details.pdf")!;
    if (!(await tx.document.findFirst({ where: { fileUrl: doc.fileUrl } }))) {
      const last = await tx.document.findFirst({ orderBy: { sort: "desc" }, select: { sort: true } });
      await tx.document.create({ data: { ...doc, sort: (last?.sort ?? 0) + 10 } });
    }
    await tx.setting.create({ data: { key: PATCH_V3_FLAG, value: new Date().toISOString() } });
  }, { timeout: 30_000 });
}

async function applyPatchV2() {
  const prisma = db();
  if (await prisma.setting.findUnique({ where: { key: PATCH_V2_FLAG } })) return;
  await prisma.$transaction(async (tx) => {
    if (await tx.setting.findUnique({ where: { key: PATCH_V2_FLAG } })) return;
    if ((await tx.partner.count()) === 0) await tx.partner.createMany({ data: sorted(defaultPartners) });
    await tx.person.updateMany({ where: { name: "Sujay", education: "" }, data: { education: "B.E." } });
    await tx.caseStory.updateMany({
      where: { slug: "ashoka-koppakarai-sustainable-agriculture", coverUrl: "/images/ag-panchakavya.jpg" },
      data: { coverUrl: "/images/ag-ashoka-koppakarai.jpg" },
    });
    await tx.setting.create({ data: { key: PATCH_V2_FLAG, value: new Date().toISOString() } });
  }, { timeout: 30_000 });
}
