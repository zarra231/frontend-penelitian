export const TAHUN_AKADEMIK_AKTIF = "TA 2026/2027";

export const APP_IDENTITY = {
  name: "SIPEN UIKA",
  subtitle: "Sistem Pencatatan Penelitian, Publikasi Karya, dan HKI",
  institution: "Universitas Ibn Khaldun Bogor",
  logoPath: "/images/logo-uika.png",
};

export const STATUS_PENGAJUAN = {
  PROSES: 0,
  DITERIMA: 1,
  DITOLAK: 2,
};

export const STATUS_META = {
  [STATUS_PENGAJUAN.PROSES]: {
    code: 0,
    label: "Proses",
    badgeClass: "border-warning-border bg-warning-soft text-warning-dark",
    dotClass: "bg-warning",
  },
  [STATUS_PENGAJUAN.DITERIMA]: {
    code: 1,
    label: "Diterima",
    badgeClass: "border-success-border bg-success-soft text-success-dark",
    dotClass: "bg-success",
  },
  [STATUS_PENGAJUAN.DITOLAK]: {
    code: 2,
    label: "Ditolak",
    badgeClass: "border-danger-border bg-danger-soft text-danger-dark",
    dotClass: "bg-danger",
  },
};

export const STORAGE_KEYS = {
  ACCOUNTS: "sipen_v2_accounts",
  SESSION: "sipen_v2_session",
  PROFILES: "sipen_v2_profiles",
  MASTER_DATA: "sipen_v2_master_data",
  KOLAB_EXTERNAL: "sipen_v2_kolab_external",
  PENELITIAN: "sipen_v2_penelitian",
  PUBLIKASI: "sipen_v2_publikasi",
  HKI: "sipen_v2_hki",
  DYNAMIC_MODULES: "sipen_v2_dynamic_modules",
};
