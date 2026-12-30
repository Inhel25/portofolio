export type ProjectCategory = "All" | "Web" | "Design" | "Mini App";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  overview: string;
  goal: string;
  solution: string;
  highlights: string[];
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
  avatarUrl: "/web-app-manifest-512x512.png",
  ogImageUrl: "/og-image.png",
  githubUrl: "https://github.com/Inhel25",
  email: "kristina.inahelan@example.com",
  roleHeadline: "D4 Manajemen Informatika • UNESA",
  campus: "Universitas Negeri Surabaya (UNESA)",
  major: "D4 Manajemen Informatika",
  tagline: "Rapi, komunikatif, dan selalu antusias belajar hal baru.",
  status: "Open to collaborate & connect",
  location: "Surabaya, Indonesia",
  focusAreas: [
    "Frontend Web Development",
    "UI/UX Implementation",
    "Information Management & Web Systems",
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "blue-portfolio",
    title: "Personal Portfolio Website",
    category: "Web",
    role: "Design & Frontend Development",
    description:
      "Website portfolio pribadi responsif untuk Kristina Ina Helan menggunakan Next.js App Router, Tailwind CSS v4, dan DaisyUI dengan desain modern biru pastel.",
    overview:
      "Website portfolio pribadi yang dirancang untuk memperkenalkan profil, latar belakang studi D4 Manajemen Informatika UNESA, serta dokumentasi karya Kristina Ina Helan dalam tampilan modern yang tetap hangat dan imut.",
    goal:
      "Menyediakan satu pusat identitas digital yang rapi, cepat diakses di berbagai ukuran layar, dan mudah diperbarui seiring bertambahnya proyek baru.",
    solution:
      "Membangun arsitektur multi-halaman dengan Next.js App Router, sistem tema light/dark biru pastel menggunakan DaisyUI v5 + Tailwind CSS v4, serta data terpusat di lib/data.ts.",
    highlights: [
      "Tema biru pastel Light & Dark Mode yang tersimpan otomatis di browser",
      "5 halaman terstruktur: Home, About, Projects, Gallery, dan Contact",
      "Halaman detail dinamis untuk setiap proyek beserta navigasi antar proyek",
      "Desain responsif untuk desktop, tablet, dan mobile",
    ],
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
    overview:
      "Profil GitHub README yang dirancang khusus agar pengunjung langsung mengenal Kristina Ina Helan sekaligus melihat ringkasan aktivitas repository dalam nuansa biru pastel yang serasi.",
    goal:
      "Membuat halaman profil GitHub terlihat lebih rapi, ramah, dan mencerminkan karakter visual pemiliknya tanpa mengurangi kejelasan informasi.",
    solution:
      "Mengombinasikan banner gelombang pastel, tipografi script Pacifico & Quicksand melalui SVG, badge statistik, serta kartu GitHub stats yang aktif dan mudah dirawat.",
    highlights: [
      "Palet biru pastel konsisten tanpa ikon yang bentrok warna",
      "Judul script Pacifico dipadukan subtitle Quicksand yang bersih",
      "Menampilkan visitors, followers, stars, GitHub stats, dan streak",
      "Mudah diubah dan diperluas langsung lewat file README.md",
    ],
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
    overview:
      "Slot template ini disiapkan untuk proyek aplikasi web unggulan milik Kristina Ina Helan. Cukup ubah judul, deskripsi, fitur, dan link di lib/data.ts.",
    goal:
      "Jelaskan latar belakang atau masalah yang ingin diselesaikan oleh aplikasi web ini.",
    solution:
      "Tuliskan pendekatan teknis, alur penggunaan, dan alasan memilih tech stack yang dipakai.",
    highlights: [
      "Ringkasan fitur utama #1",
      "Ringkasan fitur utama #2",
      "Tautan repository GitHub dan demo aktif (jika ada)",
      "Dampak atau hal baru yang dipelajari selama pengerjaan",
    ],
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
    overview:
      "Slot template untuk menampilkan proses desain UI/UX, mulai dari ide awal, wireframe, hingga tampilan akhir.",
    goal:
      "Jelaskan kebutuhan pengguna atau alasan melakukan perancangan / redesign tampilan.",
    solution:
      "Ceritakan pemilihan warna, tipografi, hierarki visual, dan prinsip kemudahan penggunaan.",
    highlights: [
      "Wireframe atau sketsa konsep awal",
      "Sistem warna & tipografi yang konsisten",
      "Tampilan akhir yang responsif untuk mobile & desktop",
    ],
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
    overview:
      "Slot template untuk aplikasi kecil atau eksperimen pemrograman yang menunjukkan logika dan interaktivitas frontend.",
    goal:
      "Sebutkan fungsi utama mini app dan skill apa yang ingin dilatih lewat proyek ini.",
    solution:
      "Uraikan bagaimana state, interaksi pengguna, atau data dari API dikelola dengan rapi.",
    highlights: [
      "Interaksi pengguna yang cepat dan jelas",
      "Kode terstruktur ke dalam komponen kecil yang mudah dibaca",
      "Menangani kondisi kosong atau error dengan ramah",
    ],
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
  { category: "Program Studi", value: "D4 Manajemen Informatika" },
  { category: "Kampus", value: "Universitas Negeri Surabaya (UNESA)" },
  { category: "Warna Favorit", value: "Biru pastel, baby blue, sky blue" },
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
    period: "Sekarang",
    title: "D4 Manajemen Informatika — UNESA",
    desc: "Mempelajari pengembangan web, manajemen informasi, serta merapikan karya dan portofolio pribadi di GitHub @Inhel25.",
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
