import Image from "next/image";

type Partner = { id: string; name: string; logoUrl: string; website: string };

function Row({ items, reverse }: { items: Partner[]; reverse?: boolean }) {
  const list = [...items, ...items]; // doubled for a seamless loop
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <ul className={`marquee flex w-max gap-5 py-2 ${reverse ? "[animation-direction:reverse]" : ""}`} style={{ animationDuration: `${Math.max(30, items.length * 3.5)}s` }}>
        {list.map((p, i) => {
          const tile = (
            <span className="relative block h-16 w-32 sm:h-20 sm:w-40">
              <Image src={p.logoUrl} alt={p.name} title={p.name} fill sizes="160px" className="object-contain" />
            </span>
          );
          return (
            <li key={`${p.id}-${i}`} aria-hidden={i >= items.length}
              className="flex flex-none items-center justify-center rounded-2xl border border-line bg-white px-5 py-3 shadow-[0_10px_24px_-18px_rgba(18,55,46,.35)] transition hover:-translate-y-0.5">
              {p.website ? <a href={p.website} target="_blank" rel="noopener" tabIndex={i >= items.length ? -1 : undefined}>{tile}</a> : tile}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Two rows of partner logos scrolling in opposite directions (pauses on hover). */
export default function Marquee({ partners }: { partners: Partner[] }) {
  const withLogo = partners.filter((p) => p.logoUrl);
  if (withLogo.length === 0) return null;
  if (withLogo.length < 8) return <Row items={withLogo} />;
  const half = Math.ceil(withLogo.length / 2);
  return (
    <div className="flex flex-col gap-4">
      <Row items={withLogo.slice(0, half)} />
      <Row items={withLogo.slice(half)} reverse />
    </div>
  );
}
