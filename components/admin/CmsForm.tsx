"use client";
import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { getCollection, type Field as FieldDef } from "@/lib/cms";
import { checkUpload, uploadToStorage } from "@/lib/upload";
import { saveCmsItem } from "@/app/admin/cms-actions";
import { Field, Panel, adminInput } from "./ui";

type Values = Record<string, string | number | boolean>;

function UploadField({ f, value, onChange }: { f: FieldDef; value: string; onChange: (v: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [pct, setPct] = useState<number | null>(null);
  const [err, setErr] = useState("");
  const isImage = f.type === "image";
  async function pick(file?: File) {
    if (!file) return;
    setErr("");
    if (isImage && !file.type.startsWith("image/")) return setErr("Please choose a photo (JPG, PNG or WebP).");
    if (!isImage && file.type !== "application/pdf") return setErr("Please choose a PDF file.");
    const problem = checkUpload(file);
    if (problem) return setErr(problem);
    try {
      setPct(0);
      const { url } = await uploadToStorage(file, isImage ? "content" : "documents", setPct);
      onChange(url);
    } catch (e) {
      console.error(e);
      setErr("Upload failed. Check your internet connection and try again. (Uploads need Firebase Storage to be enabled.)");
    } finally {
      setPct(null);
      if (input.current) input.current.value = "";
    }
  }
  return (
    <div className="flex flex-col gap-2.5">
      {value && isImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="max-h-48 w-auto self-start rounded-xl border border-line object-contain" />
      )}
      {value && !isImage && <a href={value} target="_blank" rel="noopener" className="self-start text-sm font-semibold text-forest underline">Open current file ↗</a>}
      <div className="flex flex-wrap items-center gap-2">
        <input ref={input} type="file" accept={isImage ? "image/jpeg,image/png,image/webp" : "application/pdf"} className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
        <button type="button" onClick={() => input.current?.click()} disabled={pct !== null} className="btn-line min-h-11 px-4 text-sm disabled:opacity-50">
          {pct !== null ? `Uploading… ${pct}%` : value ? `Replace ${isImage ? "photo" : "file"}` : `Upload ${isImage ? "photo" : "PDF"}`}
        </button>
        {value && <button type="button" onClick={() => onChange("")} className="min-h-11 px-3 text-sm font-semibold text-[#A3261A]">Remove</button>}
      </div>
      <input className={adminInput} value={value} onChange={(e) => onChange(e.target.value)} placeholder="…or paste a link (https://…)" aria-label={`${f.label} link`} />
      {err && <p role="alert" className="text-sm font-medium text-[#A3261A]">{err}</p>}
    </div>
  );
}

export default function CmsForm({ collectionKey, id, initial }: { collectionKey: string; id: string | null; initial: Values }) {
  const c = getCollection(collectionKey)!;
  const router = useRouter();
  const [v, setV] = useState<Values>(initial);
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});
  const [pending, start] = useTransition();
  const set = (k: string, val: string | number | boolean) => setV((o) => ({ ...o, [k]: val }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg({});
    start(async () => {
      const r = await saveCmsItem(c.key, id, v);
      if (r.error) return setMsg({ error: r.error });
      setMsg({ ok: "Saved. The website will show the change within a few minutes." });
      if (!id && r.id) router.replace(`/admin/content/${c.key}/${r.id}`);
      else router.refresh();
    });
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <Panel className="grid grid-cols-1 gap-5 p-[clamp(18px,3vw,32px)] md:grid-cols-2">
        {c.fields.map((f) => {
          const val = v[f.name];
          const wide = f.wide || f.type === "longtext" || f.type === "image" || f.type === "file" ? "md:col-span-2" : "";
          const hint = [f.required ? "*" : "", f.hint ?? ""].filter(Boolean).join(" ");
          const len = typeof val === "string" && f.max && (f.type === "textarea" || f.type === "longtext") ? ` ${val.length}/${f.max}` : "";
          if (f.type === "image" || f.type === "file") {
            return <div key={f.name} className={`flex flex-col gap-1.5 ${wide}`}><span className="label">{f.label} <span className="font-normal text-[#7C8B84]">{hint}</span></span><UploadField f={f} value={String(val ?? "")} onChange={(x) => set(f.name, x)} /></div>;
          }
          return (
            <Field key={f.name} label={f.label} hint={hint + len} className={wide}>
              {f.type === "select" ? (
                <select className={adminInput} value={String(val ?? "")} onChange={(e) => set(f.name, e.target.value)} required={f.required}>
                  <option value="" disabled>Choose…</option>
                  {f.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : f.type === "textarea" || f.type === "longtext" ? (
                <textarea className={`${adminInput} py-2.5 leading-relaxed`} rows={f.type === "longtext" ? 18 : 4} maxLength={f.max} value={String(val ?? "")} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />
              ) : f.type === "number" ? (
                <input className={adminInput} type="number" min={0} step={1} value={Number(val ?? 0)} onChange={(e) => set(f.name, e.target.value === "" ? 0 : Number(e.target.value))} required={f.required} />
              ) : f.type === "boolean" ? (
                <input type="checkbox" className="size-5" checked={Boolean(val)} onChange={(e) => set(f.name, e.target.checked)} />
              ) : (
                <input className={adminInput} maxLength={f.max} value={String(val ?? "")} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />
              )}
            </Field>
          );
        })}
        <label className="flex min-h-11 items-center gap-3 md:col-span-2">
          <input type="checkbox" className="size-5 accent-[var(--color-forest)]" checked={Boolean(v.published)} onChange={(e) => set("published", e.target.checked)} />
          <span className="text-[15px] font-medium text-forest">Show on the website</span>
        </label>
      </Panel>
      <div className="sticky bottom-0 flex flex-wrap items-center gap-4 rounded-2xl bg-[#F3F1EA]/95 py-3 backdrop-blur">
        <button type="submit" disabled={pending} className="btn-dark disabled:opacity-60">{pending ? "Saving…" : "Save"}</button>
        <button type="button" onClick={() => router.push(`/admin/content/${c.key}`)} className="btn-line">Back to list</button>
        {msg.ok && <span role="status" className="text-sm font-semibold text-[#1E5A40]">{msg.ok}</span>}
        {msg.error && <span role="alert" className="text-sm font-semibold text-[#A3261A]">{msg.error}</span>}
      </div>
    </form>
  );
}
