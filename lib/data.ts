export type ProjectCategory = "All" | "Web" | "Design" | "Mini App";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  tags: string[];
  repoUrl: string;
  demoUrl?: string;
  year: string;
  accent: string;
  featured?: boolean;
}

export const PROFILE = {
  name: "Ina Helan",
  nickname: "Ina / Inhel",
  handle: "Inhel25",
  avatarUrl: "https://avatars.githubusercontent.com/u/283943936?v=4",
  githubUrl: "https://github.com/Inhel25",
  email: "inahelan.hello@example.com",
  tagline: "Tiny commits, soft blue vibes, big dreams.",
  status: "Open to collaborate",
  location: "Indonesia",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "inhel-readme",
    title: "GitHub Profile README",
    category: "Design",
    description:
      "Halaman profil GitHub bertema biru pastel lengkap dengan typing animation, badge lembut, dan kartu statistik interaktif.",
    tags: ["Markdown", "SVG", "GitHub"],
    repoUrl: "https://github.com/Inhel25/inhel25",
    demoUrl: "https://github.com/Inhel25",
    year: "2026",
    accent: "from-[#dff1ff] to-[#b8ddff]",
    featured: true,
  },
  {
    id: "blue-portfolio",
    title: "Ina's Blue Portfolio",
    category: "Web",
    description:
      "Website portfolio pribadi bernuansa modern cute menggunakan Next.js, Tailwind CSS v4, dan DaisyUI tema biru pastel.",
    tags: ["Next.js", "Tailwind", "DaisyUI"],
    repoUrl: "https://github.com/Inhel25/portofolio",
    demoUrl: "/",
    year: "2026",
    accent: "from-[#d4ebff] to-[#a9d4ff]",
    featured: true,
  },
  {
    id: "cloud-notes",
    title: "Cloud Notes UI",
    category: "Mini App",
    description:
      "Konsep aplikasi catatan ringan bergaya kartu awan dengan kategori warna biru tenang dan pencarian cepat.",
    tags: ["React", "TypeScript", "UI"],
    repoUrl: "https://github.com/Inhel25",
    year: "2026",
    accent: "from-[#e6f3ff] to-[#c7e4ff]",
    featured: true,
  },
  {
    id: "mood-tracker",
    title: "Daily Mood Meter",
    category: "Mini App",
    description:
      "Widget sederhana untuk mencatat mood harian, level energi, dan target kecil supaya setiap hari terasa lebih ringan.",
    tags: ["HTML", "CSS", "JavaScript"],
    repoUrl: "https://github.com/Inhel25",
    year: "2026",
    accent: "from-[#dceeff] to-[#b5dbff]",
  },
  {
    id: "pastel-kit",
    title: "Soft Blue Component Kit",
    category: "Design",
    description:
      "Kumpulan tombol squishy, pill badges, dan kartu membulat dengan shadow biru halus untuk eksperimen desain web.",
    tags: ["Figma", "CSS", "DaisyUI"],
    repoUrl: "https://github.com/Inhel25",
    year: "2026",
    accent: "from-[#e3f2ff] to-[#c2e0ff]",
  },
  {
    id: "reading-shelf",
    title: "Mini Reading List",
    category: "Web",
    description:
      "Halaman rak bacaan minimalis untuk menyimpan rekomendasi artikel, tutorial coding, dan catatan belajar.",
    tags: ["Next.js", "CSS", "Responsive"],
    repoUrl: "https://github.com/Inhel25",
    year: "2026",
    accent: "from-[#d8ecff] to-[#b0d8ff]",
  },
];

export const SKILLS = [
  { name: "HTML & CSS", level: 88 },
  { name: "Tailwind CSS", level: 82 },
  { name: "JavaScript", level: 74 },
  { name: "React & Next.js", level: 70 },
  { name: "DaisyUI", level: 84 },
  { name: "Git & GitHub", level: 80 },
];

export const MOOD_METERS = [
  { label: "Keimutan", value: 100, note: "gak bisa ditawar" },
  { label: "Semangat Ngulik", value: 85, note: "asal ada es kopi" },
  { label: "Rasa Tenang", value: 92, note: "berkat biru pastel" },
  { label: "Rapi & Teliti", value: 88, note: "biar kode adem" },
];

export const FAVORITES = [
  { category: "Warna", value: "Biru pastel, baby blue, sky blue, putih awan" },
  { category: "Cemilan", value: "Dessert manis, cokelat, & minuman dingin" },
  { category: "Hewan", value: "Kucing & kelinci gembul" },
  { category: "Momen GitHub", value: "First commit, repo rapi, push tanpa conflict" },
  { category: "Motto", value: "Tiny commits, calm heart, bright mind." },
];

export const FUN_FACTS = [
  {
    front: "Reaksi saat push berhasil",
    back: "Langsung senyum-senyum sendiri sambil ngecek kotak ijo di GitHub.",
  },
  {
    front: "Kenapa suka warna biru?",
    back: "Rasanya adem kayak langit sore & bikin tampilan web terlihat bersih.",
  },
  {
    front: "Prinsip saat ketemu bug",
    back: "Tarik napas dulu, minum yang dingin, baru cari baris yang nakal.",
  },
];

export const TIMELINE = [
  {
    period: "2026",
    title: "Merapikan GitHub & Portfolio",
    desc: "Membuat README profil @Inhel25 bertema biru pastel dan website portfolio pribadi dengan Next.js + DaisyUI.",
  },
  {
    period: "2025",
    title: "Eksplorasi Frontend & UI Cute",
    desc: "Belajar layout responsif, Tailwind CSS, tipografi lembut, dan komponen interaktif yang nyaman digunakan.",
  },
  {
    period: "Awal Mula",
    title: "Langkah Pertama di Dunia Web",
    desc: "Mulai dari HTML & CSS sederhana, jatuh cinta dengan momen saat desain di kepala berubah jadi halaman nyata.",
  },
];

export const GALLERY_ITEMS = [
  {
    id: "g1",
    title: "Sky Palette Study",
    caption: "Eksperimen gradasi biru pastel dan bayangan lembut.",
    date: "Des 2026",
    tilt: "-rotate-2",
    gradient: "from-[#e6f4ff] via-[#c7e4ff] to-[#9fceff]",
    label: "Palette",
  },
  {
    id: "g2",
    title: "Rounded Card Mood",
    caption: "Koleksi sudut membulat 24px dengan hairline border.",
    date: "Des 2026",
    tilt: "rotate-1",
    gradient: "from-[#edf6ff] via-[#d4ebff] to-[#b5dbff]",
    label: "UI Kit",
  },
  {
    id: "g3",
    title: "README Banner Blue",
    caption: "Wave header biru tenang untuk halaman profil @Inhel25.",
    date: "Des 2026",
    tilt: "rotate-2",
    gradient: "from-[#d8ecff] via-[#b8ddff] to-[#8fc6fc]",
    label: "GitHub",
  },
  {
    id: "g4",
    title: "Soft Button Lab",
    caption: "Tombol squishy dengan pantulan halus saat disentuh.",
    date: "Des 2026",
    tilt: "-rotate-1",
    gradient: "from-[#e1f1ff] via-[#cce6ff] to-[#a6d2ff]",
    label: "Motion",
  },
  {
    id: "g5",
    title: "Cloud Desk Vibes",
    caption: "Moodboard workspace bersih ditemani secangkir kopi.",
    date: "Nov 2026",
    tilt: "rotate-2",
    gradient: "from-[#eff7ff] via-[#d7ebff] to-[#b9dcff]",
    label: "Vibes",
  },
  {
    id: "g6",
    title: "Typography Pairing",
    caption: "Perpaduan Pacifico untuk aksen & Quicksand untuk isi.",
    date: "Nov 2026",
    tilt: "-rotate-2",
    gradient: "from-[#dceeff] via-[#bedeff] to-[#98cbff]",
    label: "Type",
  },
];
