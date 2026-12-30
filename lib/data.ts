export type ProjectCategory = "All" | "Web" | "Design" | "Mini App";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  role?: string;
  tags: string[];
  repoUrl: string;
  demoUrl?: string;
  year: string;
  accent: string;
  featured?: boolean;
  isPlaceholder?: boolean;
}

export const PROFILE = {
  fullName: "Kristina Ina Helan",
  name: "Ina Helan",
  nickname: "Ina",
  handle: "Inhel25",
  avatarUrl: "https://avatars.githubusercontent.com/u/283943936?v=4",
  githubUrl: "https://github.com/Inhel25",
  email: "kristina.inahelan@example.com",
  roleHeadline: "Frontend & UI Web Enthusiast",
  tagline: "Rapi, komunikatif, dan selalu antusias belajar hal baru.",
  status: "Open for Internship (Magang)",
  location: "Indonesia",
  internshipFocus: [
    "Frontend Web Development",
    "UI/UX Implementation",
    "Landing Page & Responsive Design",
  ],
  availability: "Tersedia untuk program magang (remote / hybrid / onsite)",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "blue-portfolio",
    title: "Personal Portfolio Website",
    category: "Web",
    role: "Design & Frontend Development",
    description:
      "Website portfolio pribadi responsif untuk Kristina Ina Helan menggunakan Next.js App Router, Tailwind CSS v4, dan DaisyUI dengan desain modern biru pastel.",
    tags: ["Next.js", "TypeScript", "Tailwind", "DaisyUI"],
    repoUrl: "https://github.com/Inhel25/portofolio",
    demoUrl: "/",
    year: "2026",
    accent: "from-[#d4ebff] to-[#a9d4ff]",
    featured: true,
  },
  {
    id: "inhel-readme",
    title: "GitHub Profile README",
    category: "Design",
    role: "Visual Layout & Documentation",
    description:
      "Halaman profil GitHub @Inhel25 yang terstruktur dan personal, menampilkan identitas visual biru pastel, typing header, serta kartu statistik GitHub.",
    tags: ["Markdown", "SVG", "Git & GitHub"],
    repoUrl: "https://github.com/Inhel25/inhel25",
    demoUrl: "https://github.com/Inhel25",
    year: "2026",
    accent: "from-[#dff1ff] to-[#b8ddff]",
    featured: true,
  },
  {
    id: "slot-project-1",
    title: "Project Slot #1 — Web App",
    category: "Web",
    role: "Siap Diisi Karya Asli",
    description:
      "Ruang untuk menampilkan proyek aplikasi web, tugas kuliah, atau studi kasus utama (masalah, solusi, tech stack, dan hasil).",
    tags: ["HTML", "CSS", "JavaScript"],
    repoUrl: "https://github.com/Inhel25",
    year: "2026",
    accent: "from-[#e6f3ff] to-[#c7e4ff]",
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "slot-project-2",
    title: "Project Slot #2 — UI / Design",
    category: "Design",
    role: "Siap Diisi Karya Asli",
    description:
      "Ruang untuk menampilkan eksplorasi desain antarmuka, wireframe, atau redesign halaman yang pernah dikerjakan.",
    tags: ["Figma", "Responsive UI"],
    repoUrl: "https://github.com/Inhel25",
    year: "2026",
    accent: "from-[#e3f2ff] to-[#c2e0ff]",
    isPlaceholder: true,
  },
  {
    id: "slot-project-3",
    title: "Project Slot #3 — Mini App",
    category: "Mini App",
    role: "Siap Diisi Karya Asli",
    description:
      "Ruang untuk proyek kecil interaktif seperti to-do list, catatan, kalkulator, atau eksperimen API publik.",
    tags: ["React", "TypeScript", "API"],
    repoUrl: "https://github.com/Inhel25",
    year: "2026",
    accent: "from-[#dceeff] to-[#b5dbff]",
    isPlaceholder: true,
  },
];

export const SKILLS = [
  { name: "HTML5 & CSS3", level: 88 },
  { name: "Tailwind CSS", level: 84 },
  { name: "JavaScript", level: 74 },
  { name: "React & Next.js", level: 70 },
  { name: "DaisyUI / Component Lib", level: 82 },
  { name: "Git & GitHub", level: 80 },
];

export const WORK_STRENGTHS = [
  { label: "Rapi & Detail", value: 92, note: "konsisten di UI" },
  { label: "Cepat Belajar", value: 90, note: "terbuka feedback" },
  { label: "Komunikatif", value: 88, note: "siap kerja tim" },
  { label: "Blue Vibes", value: 100, note: "tetap tenang & positif" },
];

export const FAVORITES = [
  { category: "Nama Lengkap", value: "Kristina Ina Helan" },
  { category: "Warna Favorit", value: "Biru pastel, baby blue, sky blue" },
  { category: "Minat Utama", value: "Frontend Web & UI Implementation" },
  { category: "Prinsip Kerja", value: "Rapi, tepat waktu, & terbuka revisi" },
  { category: "Motto", value: "Tiny commits, steady growth, clear result." },
];

export const FUN_FACTS = [
  {
    front: "Saat menghadapi revisi atau feedback",
    back: "Justru senang karena bisa lihat sudut pandang baru dan bikin hasilnya makin rapi.",
  },
  {
    front: "Kenapa suka warna biru pastel?",
    back: "Memberi kesan tenang, bersih, profesional, dan tetap punya sentuhan manis.",
  },
  {
    front: "Momen paling memuaskan saat ngoding",
    back: "Saat layout tampil rapi di HP & desktop lalu `git push` berhasil tanpa error.",
  },
];

export const TIMELINE = [
  {
    period: "2026 — Sekarang",
    title: "Persiapan Magang & Penguatan Portfolio",
    desc: "Membangun portfolio pribadi Kristina Ina Helan dengan Next.js + Tailwind CSS + DaisyUI, merapikan GitHub @Inhel25, dan menyiapkan daftar proyek unggulan.",
  },
  {
    period: "2025",
    title: "Eksplorasi Frontend Modern",
    desc: "Mempelajari pembuatan antarmuka responsif, reusable component, styling modern, dan alur kolaborasi dasar dengan Git & GitHub.",
  },
  {
    period: "Awal Belajar",
    title: "Dasar Pemrograman Web",
    desc: "Memulai dari HTML & CSS sederhana serta melatih ketelitian dalam menerjemahkan desain menjadi halaman web yang nyaman dipakai.",
  },
];

export const GALLERY_ITEMS = [
  {
    id: "g1",
    title: "Sky Palette System",
    caption: "Sistem warna biru pastel dengan kontras teks nyaman dibaca.",
    date: "Des 2026",
    tilt: "-rotate-2",
    gradient: "from-[#e6f4ff] via-[#c7e4ff] to-[#9fceff]",
    label: "Palette",
  },
  {
    id: "g2",
    title: "Rounded Card System",
    caption: "Komponen kartu sudut 24px dengan border halus & shadow biru.",
    date: "Des 2026",
    tilt: "rotate-1",
    gradient: "from-[#edf6ff] via-[#d4ebff] to-[#b5dbff]",
    label: "UI Kit",
  },
  {
    id: "g3",
    title: "GitHub Profile Banner",
    caption: "Header gelombang biru pastel untuk halaman profil @Inhel25.",
    date: "Des 2026",
    tilt: "rotate-2",
    gradient: "from-[#d8ecff] via-[#b8ddff] to-[#8fc6fc]",
    label: "GitHub",
  },
  {
    id: "g4",
    title: "Interactive Buttons",
    caption: "Tombol dengan transisi halus dan respons klik yang ramah.",
    date: "Des 2026",
    tilt: "-rotate-1",
    gradient: "from-[#e1f1ff] via-[#cce6ff] to-[#a6d2ff]",
    label: "Motion",
  },
  {
    id: "g5",
    title: "Clean Layout Study",
    caption: "Eksplorasi tata letak bento grid yang rapi dan mudah dipindai.",
    date: "Nov 2026",
    tilt: "rotate-2",
    gradient: "from-[#eff7ff] via-[#d7ebff] to-[#b9dcff]",
    label: "Layout",
  },
  {
    id: "g6",
    title: "Typography Pairing",
    caption: "Perpaduan Pacifico sebagai aksen nama & Quicksand untuk isi.",
    date: "Nov 2026",
    tilt: "-rotate-2",
    gradient: "from-[#dceeff] via-[#bedeff] to-[#98cbff]",
    label: "Type",
  },
];
