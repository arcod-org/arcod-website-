import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RichText } from "@/lib/format";
import { getCaseStories, getCaseStory } from "@/lib/site-data";
import { ArrowIcon, DownloadIcon } from "@/components/site/icons";
import { JsonLd, SITE_URL, abs } from "@/lib/seo";

export const revalidate = 300;
export const dynamicParams = true;
export async function generateStaticParams() { return []; }

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const st = await getCaseStory((await params).slug);
  if (!st) return { title: "Story not found" };
  return {
    title: st.title,
    description: st.summary,
    alternates: { canonical: `/stories/${st.slug}` },
    openGraph: { type: "article", title: st.title, description: st.summary, images: [st.coverUrl || "/images/og-arcod.jpg"] },
  };
}

export default async function StoryPage({ params }: Props) {
  const slug = (await params).slug;
  const [st, all] = await Promise.all([getCaseStory(slug), getCaseStories()]);
  if (!st) notFound();
  const more = all.filter((x) => x.slug !== slug).slice(0, 2);
  return (
    <article>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: st.title,
        description: st.summary,
        image: [abs(st.coverUrl || "/images/og-arcod.jpg")],
        url: abs(`/stories/${st.slug}`),
        author: { "@type": "Organization", name: "ARCOD", url: SITE_URL },
        publisher: { "@type": "NGO", name: "ARCOD", logo: { "@type": "ImageObject", url: abs("/images/logo.jpg") } },
      }} />
      <section className="relative overflow-hidden bg-night text-white">
        {st.coverUrl && <Image src={st.coverUrl} alt="" fill priority sizes="100vw" className="object-cover opacity-35" />}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,35,29,.4),rgba(10,35,29,.95))]" />
        <div className="wrap relative max-w-[900px] pb-16 pt-28">
          <Link href="/stories" className="text-sm font-semibold text-gold hover:underline">← All stories</Link>
          {st.programme && <div className="eyebrow mt-6 text-gold">{st.programme}</div>}
          <h1 className="mt-4 text-[clamp(34px,5vw,64px)] font-extrabold leading-[1.02]">{st.title}</h1>
          {st.subtitle && <p className="mt-4 text-lg text-sage">{st.subtitle}</p>}
        </div>
      </section>
      <section className="wrap max-w-[820px] py-16">
        {st.summary && <p className="font-display text-[22px] font-semibold leading-snug text-forest">{st.summary}</p>}
        <RichText text={st.body} className="mt-8 text-[17px] leading-[1.8] text-body" />
        {st.quote && (
          <figure className="mt-12 rounded-3xl bg-sand p-8">
            <blockquote className="font-display text-[clamp(20px,2.2vw,26px)] font-semibold leading-snug text-forest">“{st.quote}”</blockquote>
            {st.quoteBy && <figcaption className="mt-3 text-sm font-semibold text-amber">— {st.quoteBy}</figcaption>}
          </figure>
        )}
        <div className="mt-10 flex flex-wrap gap-3">
          {st.fileUrl && <a href={st.fileUrl} target="_blank" rel="noopener" className="btn-dark"><DownloadIcon size={18} /> Download PDF</a>}
          <Link href="/contact#donate" className="btn-gold">Support stories like this</Link>
        </div>
      </section>
      {more.length > 0 && (
        <section className="bg-sand">
          <div className="wrap py-16">
            <h2 className="text-2xl font-extrabold text-forest">More stories</h2>
            <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
              {more.map((m) => (
                <Link key={m.id} href={`/stories/${m.slug}`} className="card flex flex-col gap-2 p-6">
                  <span className="eyebrow">{m.programme}</span>
                  <span className="font-display text-xl font-bold leading-tight text-forest">{m.title}</span>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-forest">Read <ArrowIcon size={14} /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
