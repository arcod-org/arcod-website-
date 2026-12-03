import "server-only";
import nodemailer from "nodemailer";

/**
 * Sends email through SMTP (Gmail by default).
 * Needs SMTP_USER (the Gmail address) and SMTP_PASS (a Gmail *App Password*, kept as a
 * Firebase App Hosting secret). Without them, sending is skipped and messages are still
 * saved in Admin → Messages.
 */
export const mailConfigured = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

let transport: nodemailer.Transporter | null = null;
function getTransport() {
  if (!transport) {
    const port = Number(process.env.SMTP_PORT || 465);
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transport;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendContactEmail(to: string, m: { name: string; contact: string; interest: string; message: string }) {
  if (!mailConfigured()) return false;
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.contact);
  const rows: [string, string][] = [["Name", m.name], ["Email / phone", m.contact], ["Interested in", m.interest || "—"]];
  await getTransport().sendMail({
    from: `"ARCOD Website" <${process.env.SMTP_USER}>`,
    to,
    replyTo: isEmail ? m.contact : undefined,
    subject: `New website message from ${m.name}${m.interest ? ` (${m.interest})` : ""}`,
    text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${m.message}\n\n— Sent from the contact form on arcod.net`,
    html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1b2b25">
      <h2 style="color:#12372E;margin:0 0 12px">New message from the website</h2>
      <table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="color:#6B7B74">${k}</td><td><strong>${esc(v)}</strong></td></tr>`).join("")}</table>
      <p style="margin:16px 0 6px;color:#6B7B74">Message</p>
      <div style="white-space:pre-wrap;background:#F6F1E6;border-radius:10px;padding:14px">${esc(m.message)}</div>
      <p style="margin-top:18px;font-size:13px;color:#8FA79B">Sent from the contact form on arcod.net${isEmail ? " · Reply to this email to answer them directly." : ""}</p>
    </div>`,
  });
  return true;
}
