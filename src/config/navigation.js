import { ROLES } from "./roles";
import { listModules } from "../services/adminService";

/**
 * Konfigurasi menu Sidebar Dropdown per role.
 * Catatan: Tidak ada menu Kolaborasi terpisah (sesuai SPEC_SISTEM.md v2).
 */
export function getNavigationByRole(role) {
  const base = `/${role}`;

  const coreRouteMap = {
    penelitian: {
      path: `${base}/pelaksanaan-penelitian/penelitian`,
      icon: "FlaskConical",
    },
    "publikasi-karya": {
      path: `${base}/pelaksanaan-penelitian/publikasi-karya`,
      icon: "BookOpen",
    },
    hki: {
      path: `${base}/pelaksanaan-penelitian/hki`,
      icon: "Award",
    },
  };

  const activeModules = listModules().filter(
    (mod) => mod.aktif !== false && Array.isArray(mod.roles) && mod.roles.includes(role)
  );

  const pelaksanaanChildren = activeModules.map((mod) => {
    const core = coreRouteMap[mod.slug];
    return {
      id: mod.slug,
      label: mod.nama,
      path: core ? core.path : `${base}/pelaksanaan-penelitian/${mod.slug}`,
      icon: core ? core.icon : "Layers",
    };
  });

  const items = [
    {
      id: "dashboard",
      label: "Dashboard",
      path: `${base}/dashboard`,
      icon: "LayoutDashboard",
    },
    ...(pelaksanaanChildren.length > 0
      ? [
          {
            id: "pelaksanaan-penelitian",
            label: "Pelaksanaan Penelitian",
            icon: "BookOpenCheck",
            basePath: `${base}/pelaksanaan-penelitian`,
            children: pelaksanaanChildren,
          },
        ]
      : []),
  ];

  if (role === ROLES.ADMIN) {
    items.push(
      {
        id: "master-penelitian",
        label: "Master Penelitian",
        icon: "Database",
        basePath: "/admin/master-penelitian",
        children: [
          {
            id: "kelompok-bidang",
            label: "Kelompok Bidang",
            path: "/admin/master-penelitian/kelompok-bidang",
            icon: "Tags",
          },
          {
            id: "skim-kegiatan",
            label: "Skim Kegiatan",
            path: "/admin/master-penelitian/skim-kegiatan",
            icon: "Layers",
          },
          {
            id: "jenis-dokumen",
            label: "Jenis Dokumen",
            path: "/admin/master-penelitian/jenis-dokumen",
            icon: "FileText",
          },
          {
            id: "kategori-publikasi",
            label: "Jenis Publikasi",
            path: "/admin/master-penelitian/kategori-publikasi",
            icon: "BookmarkCheck",
          },
          {
            id: "kategori-hki",
            label: "Kategori Capaian",
            path: "/admin/master-penelitian/kategori-hki",
            icon: "ShieldCheck",
          },
        ],
      },
      {
        id: "manajemen-sistem",
        label: "Manajemen Sistem",
        icon: "SlidersHorizontal",
        basePath: "/admin/manajemen-sistem",
        children: [
          {
            id: "manajemen-pengguna",
            label: "Manajemen Pengguna",
            path: "/admin/manajemen-sistem/manajemen-pengguna",
            icon: "Users",
          },
          {
            id: "manajemen-modul",
            label: "Manajemen Modul",
            path: "/admin/manajemen-sistem/manajemen-modul",
            icon: "Boxes",
          },
        ],
      }
    );
  }

  items.push(
    {
      id: "profil",
      label: "Profil",
      path: `${base}/profil`,
      icon: "UserCircle",
    },
    {
      id: "setting",
      label: "Setting",
      path: `${base}/setting`,
      icon: "Settings",
    }
  );

  return items;
}

/**
 * Daftar tab Profil SIAKAD per role menggunakan hash URL.
 */
export function getProfilTabsByRole(role) {
  const tabs = [
    { id: "kependudukan", hash: "#kependudukan", label: "Kependudukan" },
    { id: "alamat-dan-kontak", hash: "#alamat-dan-kontak", label: "Alamat & Kontak" },
    { id: "keluarga", hash: "#keluarga", label: "Keluarga" },
  ];

  if (role === ROLES.MAHASISWA) {
    tabs.push({ id: "wali", hash: "#wali", label: "Wali" });
  }

  if (role === ROLES.DOSEN || role === ROLES.MAHASISWA) {
    tabs.push({ id: "lainya", hash: "#lainya", label: "Lainnya" });
  }

  if (role === ROLES.DOSEN) {
    tabs.push(
      { id: "kepangkatan", hash: "#kepangkatan", label: "Kepangkatan" },
      { id: "jabatan-fungsional", hash: "#jabatan-fungsional", label: "Jabatan Fungsional" }
    );
  }

  return tabs;
}

export const SETTING_TABS = [
  { id: "change-password", hash: "#change-password", label: "Ubah Kata Sandi" },
  { id: "akun", hash: "#akun", label: "Informasi Akun" },
];

export const BREADCRUMB_LABELS = {
  admin: "Admin LPPM",
  reviewer: "Reviewer",
  dosen: "Dosen",
  mahasiswa: "Mahasiswa",
  dashboard: "Dashboard",
  "pelaksanaan-penelitian": "Pelaksanaan Penelitian",
  penelitian: "Penelitian",
  "publikasi-karya": "Publikasi Karya",
  hki: "HKI",
  "master-penelitian": "Master Penelitian",
  "kelompok-bidang": "Kelompok Bidang",
  "skim-kegiatan": "Skim Kegiatan",
  "jenis-dokumen": "Jenis Dokumen",
  "kategori-publikasi": "Kategori Publikasi",
  "kategori-hki": "Kategori HKI",
  "manajemen-sistem": "Manajemen Sistem",
  "manajemen-pengguna": "Manajemen Pengguna",
  "manajemen-modul": "Manajemen Modul",
  profil: "Profil",
  edit: "Edit",
  kependudukan: "Kependudukan",
  "alamat-dan-kontak": "Alamat & Kontak",
  keluarga: "Keluarga",
  wali: "Wali",
  lainya: "Lainnya",
  kepangkatan: "Kepangkatan",
  "jabatan-fungsional": "Jabatan Fungsional",
  create: "Tambah",
  detail: "Detail",
  setting: "Setting",
};
