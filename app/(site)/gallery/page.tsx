import Image from "next/image";
import type { Metadata } from "next";
import GalleryGrid, { type GalleryItem } from "@/components/site/GalleryGrid";
import { curatedGallery } from "@/lib/content";
import { getPublicMedia } from "@/lib/data";
import { getCaseStories, isContentSeeded } from "@/lib/site-data";
import Link from "next/link";
import { youtubeId } from "@/lib/utils";

export const revalidate = 300;
export const metadata: Metadata = { title: "Gallery — Photos & Videos", description: "Photos and videos from ARCOD’s work with students, farmers and women across Krishnagiri and Dharmapuri districts, Tamil Nadu.", alternates: { canonical: "/gallery" } };

export default async function GalleryPage() {
  const [media, stories, seeded] = await Promise.all([getPublicMedia(), getCaseStories(), isContentSeeded()]);
  const uploaded: GalleryItem[] = media.map((m) => {
    if (m.type === "YOUTUBE") {
      const id = youtubeId(m.url);
      return { key: m.id, kind: "youtube", title: m.title, album: m.album, caption: m.caption, src: id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : "/images/logo.jpg", videoUrl: id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1` : undefined };
    }
    if (m.type === "VIDEO") return { key: m.id, kind: "video", title: m.title, album: m.album, caption: m.caption, src: "/images/hero-campus.jpg", videoUrl: m.url };
    return { key: m.id, kind: "photo", title: m.title, album: m.album, caption: m.caption, src: m.url };
  });
  const curated: GalleryItem[] = curatedGallery.map((c) => ({ key: c.src, kind: "photo", src: c.src, title: c.title, album: c.album, caption: "caption" in c ? c.caption : undefined, span: "span" in c ? c.span : undefined }));
  // The starting photos are copied into the media library on first admin login; until then show them directly.
  const items = seeded ? uploaded : curated;

  return (
    <div className="bg-night text-[#E9F1EC]">
      <section className="wrap pb-24 pt-24">
        <div className="eyebrow text-gold">Gallery &amp; stories</div>
        <h1 className="mt-5 max-w-[880px] text-[clamp(42px,6vw,80px)] font-extrabold leading-none text-white">See the change, one moment at a time.</h1>
        <GalleryGrid items={items} />
      </section>

      <section className="bg-paper text-ink">
        <div className="wrap py-24">
          <div className="eyebrow">Stories of change</div>
          <h2 className="h-section mt-4 text-forest">Lives we have walked alongside</h2>
          <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
            {stories.slice(0, 3).map((st) => (
              <Link key={st.id} href={`/stories/${st.slug}`} className="card zoom flex flex-col">
                <div className="relative h-52 overflow-hidden bg-forest">{st.coverUrl && <Image src={st.coverUrl} alt={st.title} fill sizes="400px" className="object-cover" />}</div>
                <div className="flex flex-col gap-2 p-6">
                  <span className="eyebrow">{st.programme}</span>
                  <h3 className="text-xl font-bold leading-tight text-forest">{st.title}</h3>
                  <p className="text-[15px] leading-[1.6] text-body">{st.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
