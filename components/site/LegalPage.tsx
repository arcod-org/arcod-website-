import { RichText } from "@/lib/format";
import { getSettings, lines } from "@/lib/site-data";

/** Legal page whose text is edited in Admin → Site text & contact → Legal pages. */
export default async function LegalPage({ title, textKey }: { title: string; textKey: "privacyText" | "termsText" | "refundText" }) {
  const s = await getSettings();
  const email = lines(s.emails)[0] ?? "arcod1988@gmail.com";
  const text = (s[textKey] ?? "").replaceAll("{email}", email);
  return (
    <section className="wrap max-w-3xl py-20">
      <h1 className="text-[clamp(36px,4vw,52px)] font-extrabold text-forest">{title}</h1>
      {s.legalUpdated && <p className="mt-3 text-sm text-muted">Last updated: {s.legalUpdated}</p>}
      <RichText text={text} className="mt-8 text-[17px] leading-[1.75] text-body" />
    </section>
  );
}
