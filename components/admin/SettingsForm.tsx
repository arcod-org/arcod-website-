"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { settingSections } from "@/lib/cms";
import { saveSettings } from "@/app/admin/cms-actions";
import { Field, Panel, adminInput } from "./ui";

export default function SettingsForm({ initial }: { initial: Record<string, string> }) {
  const router = useRouter();
  const [v, setV] = useState(initial);
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});
  const [pending, start] = useTransition();
  function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg({});
    start(async () => {
      const r = await saveSettings(v);
      if (r.error) return setMsg({ error: r.error });
      setMsg({ ok: "Saved. The website will show the change within a few minutes." });
      router.refresh();
    });
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      {settingSections.map((s) => (
        <Panel key={s.title} className="flex flex-col gap-5 p-[clamp(18px,3vw,32px)]">
          <div><h2 className="font-display text-xl font-bold text-forest">{s.title}</h2>{s.description && <p className="mt-1 text-sm text-muted">{s.description}</p>}</div>
          {s.fields.map((f) => (
            <Field key={f.key} label={f.label} hint={f.hint}>
              {f.type === "text" ? (
                <input className={adminInput} value={v[f.key] ?? ""} onChange={(e) => setV((o) => ({ ...o, [f.key]: e.target.value }))} />
              ) : (
                <textarea className={`${adminInput} py-2.5 leading-relaxed`} rows={f.type === "long" ? 18 : f.type === "lines" ? 6 : 4} value={v[f.key] ?? ""} onChange={(e) => setV((o) => ({ ...o, [f.key]: e.target.value }))} />
              )}
            </Field>
          ))}
        </Panel>
      ))}
      <div className="sticky bottom-0 flex flex-wrap items-center gap-4 rounded-2xl bg-[#F3F1EA]/95 py-3 backdrop-blur">
        <button type="submit" disabled={pending} className="btn-dark disabled:opacity-60">{pending ? "Saving…" : "Save all"}</button>
        {msg.ok && <span role="status" className="text-sm font-semibold text-[#1E5A40]">{msg.ok}</span>}
        {msg.error && <span role="alert" className="text-sm font-semibold text-[#A3261A]">{msg.error}</span>}
      </div>
    </form>
  );
}
