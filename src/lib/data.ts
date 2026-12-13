/* ------------------------------------------------------------------ */
/*  CONTENT — Stephen Jonathan Onggowarsito                           */
/*  Sources: LinkedIn (identity, headline, education, role) +          */
/*  verified certificate corpus (25 docs, Drive archive)               */
/* ------------------------------------------------------------------ */

export const IDENTITY = {
  name: "Stephen Jonathan Onggowarsito",
  short: "Stephen J. O.",
  initials: "SJO",
  role: "Creative Technologist",
  headline:
    "Creative Technologist — Undergraduate ISB Student & Student Mentor at Universitas Ciputra Surabaya",
  email: "stephjonathan02@gmail.com",
  linkedin:
    "https://www.linkedin.com/in/stephen-jonathan-onggowarsito-4a64a838a",
  location: "Surabaya, Indonesia",
  coords: "7.2575° S / 112.7521° E",
  timezone: "Asia/Jakarta",
};

export const MARQUEE = [
  "PHOTOGRAPHER",
  "GRAPHIC DESIGNER",
  "FILMMAKER",
  "CREATIVE TECHNOLOGIST",
  "VISUAL ENGINEER",
];

/* ------------------------------ stats ---------------------------- */

export const STATS = [
  { value: 221, suffix: "+", label: "ASSETS INDEXED" },
  { value: 25, suffix: "", label: "CERTIFICATES EARNED" },
  { value: 4, suffix: "", label: "CREATIVE DISCIPLINES" },
  { value: 27, suffix: "", label: "FILMS CUT" },
];

/* --------------------------- photography -------------------------- */

export type Photo = {
  slug: string;
  chapter: "NIGHT" | "FIELD" | "WILD" | "CULINARY" | "STRUCTURES";
  title: string;
  place: string;
  year: string;
  kind: "SOOC" | "EDITED";
  w: number; // intrinsic aspect ratio w
  h: number; // intrinsic aspect ratio h
  span?: "tall" | "wide";
};

export const CHAPTERS = [
  { id: "ALL", label: "ALL WORK" },
  { id: "NIGHT", label: "NIGHT" },
  { id: "FIELD", label: "FIELD" },
  { id: "WILD", label: "WILD" },
  { id: "CULINARY", label: "CULINARY" },
  { id: "STRUCTURES", label: "STRUCTURES" },
] as const;

export const PHOTOS: Photo[] = [
  // NIGHT — straight out of camera street work
  { slug: "ph-bokeh-night", chapter: "NIGHT", title: "Under the String Lights", place: "Surabaya", year: "2023", kind: "SOOC", w: 3, h: 4 },
  { slug: "ph-cafe-lights", chapter: "NIGHT", title: "Hillside Glow", place: "East Java", year: "2023", kind: "SOOC", w: 3, h: 2 },
  { slug: "ph-lantern-group", chapter: "NIGHT", title: "The Gathering", place: "East Java", year: "2023", kind: "SOOC", w: 3, h: 2 },
  { slug: "ph-lantern-stairs", chapter: "NIGHT", title: "Lantern Ascent", place: "East Java", year: "2023", kind: "SOOC", w: 3, h: 4, span: "tall" },
  { slug: "ph-night-table", chapter: "NIGHT", title: "Screens at Supper", place: "Surabaya", year: "2023", kind: "SOOC", w: 3, h: 2 },
  { slug: "ph-florist", chapter: "NIGHT", title: "The Florist's Door", place: "Surabaya", year: "2023", kind: "SOOC", w: 3, h: 4, span: "tall" },
  { slug: "ph-heha", chapter: "NIGHT", title: "Neon Crew", place: "East Java", year: "2023", kind: "SOOC", w: 3, h: 2 },
  // FIELD — travel / landscape
  { slug: "ph-window", chapter: "FIELD", title: "Aperture to the Forest", place: "East Java", year: "2024", kind: "SOOC", w: 3, h: 4, span: "tall" },
  { slug: "ph-volcano", chapter: "FIELD", title: "Before the Volcano", place: "Mount Batur", year: "2024", kind: "SOOC", w: 3, h: 2 },
  { slug: "ph-jeep", chapter: "FIELD", title: "Rooftop Scout", place: "East Java", year: "2024", kind: "SOOC", w: 3, h: 2 },
  { slug: "ph-hillside", chapter: "FIELD", title: "Quiet Hillside", place: "East Java", year: "2024", kind: "SOOC", w: 3, h: 4 },
  { slug: "ph-cliff", chapter: "FIELD", title: "Edge of the Cove", place: "Nusa Penida", year: "2024", kind: "SOOC", w: 3, h: 2 },
  // WILD — zoo / wildlife, Lightroom edited
  { slug: "ph-lizard", chapter: "WILD", title: "Red Watcher", place: "Jatim Park 2", year: "2025", kind: "EDITED", w: 3, h: 4 },
  { slug: "ph-birds", chapter: "WILD", title: "Still Water", place: "Jatim Park 2", year: "2025", kind: "EDITED", w: 3, h: 2 },
  { slug: "ph-meerkat", chapter: "WILD", title: "Sentinel", place: "Jatim Park 2", year: "2025", kind: "EDITED", w: 3, h: 4, span: "tall" },
  { slug: "ph-antelope", chapter: "WILD", title: "Eye Level", place: "Jatim Park 2", year: "2025", kind: "EDITED", w: 3, h: 2 },
  { slug: "ph-alpaca", chapter: "WILD", title: "Behind the Tree", place: "Jatim Park 2", year: "2025", kind: "EDITED", w: 3, h: 2 },
  { slug: "ph-hornbill", chapter: "WILD", title: "Casque", place: "Jatim Park 2", year: "2025", kind: "EDITED", w: 3, h: 4 },
  // CULINARY — food styling, Lightroom edited
  { slug: "ph-food-bowl", chapter: "CULINARY", title: "One Bowl, Overhead", place: "Studio", year: "2025", kind: "EDITED", w: 4, h: 5, span: "tall" },
  { slug: "ph-food-moody", chapter: "CULINARY", title: "Moody Heat", place: "Studio", year: "2025", kind: "EDITED", w: 4, h: 5 },
  { slug: "ph-food-bag", chapter: "CULINARY", title: "Yellow Table", place: "Studio", year: "2025", kind: "EDITED", w: 3, h: 2 },
  { slug: "ph-food-wrap", chapter: "CULINARY", title: "Wrapped", place: "Studio", year: "2025", kind: "EDITED", w: 4, h: 5 },
  { slug: "ph-food-flatlay", chapter: "CULINARY", title: "The Spread", place: "Studio", year: "2025", kind: "EDITED", w: 3, h: 2 },
  { slug: "ph-food-fillet", chapter: "CULINARY", title: "Sealed & Sorted", place: "Studio", year: "2025", kind: "EDITED", w: 3, h: 2 },
  // STRUCTURES — urban geometry / archive
  { slug: "ph-corridor", chapter: "STRUCTURES", title: "Teal Corridor", place: "Archive", year: "2024", kind: "EDITED", w: 3, h: 4 },
  { slug: "ph-building", chapter: "STRUCTURES", title: "Concrete Sky", place: "Archive", year: "2024", kind: "EDITED", w: 3, h: 2 },
  { slug: "ph-stairwell", chapter: "STRUCTURES", title: "Descent", place: "Archive", year: "2024", kind: "EDITED", w: 3, h: 4, span: "tall" },
  { slug: "ph-lake", chapter: "STRUCTURES", title: "Turquoise Calm", place: "Archive", year: "2024", kind: "EDITED", w: 3, h: 4 },
  { slug: "ph-rooftop", chapter: "STRUCTURES", title: "Dusk Rooftop", place: "Archive", year: "2024", kind: "EDITED", w: 3, h: 4 },
  { slug: "ph-glass", chapter: "STRUCTURES", title: "Glass Ceiling", place: "Archive", year: "2024", kind: "EDITED", w: 3, h: 4 },
  { slug: "ph-mirror", chapter: "STRUCTURES", title: "Mirror Field", place: "Archive", year: "2024", kind: "EDITED", w: 3, h: 4 },
  { slug: "ph-tunnel", chapter: "STRUCTURES", title: "Vanishing Point", place: "Archive", year: "2024", kind: "EDITED", w: 3, h: 4 },
];

/* ------------------------------ design ---------------------------- */

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  kind: string;
  client: string;
  desc: string;
  tags: string[];
  ext: "jpg" | "png";
  wide?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "porprov",
    index: "V—01",
    title: "PORPROV VIII JATIM 2023",
    subtitle: "Official Event Identity — East Java Provincial Sports Week",
    year: "2023",
    kind: "Logo & Symbol System",
    client: "Pemerintah Provinsi Jawa Timur",
    desc: "Official logo for the VIII East Java Provincial Sports Week — a rising sun, three interlocking rings and paired wings, every element annotated with its philosophy. Designed, documented and delivered as the event's public identity.",
    tags: ["IDENTITY", "VECTOR", "OFFICIAL"],
    ext: "jpg",
    wide: true,
  },
  {
    slug: "bungtomo",
    index: "V—02",
    title: "BUNG TOMO",
    subtitle: "Historical Tribute Poster — Suara Nusantara",
    year: "2023",
    kind: "Illustrated Poster",
    client: "Personal / Competition",
    desc: "A propaganda-poster tribute to Surabaya's 10 November resistance — Yamato Hotel, bamboo spears and halftone fire, composed in the red-white of the flag.",
    tags: ["POSTER", "ILLUSTRATION", "HISTORY"],
    ext: "jpg",
  },
  {
    slug: "benteng",
    index: "V—03",
    title: "BENTENG KEDUNG COWEK",
    subtitle: "Documentary Poster — Di Balik Dinding Tua",
    year: "2024",
    kind: "Film Poster Design",
    client: "Documentary Production",
    desc: "Key art for a documentary on the last colonial fortress of Surabaya — rain-soaked moss, golden-green grade and distressed typography for a story behind an old wall.",
    tags: ["POSTER", "FILM", "GRADE"],
    ext: "jpg",
  },
  {
    slug: "mangkujiwo",
    index: "V—04",
    title: "MANGKUJIWO",
    subtitle: "Horror Key Art — Competition Entry",
    year: "2023",
    kind: "Poster Manipulation",
    client: "LOMBA POSTER",
    desc: "Indonesian horror poster built from cutout compositing, red particle atmosphere and a hook welded into the title itself. Built to scare, placed to be remembered.",
    tags: ["POSTER", "COMPOSITING", "HORROR"],
    ext: "jpg",
  },
  {
    slug: "ntapzup-logo",
    index: "V—05",
    title: "NTAPZUP",
    subtitle: "Streetwear Brand Identity & Store System",
    year: "2024–2025",
    kind: "Brand Identity",
    client: "NtapzUp — Shopee Store",
    desc: "Full DIY brand kit for a homegrown streetwear label: graffiti logotype, product photography direction for its Shopee storefront, and animated launch teasers. One person, end-to-end.",
    tags: ["BRAND", "E-COMMERCE", "MOTION"],
    ext: "jpg",
  },
];

export const APPAREL = [
  { slug: "tee-saitama", ext: "png", label: "SAITAMA — BACK PRINT" },
  { slug: "tee-zerotwo", ext: "png", label: "ZERO TWO — CHEST" },
  { slug: "tee-kuromi", ext: "png", label: "KUROMI — FRONT" },
  { slug: "tee-marine", ext: "png", label: "MARINE KITAGAWA" },
  { slug: "tee-aether", ext: "png", label: "AETHERWING" },
  { slug: "tee-croc", ext: "png", label: "URBAN PUNK CROC" },
  { slug: "tee-fantastic4", ext: "png", label: "FANTASTIC 4" },
  { slug: "shopee-saitama", ext: "jpg", label: "STORE — SAITAMA" },
  { slug: "shopee-zerotwo", ext: "jpg", label: "STORE — ZERO TWO" },
  { slug: "shopee-kuromi", ext: "jpg", label: "STORE — KUROMI" },
  { slug: "shopee-croc", ext: "jpg", label: "STORE — CROC" },
];

export const EXTRA_LOGOS = [
  { slug: "mentor-logo", ext: "jpg", label: "STUDENT MENTOR — ISB" },
  { slug: "esport-logo", ext: "jpg", label: "MLBB TEAM EMBLEM — ILTU" },
  { slug: "beatsgroove", ext: "png", label: "THEBEATSGROOVE — YT" },
  { slug: "stpvx", ext: "jpg", label: "STPVX EMBLEM" },
  { slug: "vemect", ext: "png", label: "VEMECT — SHOPEE" },
  { slug: "kitakita", ext: "jpg", label: "KITAKITA" },
];

/* ------------------------------- films ---------------------------- */

export type Film = {
  slug: string;
  title: string;
  role: string;
  year: string;
  desc: string;
  duration: string;
  ratio: "land" | "port"; // native format
  span: "big" | "half" | "third" | "wide";
};

export const FILMS: Film[] = [
  {
    slug: "ntapzup-fantastic4",
    title: "FANTASTIC 4 — LAUNCH FILM",
    role: "DIRECTOR / EDITOR",
    year: "2025",
    desc: "Streetwear launch teaser for NtapzUp's Fantastic 4 drop — cut hard, graded dark.",
    duration: "00:30",
    ratio: "land",
    span: "big",
  },
  {
    slug: "ntapzup-teaser",
    title: "NTAPZUP — FRESHER THAN EVER",
    role: "DIRECTOR / EDITOR",
    year: "2025",
    desc: "Brand teaser: plastic-wrapped garments, low light, texture-first product film.",
    duration: "00:22",
    ratio: "port",
    span: "half",
  },
  {
    slug: "food-ad",
    title: "SELLING DAY — FOOD SPOT",
    role: "DIRECTOR / EDITOR",
    year: "2025",
    desc: "Night-city food commercial — plate in foreground, skyline in bokeh, appetite in between.",
    duration: "00:45",
    ratio: "port",
    span: "third",
  },
  {
    slug: "machazen",
    title: "MACHAZEN — STOP MOTION",
    role: "ANIMATOR / EDITOR",
    year: "2025",
    desc: "Tabletop stop-motion spot for a matcha brand. “You forgot something.”",
    duration: "00:15",
    ratio: "port",
    span: "third",
  },
  {
    slug: "minecraft",
    title: "MINECRAFT — S-LOGO ANIMATION",
    role: "ANIMATOR",
    year: "2024",
    desc: "Iridescent channel ident, animated and edited for TikTok.",
    duration: "00:12",
    ratio: "port",
    span: "third",
  },
  {
    slug: "backrooms",
    title: "BACKROOMS — PART I",
    role: "DIRECTOR / EDITOR",
    year: "2023",
    desc: "Indonesian take on the Backrooms universe — hazmat suits, parking garages, dread.",
    duration: "01:20",
    ratio: "port",
    span: "half",
  },
  {
    slug: "tee-process",
    title: "T-SHIRT DESIGN FAIL — PROCESS",
    role: "DESIGNER",
    year: "2024",
    desc: "Raw screen capture: a garment graphic born, killed and reworked in real time.",
    duration: "00:40",
    ratio: "land",
    span: "wide",
  },
];

/* ------------------------------ ledger ---------------------------- */

export type Cert = {
  year: string;
  date: string;
  title: string;
  issuer: string;
  type: "AWARD" | "COMPETITION" | "CERTIFICATION" | "SEMINAR" | "SERVICE";
  note?: string;
  highlight?: boolean;
};

export const CERTS: Cert[] = [
  {
    year: "2022",
    date: "JUN 2022",
    title: "Chinese Culture Games 2022",
    issuer: "Universitas Widya Kartika, Surabaya",
    type: "COMPETITION",
  },
  {
    year: "2022",
    date: "AUG 2022",
    title: "Mobile Legends — Find IT! E-Sport",
    issuer: "Find IT! 2022",
    type: "COMPETITION",
  },
  {
    year: "2022",
    date: "DEC 2022",
    title: "National TikTok Video Competition",
    issuer: "STIKES Nani Hasanuddin, Makassar",
    type: "COMPETITION",
    note: "“Moment Tak Terlupakan pada Masa SMA” — national entry",
  },
  {
    year: "2023",
    date: "JAN 2023",
    title: "Poetry Competition — St. Brigid's Day",
    issuer: "Embassy of Ireland to Indonesia & ASEAN",
    type: "COMPETITION",
    note: "Theme: Achievements of Women",
  },
  {
    year: "2023",
    date: "2023",
    title: "PORPROV VIII JATIM 2023 — Official Logo",
    issuer: "East Java Provincial Sports Week",
    type: "AWARD",
    note: "Official event identity selected & published",
    highlight: true,
  },
  {
    year: "2024",
    date: "JAN 2024",
    title: "RAMYEON — Youthful Eating Project",
    issuer: "CIMSA UNAIR × SMA 1 Gloria Surabaya",
    type: "SERVICE",
  },
  {
    year: "2024",
    date: "JUN 2024",
    title: "UI/UX Designer Seminar",
    issuer: "BINUS University × KABE Indonesia",
    type: "SEMINAR",
  },
  {
    year: "2024",
    date: "2024",
    title: "IDEANATION Business Plan Competition",
    issuer: "IPB University — School of Business",
    type: "COMPETITION",
    note: "Empowering Digital Innovation for a Sustainable World",
  },
  {
    year: "2024",
    date: "DEC 2024",
    title: "Adobe Photoshop Workshop",
    issuer: "LEUCREATION — Universitas Ciputra Surabaya",
    type: "CERTIFICATION",
    note: "Essential Tools & Techniques — Grade B",
  },
  {
    year: "2025",
    date: "JAN 2025",
    title: "Applied Math Expo 2024 — BEST WINNER",
    issuer: "UC-ISB, Universitas Ciputra Surabaya",
    type: "AWARD",
    note: "No. 002/UC-ISB/CA/I/2025",
    highlight: true,
  },
  {
    year: "2025",
    date: "JUN 2025",
    title: "SAP01 — SAP Overview",
    issuer: "SAP University Partnership Program",
    type: "CERTIFICATION",
    note: "Universitas Ciputra × UKDW",
  },
  {
    year: "2025",
    date: "2025",
    title: "International Property Business Plan Competition",
    issuer: "Property Academy Indonesia",
    type: "COMPETITION",
    note: "Team “Imagine Losing To Us”",
  },
  {
    year: "2025",
    date: "OCT 2025",
    title: "Python",
    issuer: "Kaggle Learn",
    type: "CERTIFICATION",
  },
  {
    year: "2025",
    date: "NOV 2025",
    title: "Batik Festival 2025",
    issuer: "Universitas Ciputra Surabaya",
    type: "COMPETITION",
  },
  {
    year: "2025",
    date: "DEC 2025",
    title: "The Global Chapter — Career Abroad",
    issuer: "IBM-IC Student Union, UC Surabaya",
    type: "SEMINAR",
  },
  {
    year: "2025",
    date: "DEC 2025",
    title: "Art of Voice — Professional Pitching",
    issuer: "IBM-IC Student Union, UC Surabaya",
    type: "SEMINAR",
  },
  {
    year: "2026",
    date: "JAN 2026",
    title: "Property Marketing Webinar",
    issuer: "UC Library — Universitas Ciputra",
    type: "SEMINAR",
  },
  {
    year: "2026",
    date: "APR 2026",
    title: "Python 101 for Data Science",
    issuer: "IBM SkillsBuild — PY0101EN",
    type: "CERTIFICATION",
  },
  {
    year: "2026",
    date: "APR 2026",
    title: "Data Analysis with Python",
    issuer: "IBM SkillsBuild — DA0101EN",
    type: "CERTIFICATION",
  },
  {
    year: "2026",
    date: "APR 2026",
    title: "Data Visualization with Python",
    issuer: "IBM SkillsBuild — DV0101EN",
    type: "CERTIFICATION",
  },
  {
    year: "2026",
    date: "APR 2026",
    title: "Intro to Programming",
    issuer: "Kaggle Learn",
    type: "CERTIFICATION",
  },
  {
    year: "2026",
    date: "JUN 2026",
    title: "Applied Data Science with Python — Level 2",
    issuer: "IBM — Credly Verified Badge",
    type: "CERTIFICATION",
    highlight: true,
  },
];

export const CERT_TYPES = [
  { id: "ALL", label: "ALL" },
  { id: "AWARD", label: "AWARDS" },
  { id: "COMPETITION", label: "COMPETITIONS" },
  { id: "CERTIFICATION", label: "CERTIFICATIONS" },
  { id: "SEMINAR", label: "SEMINARS" },
  { id: "SERVICE", label: "COMMUNITY" },
] as const;

/* ------------------------------ about ----------------------------- */

export const ABOUT_FACTS = [
  {
    label: "EDUCATION",
    lines: ["Undergraduate — ISB", "Universitas Ciputra Surabaya", "Alumni — SMA Kristen Gloria 1"],
  },
  {
    label: "ROLE",
    lines: ["Student Mentor — UC Surabaya", "Founder / Everything — NtapzUp", "Creative Freelancer"],
  },
  {
    label: "TOOLBOX",
    lines: ["Camera & Lightroom", "Photoshop & Illustrator", "Premiere / After Effects / Mine-imator"],
  },
];

export const ABOUT_PARA =
  "I build visual systems — photographs that hold a night together, identities a province could wear, films cut for the feed. Based in Surabaya, studying Information Systems Business while mentoring students at UC — and shipping creative work under deadline.";

export const ABOUT_TICKET = [
  { k: "FIG.", v: "01" },
  { k: "SUBJECT", v: "THE OPERATOR" },
  { k: "STATUS", v: "OPEN FOR WORK" },
  { k: "BASE", v: "SURABAYA, ID" },
];
