# Panduan Desain UI — SIPEN UIKA (Modern Academic SaaS)

File ini merupakan acuan tunggal (single source of truth) untuk seluruh tampilan visual, warna, tipografi, tata letak, dan gaya komponen frontend **SIPEN UIKA**. Perubahan di file ini tidak mengubah aturan bisnis maupun struktur 5 folder di `SPEC_SISTEM.md`.

---

## 1. Identitas & Aset Gambar (`public/images/`)
- **Nama Sistem:** SIPEN UIKA
- **Subjudul:** Sistem Pencatatan Penelitian, Publikasi Karya, dan HKI — Universitas Ibn Khaldun Bogor
- **Daftar Aset Resmi Wajib:**
  - `/images/logo-uika.png` — Logo resmi UIKA Bogor (dilarang membuat SVG logo manual).
  - `/images/uika-bg.jpg` — Latar belakang penuh halaman Login dengan overlay gradasi biru transparan.
  - `/images/model.jpg` — Panel visual sisi kiri pada kartu split-screen Login dengan overlay gradasi biru transparan.
  - `/images/gedung.jpg` — Latar Hero Banner Dashboard dengan overlay gradasi biru transparan.

---

## 2. Proporsi & Token Warna (65–70% Biru + Hint Gold Elegan)

### A. Dominasi Biru (~65–70%)
- **Deep Navy (Sidebar & Overlay Gelap):** `#0F2A56` ke `#0A1D3D`
- **Royal Blue (Tombol Utama, Fokus Input, Link Aktif, Hero Overlay):** `#1D4ED8` (hover `#1E40AF`)
- **Ocean / Sky Blue (Gradien & Aksen Interaktif):** `#2563EB` & `#3B82F6`
- **Ice Blue Canvas (Latar Halaman):** `#F0F5FC`
- **Soft Blue Tint (Header Tabel & Permukaan Sekunder):** `#EBF2FC`
- **Border Halus:** `#D6E3F3` (hover baris tabel `#F6F9FE`)

### B. Putih & Netral (~15%)
- **Surface Kartu, Modal, & Topbar:** `#FFFFFF`
- **Teks Utama:** `#0F172A`
- **Teks Sekunder:** `#475569`
- **Teks Muted / Placeholder:** `#64748B`

### C. Warna Semantik Status & Aksi
- **Hijau (~10% — Diterima / Approve / Sukses):**
  - Solid: `#15803D` (hover `#166534`)
  - Soft Badge: bg `#DCFCE7`, text `#166534`, border `#BBF7D0`
- **Oranye (~7% — Proses / Pending / Batal / Peringatan):**
  - Solid: `#EA580C` (hover `#C2410C`)
  - Soft Badge: bg `#FFEDD5`, text `#C2410C`, border `#FED7AA`
- **Merah (~3% — Ditolak / Reject / Hapus / Error):**
  - Solid: `#DC2626` (hover `#B91C1C`)
  - Soft Badge: bg `#FEE2E2`, text `#B91C1C`, border `#FECACA`

### D. Hint Gold Elegan (Terukur — Tidak Berlebihan)
- **Academic Gold:** `#D4A24C` (soft `#F5E6C4`)
- **Aturan Pemakaian Ketat:** HANYA digunakan sebagai aksen mikro pada maksimal 4 titik:
  1. Garis indikator aktif vertikal `3px` pada item menu aktif di Sidebar.
  2. Ring tipis pada bingkai logo UIKA.
  3. Garis pemisah tipis (*hairline*) dan teks *eyebrow* kecil pada panel kiri kartu Login.
  4. Aksen garis/titik halus di Hero Dashboard.
- **Dilarang** menjadikan gold sebagai warna blok latar besar atau tombol utama.

---

## 3. Tipografi (Google Fonts di `index.html`)
- **Font Utama (Heading, UI, Form, Tabel):** `Plus Jakarta Sans` (400, 500, 600, 700, 800) — bersih, tajam, modern SaaS.
- **Font Data Teknis:** `JetBrains Mono` (400, 500, 600) — khusus untuk angka KPI, NIDN, NIM/NPM, NIP, DOI, ISSN, E-ISSN, Nomor SK, tahun, dan nominal dana.

---

## 4. Aturan Tata Letak & Komponen Spesifik

### A. Halaman Login (`/login`)
- **Latar Penuh:** Foto `/images/uika-bg.jpg` (`object-cover`) dilapisi overlay gradasi biru navy transparan (`bg-gradient-to-br from-[#0A1D3D]/85 via-[#0F2A56]/78 to-[#1D4ED8]/70`).
- **Struktur Floating Split-Screen Card:** Satu kartu besar melayang di tengah layar (`max-w-5xl`, `rounded-3xl`, `shadow-2xl`, `overflow-hidden`, border `border-white/25`) terbagi menjadi 2 sisi:
  - **Sisi Kiri (Visual & Informasi Ringkas):** Menggunakan foto `/images/model.jpg` (`object-cover object-top`) dilapisi overlay gradasi biru transparan agar wajah tetap terlihat jelas di bagian atas/tengah namun teks di bagian bawah tetap kontras. Menampilkan logo `/images/logo-uika.png` ber-ring gold tipis, *eyebrow* + *hairline* gold `#D4A24C`, judul `SIPEN UIKA`, deskripsi singkat sistem, dan 3 penanda ringkas (`Penelitian`, `Publikasi Karya`, `HKI`).
  - **Sisi Kanan (Form Login — Glassmorphism Halus):** Khusus panel form login menggunakan efek *glassmorphism* bersih (`bg-white/85 backdrop-blur-md border-l border-white/60`) dengan form Email & Password, tombol Masuk biru `#1D4ED8`, teks info lupa kata sandi (*"Hubungi Sekretariat LPPM UIKA"*), dan 4 tombol cepat Akun Demo.

### B. Sidebar & Topbar (`Layout.jsx` & `Sidebar.jsx`)
- **Sidebar Kiri:** Gradasi biru navy (`from-[#0F2A56] to-[#0A1D3D]`), header logo `/images/logo-uika.png` + `SIPEN UIKA`, mendukung collapse (mode ikon) dan dropdown halus untuk **Pelaksanaan Penelitian** (`Penelitian`, `Publikasi Karya`, `HKI`) serta menu Admin. Menu aktif ditandai latar `bg-white/10` + garis kiri emas `3px` (`#D4A24C`). Tombol **Logout** berada di paling bawah.
  - **WAJIB DIHAPUS:** JANGAN menampilkan kartu/blok informasi akun pengguna di dalam sidebar.
- **Topbar Atas:** Permukaan putih bersih (`#FFFFFF`), border bawah `#D6E3F3`, berisi tombol toggle sidebar + Breadcrumb di sisi kiri, serta profil singkat user aktif (foto/inisial, nama lengkap, role) di sisi kanan atas.
  - **WAJIB DIHAPUS:** JANGAN menampilkan ikon lonceng notifikasi dan JANGAN menampilkan label Tahun Ajaran (`TA 2026/2027`).

### C. Dashboard (`DashboardView.jsx`)
- **Hero Banner:** Kartu melengkung (`rounded-2xl`) berlatar foto `/images/gedung.jpg` (`object-cover`) dilapisi overlay gradasi biru transparan (`from-[#0F2A56]/92 via-[#1D4ED8]/75 to-[#1E40AF]/65`) dengan aksen gold tipis, sapaan personal, dan ringkasan peran.
  - **WAJIB DIHAPUS:** JANGAN menampilkan tombol CTA *"Ajukan Luaran Baru"* di dalam Hero Dashboard.
- **Kartu Statistik KPI:** Grid kartu putih (`rounded-2xl`, `border-[#D6E3F3]`, shadow lembut) dengan ikon berlatar tint warna dan angka `JetBrains Mono`.
- **Aturan Grafik:** Grafik/visualisasi statistik (tren pengajuan & proporsi status/kategori) **HANYA ditampilkan pada Dashboard Admin LPPM**. Dashboard **Dosen**, **Mahasiswa**, dan **Reviewer** tidak menampilkan grafik (cukup Hero, Kartu KPI, dan ringkasan tabel/aktivitas terbaru).

### D. Halaman Pelaksanaan Penelitian, Verifikasi Reviewer, & Monitoring Admin
- **Navigasi Kategori:** **WAJIB DIHAPUS** seluruh sub-tab kategori (`Penelitian`, `Publikasi Karya`, `HKI`) di bagian atas halaman. Perpindahan antar kategori dilakukan sepenuhnya melalui dropdown di Sidebar.
- **Filter Status:** **WAJIB DIHAPUS** tab status horizontal (`Semua`, `Proses`, `Approve`, `Reject`). Ganti seluruh filter status menjadi **dropdown `<select>`** yang sejajar rapi di toolbar atas `DataTable` bersama input Pencarian dan filter Kepemilikan (`Semua`, `Pengajuan Saya`, `Sebagai Anggota`).

### E. Form, DetailView, Profil 7 Tab SIAKAD, & Setting
- Pertahankan bentuk sudut modern (`rounded-xl` / `rounded-2xl`), header tabel `#EBF2FC`, input dengan border `#CBD5E1` dan ring fokus `#1D4ED8`, serta `Accordion` dokumen tetap terbuka secara default (`show={true}`).
- Tab internal HANYA dipertahankan pada halaman **Profil (7 Tab SIAKAD)** dan **Setting (2 Tab)** sesuai `@docs/SPEC_SISTEM.md`, dengan gaya tab modern biru `#1D4ED8` dan indikator aktif bersih.

---

## 5. Standar Ikon (Anti-AI-Slop)
- Gunakan **`lucide-react`** (`strokeWidth={1.75}`) secara konsisten di seluruh aplikasi.
- **DILARANG KERAS** menggunakan emoji, emoticon, atau ikon `Sparkles`/`Wand2`.
- Efek *glassmorphism* HANYA diperbolehkan secara halus pada panel kanan form kartu Login—jangan diterapkan pada tabel, kartu dashboard, atau form internal lainnya.