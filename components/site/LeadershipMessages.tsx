"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronD } from "./icons";
import Reveal from "./Reveal";

type Person = { id: string; name: string; education: string; role: string; photoUrl: string; heading: string; quote: string; message: string };
const paras = (t: string) => t.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

/** Leadership messages. Header order: photo → name → education → role. */
export default function LeadershipMessages({ people }: { people: Person[] }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(340px,1fr))] items-start gap-6">
      {people.map((m, i) => {
        const isOpen = !!open[m.id];
        const ps = paras(m.message);
        return (
          <Reveal key={m.id} delay={i * 0.1} className="flex flex-col rounded-[28px] border border-line bg-white p-[clamp(24px,3vw,40px)]">
            {m.heading && <div className="eyebrow mb-5">{m.heading}</div>}
            <div className="flex items-center gap-5">
              <span className="relative size-24 flex-none overflow-hidden rounded-full bg-sand ring-4 ring-sand">
                {m.photoUrl && <Image src={m.photoUrl} alt={m.name} fill sizes="96px" className="object-cover" />}
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-display text-2xl font-extrabold leading-tight text-forest">{m.name}</span>
                {m.education && <span className="text-sm text-[#6B7B74]">{m.education}</span>}
                {m.role && <span className="text-sm font-semibold text-amber">{m.role}, ARCOD</span>}
              </div>
            </div>
            {m.quote && <p className="mt-7 border-l-4 border-gold pl-5 font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-snug text-forest">“{m.quote}”</p>}
            {ps[0] && <p className="mt-6 text-[16px] leading-[1.75] text-body">{ps[0]}</p>}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={`msg-${m.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden">
                  {ps.slice(1).map((p, k) => <p key={k} className="mt-4 text-[16px] leading-[1.75] text-body">{p}</p>)}
                  <p className="mt-6 text-[15px] text-body">With warm regards,<br /><strong className="text-forest">{m.name}</strong><br />{m.role}, Association for Rural Community Development</p>
                </motion.div>
              )}
            </AnimatePresence>
            {ps.length > 1 && (
              <button onClick={() => setOpen((o) => ({ ...o, [m.id]: !isOpen }))} aria-expanded={isOpen} aria-controls={`msg-${m.id}`}
                className="mt-auto flex min-h-11 items-center gap-1.5 self-start pt-5 text-sm font-semibold text-forest">
                {isOpen ? "Show less" : "Read the full message"} <span className={`transition ${isOpen ? "rotate-180" : ""}`}><ChevronD /></span>
              </button>
            )}
          </Reveal>
        );
      })}
    </div>
  );
}
