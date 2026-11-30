// Fixed site structure. Everything ARCOD may want to change (text, people, programmes,
// reports, stories, photos…) is edited from /admin — starting content lives in lib/defaults.ts.

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programmes", label: "Programmes" },
  { href: "/stories", label: "Stories" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

// Starting gallery — copied into the media library on first admin login, where it can be edited.
export const curatedGallery = [
  { src: "/images/lamp-trip.jpg", title: "LAMP exposure visit, 2024", album: "Education", caption: "Students from the LAMP programme on an exposure visit to a science museum, February 2024.", span: "big" },
  { src: "/images/ag-millet.jpg", title: "Millet field demonstration", album: "Agriculture", caption: "A demonstration plot of climate-resilient millet under the Sustainable Agriculture programme with Azim Premji Foundation.", span: "wide" },
  { src: "/images/lamp-kabaddi1.jpg", title: "Inter-school kabaddi, 2022", album: "Education", caption: "Girls compete in kabaddi at the LAMP inter-school competition held at ARCOD Namma Veedu, February 2022." },
  { src: "/images/campus-aerial3.jpg", title: "ARCOD Namma Veedu campus", album: "Campus", caption: "Our training campus at Rayakottai, set among the hills of Krishnagiri District.", span: "tall" },
  { src: "/images/lamp-dance.jpg", title: "LAMP launch ceremony, 2023", album: "Education", caption: "A classical dance performance at the launch of LAMP Batch 2023, a CSR initiative of Luminous Power Technologies." },
  { src: "/images/ag-tomato.jpg", title: "Tomato harvest", album: "Agriculture" },
  { src: "/images/ev-summercamp.jpg", title: "Children of Krishnagiri summer camp", album: "Events" },
  { src: "/images/lamp-science1.jpg", title: "Science centre visit", album: "Education" },
  { src: "/images/ev-walkathon.jpg", title: "Youth awareness walkathon", album: "Events", span: "wide" },
  { src: "/images/ag-panchakavya.jpg", title: "Preparing Panchakavya", album: "Agriculture", caption: "Farmers prepare Panchakavya, a natural fertiliser, during a hands-on training." },
  { src: "/images/lamp-drawing.jpg", title: "Drawing competition", album: "Education" },
  { src: "/images/campus-library.jpg", title: "Pichu Iyer Library", album: "Campus", caption: "The Pichu Iyer Library on the ARCOD campus, open to students and trainees." },
  { src: "/images/ag-women-training.jpg", title: "Women’s millet value-addition training", album: "Agriculture", caption: "Women farmers learn to make millet-based snacks such as Ragi Murukku to add income from their harvest.", span: "wide" },
  { src: "/images/lamp-girls.jpg", title: "LAMP students", album: "Education" },
  { src: "/images/ev-candle.jpg", title: "Candle-lighting ceremony", album: "Events" },
  { src: "/images/lamp-kabaddi2.jpg", title: "Kabaddi team in play", album: "Education" },
  { src: "/images/campus-auditorium.jpg", title: "Auditorium", album: "Campus" },
  { src: "/images/ag-fpo.jpg", title: "Farmer Producer Organisation meeting", album: "Agriculture" },
  { src: "/images/lamp-interschool.jpg", title: "Inter-school competition, 2022", album: "Education", span: "wide" },
  { src: "/images/ev-hall.jpg", title: "Community meeting", album: "Events" },
  { src: "/images/ag-biochar.jpg", title: "Biochar demonstration", album: "Agriculture" },
  { src: "/images/lamp-science2.jpg", title: "Hands-on learning at the science centre", album: "Education" },
  { src: "/images/campus-hall.jpg", title: "Training hall", album: "Campus" },
  { src: "/images/ev-walk2.jpg", title: "Walkathon", album: "Events" },
  { src: "/images/ag-group.jpg", title: "Farmer trainees at the auditorium", album: "Agriculture", span: "wide" },
  { src: "/images/lamp-guests.jpg", title: "LAMP launch guests", album: "Education" },
  { src: "/images/campus-guestroom.jpg", title: "Residential rooms", album: "Campus" },
  { src: "/images/ev-awareness.jpg", title: "Health awareness session", album: "Events" },
] as const;

export const albums = ["Education", "Agriculture", "Children", "Health", "Women", "Events", "Campus", "General"];
export const eventCategories = ["Education", "Agriculture", "Children", "Health", "Women", "Community", "Celebration"];
