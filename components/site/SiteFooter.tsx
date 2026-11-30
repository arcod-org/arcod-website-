import Image from "next/image";
import Link from "next/link";
import { getSettings, lines, pairs } from "@/lib/site-data";

const social = [
  { key: "facebook", label: "Facebook", d: "M14 9h3V5h-3c-2.2 0-4 1.8-4 4v2H8v4h2v6h4v-6h3l1-4h-4V9.5c0-.3.2-.5.5-.5z" },
  { key: "instagram", label: "Instagram", d: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-1.5h.01" },
  { key: "youtube", label: "YouTube", d: "M22 8.5a3 3 0 0 0-2-2C18.3 6 12 6 12 6s-6.3 0-8 .5a3 3 0 0 0-2 2A31 31 0 0 0 1.5 12 31 31 0 0 0 2 15.5a3 3 0 0 0 2 2c1.7.5 8 .5 8 .5s6.3 0 8-.5a3 3 0 0 0 2-2 31 31 0 0 0 .5-3.5 31 31 0 0 0-.5-3.5zM10 15V9l5 3z" },
];

export default async function SiteFooter() {
  const s = await getSettings();
  const phones = pairs(s.phones);
  const emails = lines(s.emails);
  return (
    <footer className="bg-night text-sage">
      <div className="wrap flex flex-wrap gap-12 pb-10 pt-20">
        <div className="flex flex-[2_1_300px] flex-col gap-4">
          <span className="block w-[120px] rounded-2xl bg-white p-2.5">
            <Image src="/images/logo.jpg" alt="ARCOD logo, Estd. 1988" width={300} height={290} className="h-auto w-full" />
          </span>
          <p className="max-w-sm text-[15px] leading-7 text-mist">Association for Rural Community Development. {lines(s.credentials).slice(0, 4).join(" · ")}.</p>
          <div className="flex gap-2">
            {social.filter((x) => s[x.key]).map((x) => (
              <a key={x.key} href={s[x.key]} target="_blank" rel="noopener" aria-label={x.label} className="flex size-11 items-center justify-center rounded-full bg-white/8 text-white transition hover:bg-gold hover:text-night">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={x.d} /></svg>
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-[1_1_160px] flex-col gap-3">
          <span className="font-semibold text-white">Explore</span>
          {[["/", "Home"], ["/about", "About us"], ["/programmes", "Programmes"], ["/stories", "Stories of change"], ["/events", "Events"], ["/gallery", "Gallery"], ["/about#reports", "Reports & compliance"]].map(([h, l]) => (
            <Link key={h} href={h} className="text-[15px] text-mist hover:text-gold">{l}</Link>
          ))}
        </div>
        <div className="flex flex-[1_1_220px] flex-col gap-3">
          <span className="font-semibold text-white">Visit</span>
          <span className="whitespace-pre-line text-[15px] leading-6 text-mist">{s.address}</span>
          {s.mapLink && <a href={s.mapLink} target="_blank" rel="noopener" className="text-[15px] font-semibold text-gold hover:underline">Get directions ↗</a>}
        </div>
        <div className="flex flex-[1_1_220px] flex-col gap-3">
          <span className="font-semibold text-white">Talk to us</span>
          {phones[0] && <a href={`tel:${phones[0][0].replace(/\s/g, "")}`} className="text-[15px] text-mist hover:text-gold">{phones[0][0]}</a>}
          {emails[0] && <a href={`mailto:${emails[0]}`} className="text-[15px] text-mist hover:text-gold">{emails[0]}</a>}
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-4 border-t border-white/10 pb-8 pt-6 text-[13px] text-[#8FA79B]">
        <span>© {new Date().getFullYear()} ARCOD. All rights reserved.</span>
        <span className="flex flex-wrap gap-5">
          <Link href="/privacy" className="hover:text-gold">Privacy</Link>
          <Link href="/terms" className="hover:text-gold">Terms</Link>
          <Link href="/refund-policy" className="hover:text-gold">Refund policy</Link>
          <Link href="/admin" className="hover:text-gold">Admin</Link>
        </span>
      </div>
    </footer>
  );
}
