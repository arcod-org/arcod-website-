// Definition of every content section editable from /admin/content.
// The admin forms, the list pages and the server-side validation are all generated
// from this one file, so adding a field here is all it takes to make it editable.

export type FieldType =
  | "text"      // one line
  | "textarea"  // a few lines
  | "longtext"  // long article text (supports simple formatting, see lib/format.tsx)
  | "number"
  | "select"
  | "image"     // upload to Firebase Storage, or a /images/… path
  | "file"      // PDF / document upload
  | "boolean";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: { value: string; label: string }[];
  hint?: string;
  placeholder?: string;
  max?: number;
  wide?: boolean; // span the full form width
  link?: boolean; // text that must be an https:// link
};

export type Collection = {
  key: string;            // used in the admin URL: /admin/content/<key>
  model: "document" | "caseStory" | "person" | "programme" | "highlight" | "milestone" | "award" | "stat" | "heroSlide" | "partner";
  label: string;          // plural, shown in menus
  singular: string;
  description: string;
  fields: Field[];
  titleField: string;     // shown as the item name in lists
  subFields: string[];    // shown under the name in lists
  imageField?: string;    // thumbnail in lists
  groupField?: string;    // filter tabs in the list (must be a select field)
  slugFrom?: string;      // generate a URL slug from this field on create
};

const opts = (...v: string[]) => v.map((x) => ({ value: x, label: x }));
const themes = opts("Education", "Agriculture", "Children", "Health", "Women", "Livelihoods", "Environment", "Community");

export const DOC_CATEGORIES = [
  { value: "ANNUAL_REPORT", label: "Annual report" },
  { value: "AUDIT", label: "Audited statement" },
  { value: "COMPLIANCE", label: "Compliance / registration certificate" },
  { value: "NOTE", label: "Note / brochure / other document" },
];

export const PERSON_GROUPS = [
  { value: "FOUNDER", label: "Founder (About page feature)" },
  { value: "LEADERSHIP", label: "Leadership message (CEO, Director…)" },
  { value: "GOVERNING", label: "Governing Body" },
  { value: "GENERAL", label: "General Body" },
];

export const collections: Collection[] = [
  {
    key: "case-stories", model: "caseStory", label: "Case stories", singular: "case story",
    description: "Success stories shown on the Stories page and the About page. Each story gets its own page.",
    titleField: "title", subFields: ["programme", "subtitle"], imageField: "coverUrl", slugFrom: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 160, wide: true, placeholder: "e.g. From Ordinary to Outstanding: The Inspiring Journey of Kamaraj" },
      { name: "subtitle", label: "Subtitle", type: "text", max: 160, placeholder: "e.g. A success story of Kamaraj" },
      { name: "programme", label: "Programme", type: "text", max: 80, placeholder: "e.g. LAMP · Education" },
      { name: "summary", label: "Short summary", type: "textarea", max: 400, wide: true, hint: "(2–3 lines shown on cards)" },
      { name: "body", label: "Full story", type: "longtext", max: 30000, wide: true, hint: "(blank line = new paragraph · start a line with ## for a heading · start with - for a bullet)" },
      { name: "quote", label: "Quote", type: "textarea", max: 400, hint: "(optional, e.g. the person’s own words)" },
      { name: "quoteBy", label: "Quote by", type: "text", max: 80 },
      { name: "coverUrl", label: "Cover photo", type: "image" },
      { name: "fileUrl", label: "PDF version", type: "file", hint: "(optional download)" },
    ],
  },
  {
    key: "documents", model: "document", label: "Reports & documents", singular: "document",
    description: "Annual reports, audited statements, compliance certificates and other documents (PDF) shown on the About page.",
    titleField: "title", subFields: ["category", "period"], groupField: "category",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 140, placeholder: "e.g. Annual Report" },
      { name: "category", label: "Category", type: "select", required: true, options: DOC_CATEGORIES },
      { name: "period", label: "Year / period", type: "text", max: 40, placeholder: "e.g. 2025–26" },
      { name: "description", label: "Short description", type: "textarea", max: 300, wide: true, hint: "(optional)" },
      { name: "fileUrl", label: "File (PDF)", type: "file", required: true, wide: true },
    ],
  },
  {
    key: "people", model: "person", label: "Leadership & board", singular: "person",
    description: "Founder, leadership messages, Governing Body and General Body members (About page). Cards show photo, name, education, role — in that order.",
    titleField: "name", subFields: ["group", "role"], imageField: "photoUrl", groupField: "group",
    fields: [
      { name: "group", label: "Show in", type: "select", required: true, options: PERSON_GROUPS },
      { name: "name", label: "Name", type: "text", required: true, max: 100 },
      { name: "education", label: "Education / qualification", type: "text", max: 120, placeholder: "e.g. M.A. (Social Work)" },
      { name: "role", label: "Role", type: "text", max: 120, placeholder: "e.g. Treasurer" },
      { name: "photoUrl", label: "Photo", type: "image", hint: "(square photos look best)" },
      { name: "heading", label: "Message heading", type: "text", max: 120, hint: "(leadership only)", placeholder: "e.g. Message from the CEO" },
      { name: "quote", label: "Highlighted quote", type: "textarea", max: 300, wide: true, hint: "(founder & leadership only)" },
      { name: "message", label: "Full message / bio", type: "longtext", max: 15000, wide: true, hint: "(founder & leadership only · blank line = new paragraph)" },
    ],
  },
  {
    key: "programmes", model: "programme", label: "Programmes", singular: "programme",
    description: "Programmes page: current work and legacy (past) programmes.",
    titleField: "title", subFields: ["phase", "theme", "years"], imageField: "imageUrl", groupField: "phase",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 140, wide: true },
      { name: "phase", label: "Section", type: "select", required: true, options: [{ value: "current", label: "Current work" }, { value: "legacy", label: "Our legacy (past)" }] },
      { name: "theme", label: "Theme", type: "select", required: true, options: themes },
      { name: "years", label: "Years", type: "text", max: 40, placeholder: "e.g. 2023–2026 or Since 2018" },
      { name: "location", label: "Where", type: "text", max: 140 },
      { name: "partner", label: "Supported by", type: "text", max: 160 },
      { name: "body", label: "Description", type: "textarea", required: true, max: 800, wide: true },
      { name: "imageUrl", label: "Photo", type: "image", hint: "(optional — a coloured card is shown without one)" },
    ],
  },
  {
    key: "highlights", model: "highlight", label: "Homepage programme tabs", singular: "highlight",
    description: "The “What we do” cards on the homepage, grouped into tabs (3 per tab looks best).",
    titleField: "title", subFields: ["area", "tag"], imageField: "imageUrl", groupField: "area",
    fields: [
      { name: "area", label: "Tab", type: "select", required: true, options: themes },
      { name: "title", label: "Title", type: "text", required: true, max: 120 },
      { name: "tag", label: "Small label", type: "text", max: 80, placeholder: "e.g. Since 2018 · Luminous" },
      { name: "body", label: "Text", type: "textarea", required: true, max: 400, wide: true },
      { name: "imageUrl", label: "Photo", type: "image", required: true },
    ],
  },
  {
    key: "milestones", model: "milestone", label: "Milestones", singular: "milestone",
    description: "The 1988–today timeline on the About page.",
    titleField: "title", subFields: ["year", "supportedBy"],
    fields: [
      { name: "year", label: "Year(s)", type: "text", required: true, max: 20, placeholder: "e.g. 2015–23" },
      { name: "title", label: "Title", type: "text", required: true, max: 120 },
      { name: "body", label: "Description", type: "textarea", max: 500, wide: true },
      { name: "supportedBy", label: "Supported by", type: "text", max: 160 },
    ],
  },
  {
    key: "awards", model: "award", label: "Awards", singular: "award",
    description: "Awards and certificates (homepage and About page).",
    titleField: "title", subFields: ["year", "by"], imageField: "imageUrl",
    fields: [
      { name: "year", label: "Year", type: "text", required: true, max: 20 },
      { name: "title", label: "Award", type: "text", required: true, max: 120 },
      { name: "by", label: "Given by", type: "textarea", max: 300, wide: true },
      { name: "imageUrl", label: "Certificate / plaque photo", type: "image", hint: "(optional)" },
    ],
  },
  {
    key: "stats", model: "stat", label: "Impact numbers", singular: "number",
    description: "The animated numbers on the homepage.",
    titleField: "label", subFields: ["value", "suffix"],
    fields: [
      { name: "value", label: "Number", type: "number", required: true },
      { name: "suffix", label: "After the number", type: "text", max: 5, placeholder: "e.g. +" },
      { name: "label", label: "Label", type: "text", required: true, max: 120, wide: true },
    ],
  },
  {
    key: "hero", model: "heroSlide", label: "Homepage slideshow", singular: "slide",
    description: "Large photos that rotate at the top of the homepage (wide landscape photos work best).",
    titleField: "caption", subFields: ["alt"], imageField: "imageUrl",
    fields: [
      { name: "imageUrl", label: "Photo", type: "image", required: true, wide: true },
      { name: "caption", label: "Caption", type: "text", max: 160, wide: true },
      { name: "alt", label: "Describe the photo (for accessibility)", type: "text", max: 160, wide: true },
    ],
  },
  {
    key: "partners", model: "partner", label: "Partner logos", singular: "partner",
    description: "Logos in the scrolling “Our partners” strip on the homepage.",
    titleField: "name", subFields: ["website"], imageField: "logoUrl",
    fields: [
      { name: "name", label: "Partner name", type: "text", required: true, max: 120, wide: true },
      { name: "logoUrl", label: "Logo", type: "image", required: true, hint: "(a logo on a white background looks best)" },
      { name: "website", label: "Website link", type: "text", link: true, max: 300, wide: true, hint: "(optional — clicking the logo opens it)", placeholder: "https://" },
    ],
  },
];

export const getCollection = (key: string) => collections.find((c) => c.key === key);

// ─────────────── Site settings (key/value) ───────────────
export type SettingField = { key: string; label: string; type: "text" | "textarea" | "lines" | "long"; hint?: string };
export const settingSections: { title: string; description: string; fields: SettingField[] }[] = [
  {
    title: "Contact details",
    description: "Shown in the footer and on the Contact page.",
    fields: [
      { key: "address", label: "Office address", type: "textarea" },
      { key: "phones", label: "Phone numbers", type: "lines", hint: "One per line as  Number | Label  (e.g. +91 4348 232451 | Office)" },
      { key: "emails", label: "Email addresses", type: "lines", hint: "One per line" },
      { key: "notifyEmail", label: "Contact-form messages are emailed to", type: "text" },
      { key: "mapLink", label: "Google Maps link (Get directions button)", type: "text" },
      { key: "mapEmbed", label: "Google Maps embed link", type: "text", hint: "Google Maps → Share → Embed a map → copy only the https://www.google.com/maps/embed?… part" },
      { key: "razorpayUrl", label: "Razorpay donation page link", type: "text" },
      { key: "foreignDonorNote", label: "Note under the Donate button (foreign donors)", type: "textarea", hint: "Write {email} to insert ARCOD’s main email as a link" },
    ],
  },
  {
    title: "Social media",
    description: "Leave blank to hide an icon.",
    fields: [
      { key: "facebook", label: "Facebook page link", type: "text" },
      { key: "instagram", label: "Instagram link", type: "text" },
      { key: "youtube", label: "YouTube channel link", type: "text" },
    ],
  },
  {
    title: "Homepage text",
    description: "Main headings and paragraphs on the homepage.",
    fields: [
      { key: "heroBadge", label: "Small badge above the heading", type: "text" },
      { key: "heroTitle1", label: "Heading — line 1", type: "text" },
      { key: "heroTitle2", label: "Heading — line 2 (gold)", type: "text" },
      { key: "heroIntro", label: "Intro paragraph", type: "textarea" },
      { key: "whoTitle", label: "“Who we are” heading", type: "textarea" },
      { key: "whoText", label: "“Who we are” text", type: "textarea", hint: "Blank line = new paragraph" },
      { key: "donateTitle", label: "Donate banner heading", type: "text" },
      { key: "donateText", label: "Donate banner text", type: "textarea" },
    ],
  },
  {
    title: "About page text",
    description: "",
    fields: [
      { key: "aboutIntro", label: "Top introduction", type: "textarea" },
      { key: "vision", label: "Our vision", type: "textarea" },
      { key: "mission", label: "Our mission", type: "textarea" },
      { key: "approach", label: "Our approach", type: "lines", hint: "One per line as  Area | Result  (e.g. Agriculture | income and food security)" },
      { key: "fundsNote", label: "Reports section note", type: "textarea" },
    ],
  },
  {
    title: "Legal pages",
    description: "Privacy policy, Terms of use and Refund policy (linked in the footer; Razorpay requires them). A blank line starts a new paragraph, a line starting with ## is a heading, a line starting with - is a bullet. Write {email} to insert ARCOD’s main email address.",
    fields: [
      { key: "legalUpdated", label: "“Last updated” date", type: "text", hint: "e.g. December 2026 — change it whenever you edit these pages" },
      { key: "privacyText", label: "Privacy policy", type: "long" },
      { key: "termsText", label: "Terms of use", type: "long" },
      { key: "refundText", label: "Donation refund & cancellation policy", type: "long" },
    ],
  },
  {
    title: "Lists",
    description: "",
    fields: [
      { key: "credentials", label: "Registrations & accreditations (short badges)", type: "lines", hint: "One per line (shown on the homepage strip, footer and About page)" },
      { key: "registrations", label: "Registration numbers (About → Compliance)", type: "lines", hint: "One per line as  Name | Number  (e.g. FCRA | 75870024)" },
      { key: "auditor", label: "Statutory auditor (About → Compliance)", type: "text" },
    ],
  },
];
