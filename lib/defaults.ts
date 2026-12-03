// Starting content for the website.
// • On first run, `npm run db:seed` copies all of this into the database; after that,
//   ARCOD edits everything from /admin and this file is no longer used.
// • If the database is ever unreachable, the public site falls back to this content.

export const settingDefaults: Record<string, string> = {
  address: "4/637, Krishnagiri Road, Rayakottai – 635 116, Krishnagiri District, Tamil Nadu",
  phones: "+91 4348 232451 | Office\n+91 94432 86782 | V. R. Keshavraj, Executive Director\n+91 94433 22451 | T. Sivamurthi, Deputy Director",
  emails: "arcod1988@gmail.com\narcod@rediffmail.com",
  notifyEmail: "arcod1988@gmail.com",
  mapLink: "https://maps.app.goo.gl/LsSbNmA1NQD8u9FXA?g_st=aw",
  mapEmbed: "https://www.google.com/maps?q=ARCOD+Rayakottai+Krishnagiri+Tamil+Nadu&output=embed",
  razorpayUrl: "https://pages.razorpay.com/donatetoarcod",
  foreignDonorNote: "Online donations are for Indian donors (Indian cards, UPI and bank accounts). Living outside India? By law, foreign contributions must go to our FCRA bank account — please email {email} for the details.",
  legalUpdated: "December 2026",
  privacyText: `Association for Rural Community Development (ARCOD), a society registered under the Tamil Nadu Societies Registration Act, 1975 (Reg. No. 3/1988), respects your privacy. This policy explains what information we collect through arcod.net and how we use it.

## What we collect
- Contact form: your name, email or phone number, and your message.
- Donations: payments are handled by Razorpay on its own secure page. We receive your name, contact details, the amount and — if you ask for an 80G receipt — your PAN and address. We never see or store your card, UPI or bank details.
- We do not use advertising or tracking cookies on this website.

## How we use it
- To reply to your message.
- To issue donation receipts and 80G certificates.
- To meet our legal, audit, Income Tax and FCRA reporting requirements.
- To send you updates about our work, only if you ask for them.

We never sell, rent or trade your information.

## Who we share it with
Only with service providers who help us run this website and accept donations (Razorpay for payments; Google for website hosting and email), our auditors, and government authorities when the law requires it.

## How long we keep it
Messages are kept for as long as needed to respond to you. Donation records are kept for the period required by Indian tax and FCRA law.

## Your choices
To see, correct or delete your information, or to stop receiving updates, email {email}. We will respond within 30 days.`,
  termsText: `By using arcod.net you agree to these terms.

## About us
This website is run by Association for Rural Community Development (ARCOD), a society registered under the Tamil Nadu Societies Registration Act, 1975 (Reg. No. 3/1988), with its office at 4/637, Krishnagiri Road, Rayakottai – 635 116, Krishnagiri District, Tamil Nadu.

## Content
Photos, text and reports on this site belong to ARCOD unless stated otherwise. Please ask us before reusing them. Photos of community members are published with their consent.

## Donations
Donations are voluntary contributions to ARCOD and are used only for its charitable objectives. Online donations are processed securely by Razorpay and are accepted only from Indian donors, because they are paid into ARCOD’s domestic bank account. ARCOD is registered under Section 80G of the Income Tax Act, 1961 (No. AAAAA1356J25CH02), so eligible Indian donors can claim a tax deduction. Donors outside India can give only through ARCOD’s designated FCRA bank account, as required by the Foreign Contribution (Regulation) Act, 2010 (FCRA Reg. No. 75870024) — email {email} for the bank details.

## Links to other websites
This site may link to other websites. ARCOD is not responsible for their content.

## Governing law
These terms are governed by the laws of India. Any dispute is subject to the exclusive jurisdiction of the courts at Krishnagiri, Tamil Nadu.

## Changes
We may update these terms from time to time. The latest version will always be on this page.

## Contact
For any questions about these terms, email {email}.`,
  refundText: `Thank you for supporting ARCOD. Donations are generally non-refundable, because they are put to work for our programmes quickly.

## Mistakes happen
If you donated an incorrect amount or were charged twice, email {email} within 7 days of the payment with your name, the amount and the Razorpay payment ID. Verified errors are refunded to the original payment method within 10–15 working days.

## Cancellation
Online donations are one-time payments. There is nothing to cancel after a successful payment; for errors, see above.

## 80G receipts
If a donation is refunded, any 80G receipt issued for it is cancelled.

## Disputes
Any dispute about a donation is subject to the jurisdiction of the courts at Krishnagiri, Tamil Nadu.

## Products and delivery
ARCOD does not sell products or ship goods through this website, so no shipping or delivery applies.`,
  facebook: "",
  instagram: "",
  youtube: "",
  heroBadge: "38 years in Krishnagiri & Dharmapuri",
  heroTitle1: "Rooted in our villages.",
  heroTitle2: "Growing with them.",
  heroIntro: "Since 1988, ARCOD has worked alongside farmers, women, children and marginalised families in rural Tamil Nadu — building local leadership and lasting change in agriculture, education, health and livelihoods.",
  whoTitle: "A grassroots organisation that began in one small office in Rayakottai.",
  whoText: "ARCOD was founded in 1988 to work for the social, economic, political and health empowerment of the rural poor — Dalits, Adivasis, small farmers, women and children.\n\nOur mission is to build collective leadership and improve living standards through sustainable development in education, health, environment and livelihoods — working hand in hand with government, CSR partners and the communities themselves.",
  donateTitle: "Every rupee reaches a village.",
  donateText: "Your gift funds girls’ education, farmer training and care for children affected by HIV. ARCOD holds valid 12A and 80G registrations, so Indian donors can claim tax benefits.",
  aboutIntro: "Founded in 1988 in Rayakottai, Krishnagiri District, ARCOD is a non-profit organisation that works with women, children, farmers, youth and marginalised communities for sustainable and inclusive development.",
  vision: "Social, economic, political and health empowerment of the rural poor, Dalits, Adivasis, small farmers, women and children.",
  mission: "To build collective leadership and improve living standards through sustainable development in education, health, environment and livelihoods.",
  approach: "Agriculture | income and food security\nWomen | leadership and economic power\nChildren | education, safety and health\nEnvironment | climate resilience\nInstitutions | long-term community ownership",
  fundsNote: "We publish our annual reports and audited statements so every supporter can see how their contribution is used. Total funds and assets as of 31 March 2026: ₹622.62 lakhs.",
  registrations: "Society registration (Tamil Nadu Societies Registration Act, 1975) | 3/1988\nPAN | AAAAA1356J\n12A | AAAAA1356J25CH01\n80G | AAAAA1356J25CH02\nFCRA | 75870024\nCSR-1 | CSR00000569\nNGO Darpan | TN/2009/0003037",
  auditor: "Ezhil & Raj, Chartered Accountants, Chennai (FRN 000821S)",
  credentials: "FCRA registered\n12A & 80G\nUNCCD Accreditation\nNGO Darpan\nGuideStar India\nCSR registered",
};

export const defaultHeroSlides = [
  { imageUrl: "/images/hero-campus.jpg", alt: "ARCOD campus among the hills of Rayakottai", caption: "ARCOD Namma Veedu campus, Rayakottai — our home since 1988." },
  { imageUrl: "/images/lamp-girls.jpg", alt: "Girls at the LAMP programme", caption: "LAMP — keeping rural girls in school, with Luminous Power Technologies." },
  { imageUrl: "/images/ag-millet.jpg", alt: "Farmers in a millet field", caption: "Sustainable agriculture — climate-resilient farming with Azim Premji Foundation." },
];

// [confirm] Impact Snapshot lists both 12,500+ and 10,000+ farmers.
export const defaultStats = [
  { value: 12500, suffix: "+", label: "farmers reached through agriculture programmes" },
  { value: 10000, suffix: "+", label: "women empowered through SHGs and leadership" },
  { value: 30000, suffix: "+", label: "children and adolescents supported" },
  { value: 500, suffix: "+", label: "villages reached across Tamil Nadu" },
  { value: 150, suffix: "+", label: "community institutions strengthened" },
  { value: 704, suffix: "", label: "schools received STEM kits in 2025–26" },
];

export const defaultHighlights = [
  { area: "Education", title: "LAMP — Promoting Girls’ Education", tag: "Since 2018 · Luminous", imageUrl: "/images/lamp-girls.jpg", body: "Mentoring, remedial classes, competitions and exposure visits that keep rural girls in school — with a 100% pass rate in 2025–26." },
  { area: "Education", title: "Quality Learning for Linguistic Minorities", tag: "Since 2013 · India Literacy Project", imageUrl: "/images/lamp-mentoring.jpg", body: "Better learning for Telugu- and Kannada-medium children across the Hosur Education Division." },
  { area: "Education", title: "STEM in Government Schools", tag: "2025–26", imageUrl: "/images/lamp-science1.jpg", body: "Science kits delivered to 704 schools, with teacher training and classroom monitoring." },
  { area: "Agriculture", title: "Capacity Building on Sustainable Agriculture", tag: "2023–2026 · Azim Premji Foundation", imageUrl: "/images/ag-millet.jpg", body: "2,000+ farmers trained in 2025–26 on soil and water conservation, bio-inputs and climate-resilient crops." },
  { area: "Agriculture", title: "Farmer Producer Organisations", tag: "2015–2023 · NABARD", imageUrl: "/images/ag-fpo.jpg", body: "Three FPOs promoted so small farmers can buy inputs together and sell at fair prices." },
  { area: "Agriculture", title: "Natural Inputs & Value Addition", tag: "Women farmers", imageUrl: "/images/ag-women-training.jpg", body: "Training in Panchakavya, bio-inputs and millet-based products that add income to every harvest." },
  { area: "Children", title: "Children of Krishnagiri", tag: "Since 2010", imageUrl: "/images/ev-summercamp.jpg", body: "Care, nutrition, counselling and education for children and young adults born with HIV in Krishnagiri and Dharmapuri." },
  { area: "Children", title: "Summer Camps & Life Skills", tag: "ARCOD Namma Veedu", imageUrl: "/images/lamp-drawing.jpg", body: "Camps, competitions and life-skills sessions that build confidence and friendship." },
  { area: "Children", title: "CHILDLINE 1098", tag: "2012–2023 · past programme", imageUrl: "/images/ev-candle.jpg", body: "Eleven years of emergency response for children in distress, with Childline India Foundation." },
  { area: "Health", title: "HIV Care & Support", tag: "2025–26", imageUrl: "/images/ev-awareness.jpg", body: "375 nutrition kits, 400+ counselling sessions and medical support for families affected by HIV." },
  { area: "Health", title: "Community Health Awareness", tag: "Ongoing", imageUrl: "/images/ev-hall.jpg", body: "Awareness meetings and walkathons on health, prevention and access to services." },
  { area: "Health", title: "HIV Prevention Programme", tag: "2004–2020 · TANSACS", imageUrl: "/images/ev-walkathon.jpg", body: "Sixteen years of community-driven HIV prevention in Krishnagiri District." },
  { area: "Women", title: "Self-Help Groups & Federations", tag: "10,000+ women", imageUrl: "/images/ev-women.jpg", body: "Savings, credit and collective voice through women’s groups and federations." },
  { area: "Women", title: "Women in Local Governance", tag: "2006–2009 · The Hunger Project", imageUrl: "/images/ag-group.jpg", body: "Strengthening women’s leadership in Panchayat Raj institutions across Krishnagiri." },
  { area: "Women", title: "Skills & Digital Inclusion", tag: "2026–27 priority", imageUrl: "/images/ag-meeting.jpg", body: "Skill training and digital inclusion so women can earn, save and lead." },
];

export const defaultProgrammes = [
  { phase: "current", theme: "Education", title: "LAMP — Promoting Girls’ Education", years: "Since 2018", imageUrl: "/images/lamp-award.jpg", location: "Krishnagiri District · ARCOD Namma Veedu", partner: "Luminous Power Technologies (CSR)", body: "Mentoring, remedial classes, inter-school competitions and exposure visits that help rural girls stay in school and plan their futures." },
  { phase: "current", theme: "Education", title: "Quality Learning for Linguistic Minorities", years: "Since 2013", imageUrl: "/images/lamp-mentoring.jpg", location: "Hosur Education Division", partner: "India Literacy Project", body: "Improving learning for children in Telugu- and Kannada-medium schools, building on the earlier MOZHI programme." },
  { phase: "current", theme: "Education", title: "STEM in Government Schools", years: "2025–26", imageUrl: "/images/lamp-science2.jpg", location: "704 schools", partner: "[confirm partner]", body: "Science kits for 704 schools, with teacher training and classroom monitoring to make science hands-on." },
  { phase: "current", theme: "Children", title: "Children of Krishnagiri", years: "Since 2010", imageUrl: "/images/ev-summercamp.jpg", location: "Krishnagiri & Dharmapuri Districts", partner: "[confirm partner]", body: "Care, nutrition, counselling and education for children and young adults born with HIV, including camps at ARCOD Namma Veedu." },
  { phase: "current", theme: "Health", title: "HIV Care, Nutrition & Counselling", years: "2025–26", imageUrl: "/images/ev-awareness.jpg", location: "Krishnagiri & Dharmapuri", partner: "[confirm partner]", body: "375 nutrition kits, 25 medical cases supported and 400+ counselling sessions for families affected by HIV." },
  { phase: "current", theme: "Agriculture", title: "Capacity Building on Sustainable Agriculture", years: "2023–2026", imageUrl: "/images/ag-millet.jpg", location: "Kelamangalam block, Krishnagiri", partner: "Azim Premji Foundation", body: "2,000+ farmers trained; 976 soil and water conservation works and 817 bio-input units established." },
  { phase: "current", theme: "Agriculture", title: "Natural Inputs & Value Addition", years: "Ongoing", imageUrl: "/images/ag-panchakavya.jpg", location: "Farmers Interest Groups", partner: "Azim Premji Foundation", body: "Training farmers — especially women — to make Panchakavya, bio-inputs and millet snacks that raise income." },
  { phase: "current", theme: "Women", title: "Women’s Collectives & Digital Inclusion", years: "2026–27 priority", imageUrl: "/images/ev-women.jpg", location: "Krishnagiri District", partner: "[confirm partner]", body: "Strengthening women’s groups and expanding digital inclusion so women can save, earn and lead." },
  { phase: "legacy", theme: "Agriculture", title: "Three Farmer Producer Organisations", years: "2015–2023", imageUrl: "/images/ag-fpo.jpg", location: "Krishnagiri District", partner: "NABARD", body: "Promoted three FPOs so small farmers could buy and sell together at fair prices." },
  { phase: "legacy", theme: "Children", title: "CHILDLINE 1098", years: "2012–2023", imageUrl: "/images/ev-candle.jpg", location: "Krishnagiri District", partner: "MoWCD, GoI through Childline India Foundation", body: "Eleven years of 24-hour emergency response for children in distress." },
  { phase: "legacy", theme: "Health", title: "Community-Driven HIV Prevention", years: "2004–2020", imageUrl: "/images/ev-walkathon.jpg", location: "Krishnagiri District", partner: "TAI–VHS and TANSACS", body: "Community-led HIV prevention with high-risk groups, recognised as a best-performing programme in 2013." },
  { phase: "legacy", theme: "Education", title: "Gift A Future", years: "2009–2020", imageUrl: "", location: "Krishnagiri & Dharmapuri", partner: "Altius Foundation", body: "Quality private-school education for children from poor families." },
  { phase: "legacy", theme: "Education", title: "MOZHI — Linguistic Minorities", years: "2009–2014", imageUrl: "", location: "Thally & Kelamangalam blocks", partner: "Aide et Action", body: "Better learning and support for children of linguistic minorities." },
  { phase: "legacy", theme: "Children", title: "Adolescents & Home-Based Care", years: "2013–2017", imageUrl: "", location: "Thally & Kelamangalam blocks", partner: "[confirm partner]", body: "Adolescent development and home-based care for antenatal and postnatal mothers." },
  { phase: "legacy", theme: "Women", title: "Women in Panchayat Leadership", years: "2006–2009", imageUrl: "", location: "Krishnagiri District", partner: "The Hunger Project, USA", body: "Strengthened women’s leadership in Panchayat Raj institutions." },
  { phase: "legacy", theme: "Women", title: "Skill Development & Youth", years: "2006–2009", imageUrl: "", location: "Krishnagiri, Tiruvannamalai & Tiruppur", partner: "NABARD and Hand in Hand", body: "Training in mobile repair, tailoring and beauty services to improve employability." },
  { phase: "legacy", theme: "Women", title: "Micro-Credit Resource Organisation", years: "2003–2007", imageUrl: "", location: "Tamil Nadu", partner: "NOVIB, Netherlands", body: "Micro-credit support that strengthened financing for NGOs across Tamil Nadu." },
  { phase: "legacy", theme: "Children", title: "Child-Friendly Village Planning", years: "2004–2007", imageUrl: "", location: "Krishnagiri District", partner: "UNICEF", body: "Village plans that put children’s safety and well-being first." },
  { phase: "legacy", theme: "Livelihoods", title: "Tea Estate Workers’ Welfare", years: "2000–2018", imageUrl: "", location: "Coimbatore, the Nilgiris & Tirunelveli", partner: "Fairtrade International, Germany", body: "Improved living and working conditions for tea estate workers." },
  { phase: "legacy", theme: "Agriculture", title: "Watershed Management", years: "1990–1998", imageUrl: "", location: "Kelamangalam block", partner: "Misereor & EZE, Germany", body: "Watershed works and ecological agriculture that strengthened water security." },
  { phase: "legacy", theme: "Agriculture", title: "Wasteland Development", years: "1989–1992", imageUrl: "", location: "Krishnagiri District", partner: "Ministry of Environment & Forests, GoI", body: "Reclaimed wastelands and improved land productivity — earning the 1993 Best Performing NGO award." },
];

export const defaultPeople = [
  { group: "FOUNDER", name: "V. R. Keshavraj", education: "M.A. (Social Work)", role: "Founder, Secretary & Executive Director", photoUrl: "/images/p-keshavraj.jpg", heading: "Our visionary founder", quote: "Dedicated to uplifting the underprivileged and creating lasting change.", message: "A social worker with a deep passion for uplifting communities, he has guided ARCOD’s mission since its founding. His expertise and compassionate approach have shaped our initiatives and touched countless lives — and under his leadership we continue to strive for a brighter, more equitable future for all." },
  {
    group: "LEADERSHIP", name: "Dr. Nalini Keshavraj", education: "", role: "Chief Executive Officer", photoUrl: "/images/l-nalini.jpg", heading: "Message from the CEO",
    quote: "Women are not merely participants in development — they are leaders, decision-makers and catalysts of social transformation.",
    message: [
      "At ARCOD, our journey is driven by a strong belief that sustainable development begins when communities are empowered to recognise their rights, realise their potential and actively shape their own future. Drawing on more than three decades of work with communities, we remain committed to advancing women’s empowerment, girl-child empowerment, gender equality and inclusive community development, particularly among marginalised and vulnerable communities.",
      "As the CEO of ARCOD, I strongly believe that women are not merely participants in development but are leaders, decision-makers and catalysts of social transformation. Our focus is on nurturing grassroots women’s leadership, strengthening the voices of adolescent girls and women, promoting gender justice, and creating inclusive spaces where every individual — irrespective of social, economic or cultural background — has an equal opportunity to participate and thrive. Through our work with marginalised communities, we strive to address inequalities, challenge discriminatory practices, strengthen community capacities and ensure that the most vulnerable voices are heard and represented.",
      "We remain committed to building resilient, inclusive and empowered communities where women and girls can exercise their rights, access opportunities, lead change and contribute meaningfully to society. True development is achieved when no one is left behind, and when community leadership, dignity, diversity and equality become the foundation of lasting social change.",
      "Together, let us build a just, inclusive and gender-equitable society where every woman and girl has the opportunity to lead, thrive and transform her community.",
    ].join("\n\n"),
  },
  {
    group: "LEADERSHIP", name: "T. Sivamurthi", education: "", role: "Deputy Director", photoUrl: "/images/l-sivamurthi.jpg", heading: "Message from the Deputy Director",
    quote: "Sustainable development begins with the aspirations, participation and leadership of rural communities.",
    message: [
      "At the Association for Rural Community Development (ARCOD), we believe that sustainable development begins with the aspirations, participation and leadership of rural communities. Our commitment is to create an inclusive and equitable society where every individual — particularly women, children, farmers and marginalised communities — has the opportunity to live with dignity and realise their full potential.",
      "Since its establishment in 1988, ARCOD has worked at the grassroots to address the challenges faced by rural communities. Over the past 38 years, our journey has been guided by the principles of community participation, empowerment, social justice and sustainable development. We have consistently focused on strengthening community institutions, promoting women’s leadership, improving livelihoods, conserving natural resources and facilitating access to essential services and opportunities.",
      "As we move forward, ARCOD is committed to responding to emerging development challenges, including climate change, environmental degradation, educational inequality, digital exclusion and the growing needs of vulnerable populations. We continue to strengthen our programmes through innovative approaches, strategic partnerships and community-led initiatives that build resilience and long-term impact.",
      "Meaningful development cannot be achieved by any organisation alone. It requires the collective effort of communities, government institutions, civil society organisations, donors and development partners. ARCOD values these partnerships and remains committed to transparency, accountability and responsible implementation of its programmes.",
      "I invite you to explore our work, learn about the progress made by the communities we serve, and join us in building a more just, inclusive and sustainable rural society. Together, we can turn aspirations into action and create lasting change for generations to come.",
    ].join("\n\n"),
  },
  { group: "GOVERNING", name: "P. Chandrasekar", education: "FCA", role: "President", photoUrl: "/images/p-chandrasekar.jpg" },
  { group: "GOVERNING", name: "S. Senthilkumar", education: "MBA", role: "Vice President", photoUrl: "/images/p-senthilkumar.jpg" },
  { group: "GOVERNING", name: "V. R. Keshavraj", education: "M.A. (Social Work)", role: "Founder & Secretary", photoUrl: "/images/p-keshavraj.jpg" },
  { group: "GOVERNING", name: "C. N. Prasanna Kumari", education: "M.A., B.L.", role: "Treasurer", photoUrl: "/images/p-prasanna.jpg" },
  { group: "GOVERNING", name: "Josephine Joseph", education: "M.A. (Social Work)", role: "Governing Body Member", photoUrl: "/images/p-josephine.jpg" },
  { group: "GOVERNING", name: "K. Ananth", education: "M.A. (Social Work)", role: "Governing Body Member", photoUrl: "/images/p-ananth.jpg" },
  { group: "GOVERNING", name: "Sujay", education: "B.E.", role: "Governing Body Member", photoUrl: "/images/p-sujay.jpg" },
  { group: "GENERAL", name: "B. V. Balaji", education: "", role: "General Body Member", photoUrl: "/images/p-balaji.jpg" },
  { group: "GENERAL", name: "D. G. Venkatesan", education: "", role: "General Body Member", photoUrl: "/images/p-venkatesan.jpg" },
  { group: "GENERAL", name: "Nagalakshmi", education: "", role: "General Body Member", photoUrl: "/images/p-nagalakshmi.jpg" },
  { group: "GENERAL", name: "Shanthi", education: "", role: "General Body Member", photoUrl: "/images/p-shanthi.jpg" },
];

export const defaultMilestones = [
  { year: "1988", title: "ARCOD is founded", body: "A fellowship from Shruti, New Delhi supports the establishment of the organisation in Rayakottai.", supportedBy: "Shruti, New Delhi" },
  { year: "1988–89", title: "Safe water & sanitation", body: "Awareness on safe drinking water and household toilets for rural and marginalised families.", supportedBy: "CAPART" },
  { year: "1989–92", title: "Wasteland development", body: "Reclamation of wastelands, improving land use and protecting the environment.", supportedBy: "Ministry of Environment & Forests, GoI" },
  { year: "1990–98", title: "Watershed management", body: "Watershed management and ecological agriculture in Kelamangalam block, strengthening water security.", supportedBy: "Misereor & EZE, Germany" },
  { year: "2000–04", title: "Reproductive & child health", body: "Improved reproductive and child health services across the project area.", supportedBy: "Tamil Nadu Voluntary Health Association" },
  { year: "2000–18", title: "Tea estate workers’ welfare", body: "Better living and working conditions for tea estate workers in Coimbatore, the Nilgiris and Tirunelveli.", supportedBy: "Fairtrade International, Germany" },
  { year: "2004–07", title: "Child-friendly villages", body: "Village planning that put children’s safety and well-being at the centre.", supportedBy: "UNICEF" },
  { year: "2004–20", title: "Community-driven HIV prevention", body: "Sixteen years of HIV prevention with communities and high-risk groups in Krishnagiri.", supportedBy: "TAI–VHS & TANSACS" },
  { year: "2006–09", title: "Women in local governance", body: "Strengthening women’s leadership in Panchayat Raj institutions across Krishnagiri District.", supportedBy: "The Hunger Project, USA" },
  { year: "2009–20", title: "Gift A Future", body: "Quality private-school education for underprivileged children in Krishnagiri and Dharmapuri.", supportedBy: "Altius Foundation" },
  { year: "2010", title: "Children of Krishnagiri", body: "Ongoing care and support for children and young adults born with HIV.", supportedBy: "[confirm partner]" },
  { year: "2012–23", title: "CHILDLINE 1098", body: "Emergency support for children in distress, ensuring their safety and well-being.", supportedBy: "MoWCD through Childline India Foundation" },
  { year: "2015–23", title: "Three Farmer Producer Organisations", body: "Farmer collectives that strengthen bargaining power and sustainable farming.", supportedBy: "NABARD" },
  { year: "2018", title: "LAMP — girls’ education", body: "Mentoring, competitions and exposure visits that keep rural girls in school.", supportedBy: "Luminous Power Technologies" },
  { year: "2023–26", title: "Sustainable agriculture", body: "Building farmers’ knowledge and practice of climate-resilient, low-input agriculture.", supportedBy: "Azim Premji Foundation" },
];

export const defaultAwards = [
  { year: "1993", title: "Best Performing NGO", by: "National Wasteland Development Board, MoEF, Govt. of India — among 10 NGOs in Tamil Nadu", imageUrl: "" },
  { year: "2013", title: "Best Performance", by: "Tamil Nadu State AIDS Control Society — among 24 NGOs, Targeted Intervention", imageUrl: "" },
  { year: "2014", title: "10 Years of Partnership", by: "TAI–Voluntary Health Services, HIV prevention", imageUrl: "/images/aw-plaque.jpg" },
  { year: "2016", title: "Certificate of Appreciation", by: "VHS Multi Speciality Hospital — Chennai flood relief", imageUrl: "/images/aw-vhs.jpg" },
  { year: "2022", title: "Certificate of Appreciation", by: "Dept. of Health & Family Welfare, Govt. of Tamil Nadu", imageUrl: "/images/aw-tn.jpg" },
];

export const defaultDocuments = [
  { title: "Annual Report", category: "ANNUAL_REPORT", period: "2025–26", description: "", fileUrl: "/reports/annual-report-2025-26.pdf" },
  { title: "Annual Report", category: "ANNUAL_REPORT", period: "2024–25", description: "", fileUrl: "/reports/annual-report-2024-25.pdf" }, // [confirm] file was named "Annual Report 2025"
  { title: "Audited Statements", category: "AUDIT", period: "2026", description: "", fileUrl: "/reports/audit-statements-2026.pdf" },
  { title: "Audited Statements", category: "AUDIT", period: "2025", description: "", fileUrl: "/reports/audit-statements-2025.pdf" },
  { title: "Registration details", category: "COMPLIANCE", period: "", description: "Society registration, PAN, 12A, 80G, FCRA, CSR-1 and NGO Darpan numbers", fileUrl: "/reports/registration-details.pdf" },
];

export const defaultCaseStories = [
  {
    slug: "ashoka-koppakarai-sustainable-agriculture",
    title: "Building a Better Future: The Journey of Ashoka",
    subtitle: "A success story of Ms. Ashoka, Koppakarai",
    programme: "Sustainable Agriculture",
    summary: "A mother of two and a community cadre, Ashoka attended every training in her panchayat — even when her family doubted her. Today she makes Panchakavya and Ragi Murukku and sells them to farmers in neighbouring villages.",
    coverUrl: "/images/ag-ashoka-koppakarai.jpg",
    fileUrl: "/reports/case-story-sustainable-agriculture.pdf",
    quote: "", quoteBy: "",
    body: `In the small village of Koppakarai, Tamil Nadu, Ms. Ashoka is an inspiration to many. She is a mother of two and a member of the Bagavathi Amman Farmers Interest Group (FIG). She also works as a Community Cadre, helping local farmers follow sustainable practices. Her journey has not only improved her life but also brought hope to her community.

## Overcoming challenges
At first, her path was not easy. Her husband was not supportive when she started her work. But Ms. Ashoka did not give up. She attended all the training programmes in her panchayat, learning new skills and farming techniques. Over time, her husband saw her determination and joined her efforts.

## Turning skills into entrepreneurship
With support from ARCOD, Ms. Ashoka began producing Panchakavya, a natural fertiliser that improves crop growth and keeps pests away. ARCOD gave her the basic materials, such as drums and raw ingredients, to start making Panchakavya. She worked hard and turned this into a small business, and is now preparing to sell Panchakavya to farmers in nearby panchayats such as Dhoddathimmanahalli, Thimjepalli and Pillari Agraharam.

## Expanding to value-added products
Ms. Ashoka did not stop with Panchakavya. With help from ARCOD, she learned to make value-added products like Ragi Murukku, a nutritious and tasty millet snack, and began selling it alongside Panchakavya. Her business grew, and she became more confident as a small entrepreneur.

## An inspiration to the community
Ms. Ashoka’s story is one of hard work, learning and perseverance. It shows that with support, courage and a strong will, great things can happen. She is on her way to becoming a successful businesswoman and is already a role model for women in her community.

## Spreading hope
Through her work, Ms. Ashoka has made a difference in the lives of her family, fellow farmers and neighbours. She has proved that small steps can lead to big changes — and that one person’s effort can inspire an entire community.`,
  },
  {
    slug: "kamaraj-lamp-ordinary-to-outstanding",
    title: "From Ordinary to Outstanding: The Inspiring Journey of Kamaraj",
    subtitle: "A success story of Kamaraj",
    programme: "LAMP · Education",
    summary: "An average student until 8th standard, Kamaraj joined the ARCOD-LAMP scholar programme in 2022. With a mentor’s patient, personal attention he rose to 4th rank in his 10th public exam and now holds 2nd rank in his 12th-standard class.",
    coverUrl: "/images/lamp-award.jpg",
    fileUrl: "",
    quote: "ARCOD-LAMP – என் வாழ்வின் திருப்புமுனை. (ARCOD-LAMP – a turning point in my life.)",
    quoteBy: "Kamaraj",
    body: `Kamaraj’s story is a powerful testament to how dedication and timely support can transform an average student into a top performer.

## Background and challenges
Kamaraj, a bright 12th-grade student, has faced significant personal challenges since his mother passed away in 2013. He lives with his father, his younger brother Naveen, his stepmother and his stepsister Dharshini. While his father cares for them deeply, Kamaraj and Naveen do not share a close relationship with their stepmother.

Academically, Kamaraj had a strong desire to excel and make his family proud. But he faced a big hurdle, particularly in English. Even simple questions felt like a mountain to climb. The spark of learning was visible in his eyes, yet every mark was a struggle, and he found it hard to focus on his studies at home.

## The turning point: support from an ARCOD-LAMP mentor
In 2022, when Kamaraj was in 9th standard, he was selected for the ARCOD-LAMP scholar programme after a rigorous test. The evening class, held from 4:15 pm to 5:30 pm, became the anchor he needed.

His mentor quickly recognised his difficulty in grasping questions, especially in English. The answer was personal, dedicated attention. The mentor didn’t just teach during class — they sat with him afterwards, simplified complex lessons and broke big questions down into short, manageable points.

This extra effort proved transformative. Kamaraj, who couldn’t focus at home, made the most of his time when the mentor was available. His commitment was unwavering: he attended the LAMP class regularly and sincerely, never missing a single day.

## The remarkable result
- 9th and 10th standard: his name began appearing in the toppers’ list.
- 10th public exam: he secured 4th rank in his school.
- 12th standard (current): he proudly holds 2nd rank in his class.

## Insights and gratitude
Kamaraj’s story is a powerful lesson: success comes to those who face every challenge with courage and determination. In his own words, he credits the ARCOD-LAMP team for transforming his life:

- Mentorship: his LAMP mentor convinced his father not to send him to a hostel for 11th grade, believing he would be better cared for and taught locally. Kamaraj believes he would not have studied as well in a hostel.
- Guidance: he received career counselling after 10th grade, which helped him choose the right academic group and future path when he was unsure.
- Life skills: he learned about caring for the environment through the Green Dream Foundation — even receiving a gooseberry sapling that now bears fruit — and gained social awareness through sessions on menstrual hygiene.
- Support: the healthy snacks provided during the tiring evening classes gave him the energy he needed.
- Exposure: his visit to the Visvesvaraya Museum was his first such experience and brought him great joy and learning.
- Skills: spoken English classes helped him correct the small mistakes he used to make in exams.

Kamaraj’s journey proves that success isn’t just about luck or natural talent, but about the inner fire that keeps one moving forward, whatever the obstacles. “Overall, I learned a lot of things in my life. So, thanks to the ARCOD-LAMP team,” says the humble young man.`,
  },
  {
    slug: "hashini-lamp-fear-and-health",
    title: "Guiding a Student Through Fear and Health Challenges",
    subtitle: "A success story of Hashini",
    programme: "LAMP · Education",
    summary: "When health problems and fear kept Hashini away from school, her ARCOD-LAMP mentor visited her family, encouraged medical care and stayed in touch. She returned to school and did well in her quarterly exams.",
    coverUrl: "/images/lamp-mentoring.jpg",
    fileUrl: "",
    quote: "ARCOD-LAMP என் வாழ்வின் முன்னோடி. (ARCOD-LAMP is a pioneer in my life.)",
    quoteBy: "Hashini",
    body: `## Background
Hashini is a 12th-grade student from a modest family. Her father works in a textile shop, her mother is a homemaker, and her elder sister is in college. Hashini has always been a sincere and academically strong student with a real interest in her studies.

## Challenges
Midway through 11th grade, Hashini’s school attendance became irregular, and she eventually took a long leave. Attempts to contact her were unsuccessful — her phone stayed unreachable for several days, which raised concern.

At a LAMP parents’ meeting, Hashini’s mother shared that her daughter had been suffering from health problems, including a skin condition and prolonged menstrual cycles. Along with these medical concerns, the family also believed that Hashini might be affected by witchcraft (suniyam or mai vaithal).

Hashini became aware of these discussions, and they affected her deeply. She felt frightened and confused, wondering why this was happening to her and whether her condition was life-threatening. Although she woke up each morning meaning to go to school, she would suddenly experience shaking in her hands and legs and feel weak and anxious. She stopped attending school, which caused distress to both Hashini and her parents.

## Intervention and support
The ARCOD-LAMP mentor made a home visit to understand the situation and guide Hashini and her family. The mentor explained to Hashini’s mother that discussing witchcraft in front of Hashini had increased her fear and distress.

The family was advised to seek proper medical treatment and professional counselling. The mentor reassured Hashini that witchcraft has no scientific basis and cannot cause harm, and that skin conditions and menstrual irregularities are medical issues that can be treated with the right care.

The mentor kept in regular touch with Hashini, offering reassurance, emotional support and motivation, and gently encouraged her to focus on her health and education and to understand that her condition was manageable.

## Outcome
With continuous guidance and reassurance, Hashini gradually became calmer and more confident. Her fears eased, and she began attending school regularly again. She sat her quarterly examinations and performed well. The ARCOD-LAMP mentor continues to stay in touch to make sure she keeps receiving support and encouragement.`,
  },
];

/** Partner logos (homepage strip). [confirm] the name of "partner-33" (orange hand logo). */
export const defaultPartners = [
  { name: "Luminous Power Technologies", logoUrl: "/images/partners/luminous-power-technologies.jpg", website: "" },
  { name: "Azim Premji Foundation", logoUrl: "/images/partners/azim-premji-foundation.jpg", website: "" },
  { name: "UNICEF", logoUrl: "/images/partners/unicef.jpg", website: "" },
  { name: "NABARD", logoUrl: "/images/partners/nabard.jpg", website: "" },
  { name: "Ministry of Environment, Forest and Climate Change", logoUrl: "/images/partners/ministry-of-environment-forest-and-clima.jpg", website: "" },
  { name: "Tamil Nadu State AIDS Control Society", logoUrl: "/images/partners/tamil-nadu-state-aids-control-society.jpg", website: "" },
  { name: "Dept. of Social Welfare & Women Empowerment, Govt. of Tamil Nadu", logoUrl: "/images/partners/dept-of-social-welfare-and-women-empower.jpg", website: "" },
  { name: "India Literacy Project", logoUrl: "/images/partners/india-literacy-project.jpg", website: "" },
  { name: "Childline 1098", logoUrl: "/images/partners/childline-1098.jpg", website: "" },
  { name: "Aide et Action", logoUrl: "/images/partners/aide-et-action.jpg", website: "" },
  { name: "Misereor", logoUrl: "/images/partners/misereor.jpg", website: "" },
  { name: "EZE Germany", logoUrl: "/images/partners/eze-germany.jpg", website: "" },
  { name: "Oxfam", logoUrl: "/images/partners/oxfam.jpg", website: "" },
  { name: "The Hunger Project", logoUrl: "/images/partners/the-hunger-project.jpg", website: "" },
  { name: "Fairtrade International", logoUrl: "/images/partners/fairtrade-international.jpg", website: "" },
  { name: "CAPART", logoUrl: "/images/partners/capart.jpg", website: "" },
  { name: "Central Social Welfare Board", logoUrl: "/images/partners/central-social-welfare-board.jpg", website: "" },
  { name: "Rashtriya Mahila Kosh", logoUrl: "/images/partners/rashtriya-mahila-kosh.jpg", website: "" },
  { name: "HUDCO", logoUrl: "/images/partners/hudco.jpg", website: "" },
  { name: "Indo-Global Social Service Society", logoUrl: "/images/partners/indo-global-social-service-society.jpg", website: "" },
  { name: "Friends of Women's World Banking", logoUrl: "/images/partners/friends-of-women-s-world-banking.jpg", website: "" },
  { name: "Bala Mandir Research & Resource Centre", logoUrl: "/images/partners/bala-mandir-research-and-resource-centre.jpg", website: "" },
  { name: "SRUTI", logoUrl: "/images/partners/sruti.jpg", website: "" },
  { name: "TAI – Voluntary Health Services", logoUrl: "/images/partners/tai-voluntary-health-services.jpg", website: "" },
  { name: "Tamil Nadu Voluntary Health Association", logoUrl: "/images/partners/tamil-nadu-voluntary-health-association.jpg", website: "" },
  { name: "Altius Foundation", logoUrl: "/images/partners/altius-foundation.jpg", website: "" },
  { name: "Titan Company", logoUrl: "/images/partners/titan-company.jpg", website: "" },
  { name: "Saint-Gobain", logoUrl: "/images/partners/saint-gobain.jpg", website: "" },
  { name: "Asian Paints", logoUrl: "/images/partners/asian-paints.jpg", website: "" },
  { name: "HSBC", logoUrl: "/images/partners/hsbc.jpg", website: "" },
  { name: "HDFC Bank", logoUrl: "/images/partners/hdfc-bank.jpg", website: "" },
  { name: "State Bank of India", logoUrl: "/images/partners/state-bank-of-india.jpg", website: "" },
  { name: "Microchip", logoUrl: "/images/partners/microchip.jpg", website: "" },
  { name: "Infoblox", logoUrl: "/images/partners/infoblox.jpg", website: "" },
  { name: "Target", logoUrl: "/images/partners/target.jpg", website: "" },
  { name: "Fragomen", logoUrl: "/images/partners/fragomen.jpg", website: "" },
  { name: "Partner (name to confirm)", logoUrl: "/images/partners/partner-33.jpg", website: "" },
];

/** Terms text before update 5 — used to update it only if ARCOD hasn’t edited it. */
export const termsTextV1 = "By using arcod.in you agree to these terms.\n\n## About us\nThis website is run by Association for Rural Community Development (ARCOD), a society registered under the Tamil Nadu Societies Registration Act, 1975 (Reg. No. 3/1988), with its office at 4/637, Krishnagiri Road, Rayakottai – 635 116, Krishnagiri District, Tamil Nadu.\n\n## Content\nPhotos, text and reports on this site belong to ARCOD unless stated otherwise. Please ask us before reusing them. Photos of community members are published with their consent.\n\n## Donations\nDonations are voluntary contributions to ARCOD and are used only for its charitable objectives. Online donations are processed securely by Razorpay. ARCOD is registered under Section 80G of the Income Tax Act, 1961 (No. AAAAA1356J25CH02), so eligible Indian donors can claim a tax deduction. Foreign contributions are accepted only as permitted under the Foreign Contribution (Regulation) Act, 2010 (FCRA Reg. No. 75870024).\n\n## Links to other websites\nThis site may link to other websites. ARCOD is not responsible for their content.\n\n## Governing law\nThese terms are governed by the laws of India. Any dispute is subject to the exclusive jurisdiction of the courts at Krishnagiri, Tamil Nadu.\n\n## Changes\nWe may update these terms from time to time. The latest version will always be on this page.\n\n## Contact\nFor any questions about these terms, email {email}.";
