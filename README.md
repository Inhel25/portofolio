<div align="center">

<!-- Header Wave -->
<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:e0f4ff,35:b8e1ff,70:9fd0ff,100:c7e2ff&height=130&section=header&animation=fadeIn" alt="Ina Helan Portfolio Header"/>

<a href="https://github.com/Inhel25/portofolio">
  <img src="https://readme-typing-svg.demolab.com?font=Pacifico&weight=400&size=42&duration=2000&pause=10000&color=4A90D9&center=true&vCenter=true&repeat=false&width=560&height=70&lines=%E2%99%A1+Kristina+Ina+Helan+%E2%99%A1" alt="Kristina Ina Helan"/>
</a>

<p>
  Website portfolio pribadi bernuansa <b>modern & cute biru pastel</b> — dibangun dengan Next.js, Tailwind CSS v4, dan DaisyUI v5.
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16-4f94e2?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-74b9ff?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4"/>
  <img src="https://img.shields.io/badge/DaisyUI-v5-8ec5fc?style=for-the-badge&logo=daisyui&logoColor=white" alt="DaisyUI v5"/>
  <img src="https://img.shields.io/badge/TypeScript-5-5aa6f2?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
</p>

</div>

---

## Fitur Utama

- **Desain Modern & Imut (Biru Pastel):** sudut membulat lembut, efek kaca (*glassmorphism*), tipografi **`Pacifico`** (aksen) & **`Quicksand`** (isi).
- **Light & Dark Mode:** tema terang `inablue` dan tema gelap `inadark` (*twilight pastel blue*) yang otomatis tersimpan di `localStorage` dan mengikuti preferensi sistem.
- **5 Halaman Utama + Detail Project Dinamis:**
  - `/` — Beranda (Hero, snapshot bento grid, karya pilihan)
  - `/about` — Profil **Kristina Ina Helan** (D4 Manajemen Informatika, UNESA), skills, nilai kerja, fun facts interaktif, timeline
  - `/projects` — Daftar proyek dengan filter kategori (*All*, *Web*, *Design*, *Mini App*) & statistik GitHub `@Inhel25`
  - `/projects/[id]` — Halaman detail dinamis untuk setiap proyek (overview, tujuan, solusi, highlights, navigasi sebelumnya/selanjutnya)
  - `/gallery` — Scrapbook / moodboard ala polaroid
  - `/contact` — Kartu pos kontak, tombol salin email, dan tautan GitHub
- **SEO Lengkap & Dinamis:**
  - `metadataBase`, `title.template`, `description`, `keywords`, `canonical`, `OpenGraph`, `Twitter Card`
  - `generateMetadata` & JSON-LD (`Person` dan `SoftwareSourceCode`) di tiap halaman detail project
  - `/robots.txt` dan `/sitemap.xml` otomatis (hanya memasukkan project non-placeholder)
- **Favicon & Web App Manifest:** sudah terpasang di `app/` dan `public/`.

---

## Menjalankan di Lokal

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Siapkan environment variable:**
   Buat file `.env.local` (contoh ada di `.env.example`):
   ```env
   NEXT_PUBLIC_SITE_URL=https://domain-kamu.vercel.app
   ```

3. **Jalankan server development:**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000` di browser.

4. **Build produksi:**
   ```bash
   npm run build
   npm run start
   ```

---

## Mengubah Data & Daftar Project

Semua konten profil, daftar project, skills, favorit, fun facts, timeline, dan galeri terpusat di:

```text
lib/data.ts
```

- Untuk menambah / mengedit project, ubah array `PROJECTS`.
- Hapus `isPlaceholder: true` pada project yang sudah diisi karya asli agar otomatis terindex di Google dan muncul di `/sitemap.xml`.

---

## Struktur Folder Singkat

```text
portofolio/
├── app/
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── gallery/page.tsx
│   ├── projects/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── ContactClient.tsx
│   ├── Footer.tsx
│   ├── FunFactCard.tsx
│   ├── Icons.tsx
│   ├── Navbar.tsx
│   ├── ProjectCard.tsx
│   ├── ProjectsClient.tsx
│   └── ThemeToggle.tsx
├── lib/
│   ├── data.ts
│   └── site.ts
└── public/
```

---

## Deploy ke Vercel

1. Import repository `https://github.com/Inhel25/portofolio` ke Vercel.
2. Tambahkan Environment Variable:
   - `NEXT_PUBLIC_SITE_URL` = URL domain produksi (tanpa `/` di akhir).
3. Klik **Deploy**.

<div align="center">

<!-- Footer Wave -->
<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:c7e2ff,35:9fd0ff,70:b8e1ff,100:e0f4ff&height=100&section=footer" alt="Footer"/>

<sub>dibuat dengan penuh cinta & awan biru ☁️ oleh <b>Kristina Ina Helan</b> (@Inhel25)</sub>

</div>
