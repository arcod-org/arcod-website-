import { Fragment } from "react";

/**
 * Renders plain text typed in the admin panel as formatted content — safely (no HTML).
 *   blank line   → new paragraph
 *   ## Heading   → sub-heading
 *   - item       → bullet list
 */
export function RichText({ text, className = "" }: { text: string; className?: string }) {
  const blocks: React.ReactNode[] = [];
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  let para: string[] = [];
  let list: string[] = [];
  const flushPara = () => {
    if (para.length) blocks.push(<p key={blocks.length}>{para.map((l, i) => <Fragment key={i}>{i > 0 && <br />}{l}</Fragment>)}</p>);
    para = [];
  };
  const flushList = () => {
    if (list.length) blocks.push(<ul key={blocks.length} className="list-disc space-y-2 pl-6">{list.map((l, i) => <li key={i}>{l}</li>)}</ul>);
    list = [];
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { flushPara(); flushList(); continue; }
    if (line.startsWith("## ")) { flushPara(); flushList(); blocks.push(<h2 key={blocks.length} className="!mt-10 font-display text-2xl font-bold text-forest">{line.slice(3)}</h2>); continue; }
    if (/^[-•]\s+/.test(line)) { flushPara(); list.push(line.replace(/^[-•]\s+/, "")); continue; }
    flushList();
    para.push(line);
  }
  flushPara(); flushList();
  return <div className={`space-y-5 ${className}`}>{blocks}</div>;
}

export const paragraphs = (text: string) => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
