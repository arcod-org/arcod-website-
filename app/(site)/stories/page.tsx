import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/site/Reveal";
import { ArrowIcon } from "@/components/site/icons";
import { getCaseStories } from "@/lib/site-data";

export const revalidate = 300;
export const metadata: Metadata = { title: "Stories of Change — Case Stories", description: "Real stories of students, farmers and women in Krishnagiri whose lives changed with ARCOD’s support.", alternates: { canonical: "/stories" } };

export default async function StoriesPage() {
  const stories = await getCaseStories();
  return (
    <>
      <section className="bg-night text-white">
        <div className="wrap pb-16 pt-24">
          <div className="eyebrow text-gold">Stories of change</div>
          <h1 className="mt-5 max-w-[880px] text-[clamp(42px,6vw,80px)] font-extrabold leading-none">Lives we have walked alongside.</h1>
          <p className="mt-6 max-w-[620px] text-lg leading-relaxed text-sage">Students, farmers and women in their own journeys — and the support that helped them along the way.</p>
        </div>
      </section>
      <section className="wrap py-20">
        {stories.length === 0 && <p className="text-muted">Stories will be published here soon.</p>}
        <div className="flex flex-col gap-8">
          {stories.map((st, i) => (
            <Reveal key={st.id} delay={Math.min(i, 3) * 0.05}>
              <Link href={`/stories/${st.slug}`} className="card zoom group flex flex-wrap">
                <div className="relative min-h-[260px] flex-[1_1_320px] overflow-hidden bg-forest">
                  {st.coverUrl && <Image src={st.coverUrl} alt={st.title} fill sizes="(max-width:768px) 100vw, 40vw" className="object-cover" />}
                </div>
                <div className="flex flex-[2_1_420px] flex-col justify-center gap-3 p-[clamp(24px,4vw,48px)]">
                  {st.programme && <span className="eyebrow">{st.programme}</span>}
                  <h2 className="text-[clamp(24px,2.6vw,34px)] font-extrabold leading-tight text-forest">{st.title}</h2>
                  {st.subtitle && <p className="text-[15px] font-medium text-muted">{st.subtitle}</p>}
                  <p className="text-[16px] leading-relaxed text-body">{st.summary}</p>
                  <span className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-forest">Read the full story <ArrowIcon size={14} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
