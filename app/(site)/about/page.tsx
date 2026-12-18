import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import BoardTabs from "@/components/site/BoardTabs";
import Timeline from "@/components/site/Timeline";
import LeadershipMessages from "@/components/site/LeadershipMessages";
import Reveal from "@/components/site/Reveal";
import { ArrowIcon, DownloadIcon, ShieldIcon } from "@/components/site/icons";
import { getAwards, getCaseStories, getDocuments, getMilestones, getPeople, getSettings, lines, pairs, type DocumentRow } from "@/lib/site-data";
import { paragraphs } from "@/lib/format";

export const revalidate = 300;
export const metadata: Metadata = { title: "About Us — Leadership, Board, Reports & Compliance", description: "ARCOD is a registered society (Reg. No. 3/1988) in Rayakottai, Krishnagiri, with 12A, 80G, FCRA and CSR-1 registrations. Meet our leadership and board, and download annual reports and audited statements.", alternates: { canonical: "/about" } };

function DocList({ docs }: { docs: DocumentRow[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3.5">
      {docs.map((r) => (
        <a key={r.id} href={r.fileUrl} target="_blank" rel="noopener" className="flex min-h-11 items-center gap-4 rounded-2xl border border-line bg-white px-5 py-[18px] text-forest transition hover:translate-x-1 hover:border-forest">
          <span className="flex size-11 flex-none items-center justify-center rounded-xl bg-[#FCEFD8] text-amber"><DownloadIcon /></span>
          <span className="flex min-w-0 flex-col gap-1">
            <span className="font-semibold">{r.title}</span>
            <span className="text-[13px] text-[#7C8B84]">PDF{r.period ? ` · ${r.period}` : ""}</span>
            {r.description && <span className="text-[13px] text-muted">{r.description}</span>}
          </span>
        </a>
      ))}
    </div>
  );
}

export default async function AboutPage() {
  const [s, people, milestones, awards, docs, stories] = await Promise.all([getSettings(), getPeople(), getMilestones(), getAwards(), getDocuments(), getCaseStories()]);
  const founder = people.find((p) => p.group === "FOUNDER");
  const leaders = people.filter((p) => p.group === "LEADERSHIP");
  const governing = people.filter((p) => p.group === "GOVERNING");
  const general = people.filter((p) => p.group === "GENERAL");
  const compliance = docs.filter((d) => d.category === "COMPLIANCE");
  const reports = docs.filter((d) => d.category !== "COMPLIANCE");
  const creds = lines(s.credentials);
  const regs = pairs(s.registrations);

  return (
    <>
      <section className="relative overflow-hidden bg-night text-white">
        <Image src="/images/campus-aerial2.jpg" alt="ARCOD campus among the hills" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,35,29,.95)_0%,rgba(10,35,29,.75)_50%,rgba(10,35,29,.2)_100%)]" />
        <Reveal className="wrap relative pb-32 pt-36">
          <div className="eyebrow text-gold">About ARCOD</div>
          <h1 className="mt-5 max-w-[820px] text-[clamp(42px,6vw,84px)] font-extrabold leading-[.98]">38 years of walking with <span className="text-gold">rural Tamil Nadu.</span></h1>
          <p className="mt-7 max-w-[600px] text-[19px] leading-relaxed text-[#E2ECE6]">{s.aboutIntro}</p>
          <nav aria-label="On this page" className="mt-9 flex flex-wrap gap-2">
            {[["#leadership", "Leadership"], ["#board", "Board"], ["#milestones", "Milestones"], ["#awards", "Awards"], ["#compliance", "Compliance"], ["#reports", "Reports"], ["#case-stories", "Case stories"]].map(([h, l]) => (
              <a key={h} href={h} className="rounded-full px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:bg-white hover:text-night">{l}</a>
            ))}
          </nav>
        </Reveal>
      </section>

      <section className="wrap grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 pb-24 pt-24">
        <Reveal className="rounded-3xl border border-line bg-white p-10">
          <h2 className="text-3xl font-extrabold text-forest">Our vision</h2>
          <p className="mt-3.5 text-[17px] leading-[1.7] text-body">{s.vision}</p>
        </Reveal>
        <Reveal delay={0.08} className="rounded-3xl border border-line bg-white p-10">
          <h2 className="text-3xl font-extrabold text-forest">Our mission</h2>
          <p className="mt-3.5 text-[17px] leading-[1.7] text-body">{s.mission}</p>
        </Reveal>
        <Reveal delay={0.16} className="rounded-3xl bg-forest p-10 text-white">
          <h2 className="text-3xl font-extrabold">Our approach</h2>
          <ul className="mt-4 flex flex-col gap-3 text-base text-[#E2ECE6]">
            {pairs(s.approach).map(([a, b]) => <li key={a}><strong className="text-gold">{a}</strong>{b && <> → {b}</>}</li>)}
          </ul>
        </Reveal>
      </section>

      {founder && (
        <section className="bg-sand">
          <div className="wrap flex flex-wrap items-center gap-14 py-24">
            <Reveal className="max-w-[440px] flex-[1_1_340px]">
              <div className="relative aspect-square overflow-hidden rounded-[28px] bg-white">
                {founder.photoUrl && <Image src={founder.photoUrl} alt={founder.name} fill sizes="440px" className="object-cover" />}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="flex-[1_1_480px]">
              <div className="eyebrow">{founder.heading || "Our founder"}</div>
              <h2 className="h-section mt-4 text-forest">{founder.name}</h2>
              {founder.education && <p className="mt-2 text-[15px] text-[#6B7B74]">{founder.education}</p>}
              {founder.role && <p className="mt-1 text-[15px] font-semibold text-amber">{founder.role}</p>}
              {founder.quote && <p className="mt-7 font-display text-[clamp(22px,2.2vw,28px)] font-semibold leading-snug text-forest">“{founder.quote}”</p>}
              {paragraphs(founder.message).map((p, i) => <p key={i} className="mt-5 text-[17px] leading-[1.7] text-body">{p}</p>)}
            </Reveal>
          </div>
        </section>
      )}

      {leaders.length > 0 && (
        <section id="leadership" className="wrap scroll-mt-24 pt-24">
          <div className="eyebrow">Messages from our leadership</div>
          <h2 className="h-section mt-4 max-w-[760px] text-forest">Why we do this work — in their own words.</h2>
          <LeadershipMessages people={leaders} />
        </section>
      )}

      <section id="board" className="wrap scroll-mt-24 py-24"><BoardTabs governing={governing} general={general} /></section>

      <section id="milestones" className="scroll-mt-20 bg-night text-white"><div className="wrap py-24"><Timeline milestones={milestones} /></div></section>

      <section id="awards" className="wrap scroll-mt-24 py-24">
        <div className="eyebrow">Recognition</div>
        <h2 className="h-section mt-4 text-forest">Awards &amp; appreciation</h2>
        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
          {awards.filter((a) => a.imageUrl).map((a, i) => (
            <Reveal key={a.id} delay={i * 0.06} className="overflow-hidden rounded-[22px] border border-line bg-white">
              <div className="relative h-60 bg-[#F4F1E8]"><Image src={a.imageUrl} alt={`${a.title}, ${a.year}`} fill sizes="400px" className="object-contain p-3.5" /></div>
              <div className="p-5">
                <span className="font-display text-[28px] font-extrabold text-gold">{a.year}</span>
                <p className="mt-1.5 font-semibold text-forest">{a.title}</p>
                <p className="mt-1 text-sm text-muted">{a.by}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
          {awards.filter((a) => !a.imageUrl).map((a) => (
            <div key={a.id} className="flex items-center gap-3.5 rounded-2xl border border-line bg-white px-5 py-4">
              <span className="font-display text-[28px] font-extrabold text-gold">{a.year}</span>
              <span><strong className="text-forest">{a.title}</strong><br /><span className="text-sm text-muted">{a.by}</span></span>
            </div>
          ))}
        </div>
      </section>

      {/* Compliance */}
      <section id="compliance" className="scroll-mt-24 bg-sand">
        <div className="wrap flex flex-wrap gap-14 py-24">
          <div className="flex-[1_1_340px]">
            <div className="eyebrow">Compliance</div>
            <h2 className="h-section mt-4 text-forest">Registrations &amp; accreditations</h2>
            <p className="mt-[18px] text-[17px] leading-[1.7] text-body">Association for Rural Community Development is a registered society that meets all statutory requirements for receiving Indian and foreign contributions.</p>
          </div>
          <div className="flex flex-[1_1_520px] flex-col gap-5">
            {regs.length > 0 && (
              <div className="overflow-hidden rounded-2xl border border-line bg-white">
                <table className="w-full text-left text-[15px]">
                  <caption className="sr-only">Registration numbers</caption>
                  <tbody className="divide-y divide-line">
                    {regs.map(([name, num]) => (
                      <tr key={name}>
                        <th scope="row" className="px-5 py-3.5 font-medium text-body">{name}</th>
                        <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-forest">{num}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.auditor && <p className="text-[15px] text-body"><span className="font-semibold text-forest">Statutory auditor:</span> {s.auditor}</p>}
            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
              {creds.map((c) => (
                <div key={c} className="flex items-center gap-3.5 rounded-2xl border border-line bg-white px-5 py-4">
                  <span className="flex size-10 flex-none items-center justify-center rounded-xl bg-[#E1EEE6] text-forest"><ShieldIcon size={20} /></span>
                  <span className="text-[15px] font-semibold text-forest">{c}</span>
                </div>
              ))}
            </div>
            {compliance.length > 0 && <DocList docs={compliance} />}
          </div>
        </div>
      </section>

      {/* Reports */}
      <section id="reports" className="wrap scroll-mt-24 flex flex-wrap gap-14 py-24">
        <div className="flex-[1_1_340px]">
          <div className="eyebrow">Transparency</div>
          <h2 className="h-section mt-4 text-forest">Annual reports &amp; audited statements</h2>
          <p className="mt-[18px] text-[17px] leading-[1.7] text-body">{s.fundsNote}</p>
        </div>
        <div className="flex-[1_1_520px]">{reports.length ? <DocList docs={reports} /> : <p className="text-muted">Reports will be published here soon.</p>}</div>
      </section>

      {/* Case stories */}
      {stories.length > 0 && (
        <section id="case-stories" className="scroll-mt-24 bg-forest text-white">
          <div className="wrap py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <div className="eyebrow text-gold">Case stories</div>
                <h2 className="h-section mt-4 max-w-[720px]">Lives we have walked alongside.</h2>
              </div>
              <Link href="/stories" className="btn-ghost">All stories</Link>
            </div>
            <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
              {stories.slice(0, 3).map((st, i) => (
                <Reveal key={st.id} delay={i * 0.08}>
                  <Link href={`/stories/${st.slug}`} className="zoom group flex h-full flex-col overflow-hidden rounded-[22px] bg-night/60 ring-1 ring-white/10">
                    <div className="relative h-52 overflow-hidden bg-[#1C4A3E]">{st.coverUrl && <Image src={st.coverUrl} alt={st.title} fill sizes="400px" className="object-cover" />}</div>
                    <div className="flex flex-1 flex-col gap-2.5 p-6">
                      <span className="eyebrow text-gold">{st.programme}</span>
                      <span className="font-display text-xl font-bold leading-tight text-white">{st.title}</span>
                      <span className="text-[15px] leading-relaxed text-sage">{st.summary}</span>
                      <span className="mt-auto flex items-center gap-1.5 pt-2 text-sm font-semibold text-gold">Read the story <ArrowIcon size={14} /></span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
