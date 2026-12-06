# Spesifikasi Sistem Frontend — SIPEN UIKA

Acuan arsitektur, hak akses, dan fitur frontend **SIPEN UIKA** menggunakan **React murni (Vite + React Router DOM + Tailwind CSS)**.

---

## 1. Tech Stack & Struktur 5 Folder Inti
- **Tech Stack:** React 18+ (Vite), `react-router-dom`, Tailwind CSS, `lucide-react` (tanpa Next.js, tanpa SSO/OAuth/reset password email).
- **Penyimpanan Sementara (Frontend-Only):** Seluruh data sementara dikelola melalui `localStorage` di folder `src/services/` agar perubahan tersimpan saat halaman di-refresh, dan strukturnya siap diganti ke pemanggilan `axios` saat backend REST API selesai dibuat.
- **Pola Thin Wrapper:** Kode asli tampilan, tabel, dan form disimpan **1 kali** di `src/components/`. File di dalam `src/pages/{role}/` hanya berupa pembungkus tipis (5–10 baris) yang memanggil komponen bersama dengan props sesuai role.

```text
src/
├── config/
│   ├── roles.js             # Konstanta: admin, reviewer, dosen, mahasiswa
│   ├── constants.js         # Status: 0 (Proses), 1 (Diterima), 2 (Ditolak)
│   └── navigation.js        # Konfigurasi menu Sidebar Dropdown & daftar Tab Profil/Setting per role
├── context/
│   ├── AuthContext.jsx      # State user login, login/logout, 4 akun demo
│   └── ToastContext.jsx     # Notifikasi toast formal
├── services/                # Layer data persisten localStorage (siap diganti Axios)
│   ├── authService.js
│   ├── masterService.js     # Kelompok Bidang, Skim, Jenis Dokumen, Kategori, Daftar Dosen/Mhs, Kolab External
│   ├── penelitianService.js
│   ├── publikasiService.js
│   ├── hkiService.js
│   ├── reviewService.js
│   ├── adminService.js
│   └── profilService.js     # Data pribadi, 7 tab profil SIAKAD (termasuk Kepangkatan & Jabfung), & Setting
├── components/
│   ├── layout/              # Layout.jsx, Sidebar.jsx, RouteGuard.jsx, PageHeader.jsx
│   ├── common/              # DataTable, StatusBadge, Modal, ConfirmModal, Accordion, UploadDokumenModal, PdfPreviewModal, Combobox, AnggotaTable, ModalKolaboratorExternal
│   ├── pelaksanaan-penelitian/
│   │   ├── penelitian/      # PenelitianList, PenelitianForm, PenelitianDetailView
│   │   ├── publikasi-karya/ # PublikasiList, PublikasiForm, PublikasiDetailView
│   │   └── hki/             # HkiList, HkiForm, HkiDetailView
│   └── profil/              # ProfilView, ProfilEditView, TabKependudukan, TabAlamatKontak, TabKeluarga, TabWali, TabLainya, TabKepangkatan (CRUD), TabJabatanFungsional (CRUD)
└── pages/                   # Thin wrapper dipisah per role
    ├── auth/                # LoginPage.jsx
    ├── admin/
    │   ├── DashboardPage.jsx
    │   ├── monitoring/      # List & Detail 3 modul (Penelitian, Publikasi Karya, HKI)
    │   ├── master/          # Kelompok Bidang, Skim Kegiatan, Jenis Dokumen, Kategori Publikasi, Kategori HKI
    │   ├── sistem/          # Manajemen Pengguna, Manajemen Modul
    │   ├── profil/          # ProfilPage, EditProfilPage, EditKependudukanPage, EditAlamatKontakPage, EditKeluargaPage
    │   └── SettingPage.jsx
    ├── reviewer/
    │   ├── DashboardPage.jsx
    │   ├── verifikasi/      # List & Detail 3 modul (Penelitian, Publikasi Karya, HKI)
    │   ├── profil/          # ProfilPage, EditProfilPage, EditKependudukanPage, EditAlamatKontakPage, EditKeluargaPage
    │   └── SettingPage.jsx
    ├── dosen/
    │   ├── DashboardPage.jsx
    │   ├── penelitian/      # List, Create, Detail, Edit, DokumenEdit
    │   ├── publikasi-karya/ # List, Create, Detail, Edit, DokumenEdit
    │   ├── hki/             # List, Create, Detail, Edit, DokumenEdit
    │   ├── profil/          # ProfilPage, EditProfilPage, EditKependudukanPage, EditAlamatKontakPage, EditKeluargaPage, EditLainyaPage, kepangkatan/{Create,Detail,Edit}, jabatan-fungsional/{Create,Detail,Edit}
    │   └── SettingPage.jsx
    ├── mahasiswa/
    │   ├── DashboardPage.jsx
    │   ├── penelitian/      # List, Detail, Edit, DokumenEdit (TANPA Create)
    │   ├── publikasi-karya/ # List, Create, Detail, Edit, DokumenEdit
    │   ├── hki/             # List, Create, Detail, Edit, DokumenEdit
    │   ├── profil/          # ProfilPage, EditProfilPage, EditKependudukanPage, EditAlamatKontakPage, EditKeluargaPage, EditWaliPage, EditLainyaPage
    │   └── SettingPage.jsx
    └── ForbiddenPage.jsx    # /403