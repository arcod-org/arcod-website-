"use server";
import { z } from "zod";
import { db, hasDatabase } from "@/lib/db";
import { sendContactEmail } from "@/lib/mail";
import { getSettings } from "@/lib/site-data";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  contact: z.string().trim().min(5, "Please enter an email or phone number").max(120),
  interest: z.string().trim().max(60),
  message: z.string().trim().min(5, "Please write a short message").max(3000),
  website: z.string().max(0).optional(), // honeypot — real people leave it empty
});

export type ContactState = { ok?: boolean; error?: string };

export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Please check the form." };
  if (parsed.data.website) return { ok: true }; // bot — pretend success
  const { name, contact, interest, message } = parsed.data;

  // 1) Save it (so nothing is lost even if email fails). 2) Email ARCOD.
  let saved = false;
  if (hasDatabase()) {
    try { await db().contactMessage.create({ data: { name, contact, interest, message } }); saved = true; }
    catch (e) { console.error("[contact save]", e); }
  }
  let emailed = false;
  try {
    const to = (await getSettings()).notifyEmail || "arcod1988@gmail.com";
    emailed = await sendContactEmail(to, { name, contact, interest, message });
  } catch (e) { console.error("[contact email]", e); }

  if (!saved && !emailed) return { error: "Sorry, your message couldn’t be sent right now. Please call or email us." };
  return { ok: true };
}
