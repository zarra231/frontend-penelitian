import { STATUS_META, STORAGE_KEYS } from "../config/constants";
import { ROLES } from "../config/roles";
import { getAllPenelitian } from "./penelitianService";
import { getAllPublikasi } from "./publikasiService";
import { getAllHki } from "./hkiService";
import { getStoredAccounts } from "./authService";
import { syncProfileInstitutionalEmail } from "./profilService";
import {
  getMasterData,
  getReferensiDosen,
  getReferensiMahasiswa,
  updateMasterList,
} from "./masterService";

export const MODULES_UPDATED_EVENT = "sipen:modules-updated";

const DEFAULT_MODULES = [
  {
    id: "mod-penelitian",
    nama: "Penelitian",
    slug: "penelitian",
    deskripsi: "Modul pengajuan, pelaksanaan, dan verifikasi kegiatan penelitian.",
    aktif: true,
    is_core: true,
    roles: [ROLES.ADMIN, ROLES.REVIEWER, ROLES.DOSEN, ROLES.MAHASISWA],
  },
  {
    id: "mod-publikasi-karya",
    nama: "Publikasi Karya",
    slug: "publikasi-karya",
    deskripsi: "Modul pencatatan artikel jurnal, prosiding, dan buku referensi.",
    aktif: true,
    is_core: true,
    roles: [ROLES.ADMIN, ROLES.REVIEWER, ROLES.DOSEN, ROLES.MAHASISWA],
  },
  {
    id: "mod-hki",
    nama: "HKI",
    slug: "hki",
    deskripsi: "Modul pendaftaran Hak Cipta, Paten, Merek, dan Desain Industri.",
    aktif: true,
    is_core: true,
    roles: [ROLES.ADMIN, ROLES.REVIEWER, ROLES.DOSEN, ROLES.MAHASISWA],
  },
];

// --- Monitoring & Ekspor CSV ---
export function getMonitoringByModul(modul) {
  if (modul === "penelitian") return getAllPenelitian();
  if (modul === "publikasi-karya") return getAllPublikasi();
  if (modul === "hki") return getAllHki();
  return [];
}

export function getAllMonitoringRecords() {
  const penelitian = getAllPenelitian().map((item) => ({
    ...item,
    modul: "penelitian",
    modul_label: "Penelitian",
    judul_tampil: item.judul_kegiatan,
  }));
  const publikasi = getAllPublikasi().map((item) => ({
    ...item,
    modul: "publikasi-karya",
    modul_label: "Publikasi Karya",
    judul_tampil: item.judul_artikel,
  }));
  const hki = getAllHki().map((item) => ({
    ...item,
    modul: "hki",
    modul_label: "HKI",
    judul_tampil: item.judul_hki,
  }));

  return [...penelitian, ...publikasi, ...hki].sort((a, b) =>
    String(b.updated_at || "").localeCompare(String(a.updated_at || ""))
  );
}

function csvEscape(val) {
  const text = String(val ?? "").replace(/"/g, '""');
  return `"${text}"`;
}

export function exportMonitoringCsv(modul, rows = []) {
  let headers = [];
  let mapped = [];

  if (modul === "penelitian") {
    headers = [
      "ID",
      "Judul Kegiatan",
      "Pengirim",
      "Kelompok Bidang",
      "Jenis Skim",
      "Tahun",
      "Total Dana",
      "Nomor SK",
      "Status",
    ];
    mapped = rows.map((r) => [
      r.id,
      r.judul_kegiatan,
      r.pengirim_nama,
      r.kelompok_bidang,
      r.jenis_skim,
      r.tahun_pelaksanaan,
      Number(r.dana_dikti || 0) +
        Number(r.dana_pt || 0) +
        Number(r.dana_institusi_lain || 0),
      r.nomor_sk_penugasan,
      STATUS_META[Number(r.status)]?.label || "Proses",
    ]);
  } else if (modul === "publikasi-karya") {
    headers = [
      "ID",
      "Judul Artikel",
      "Pengirim",
      "Kategori Publikasi",
      "Jenis Publikasi",
      "Media / Penerbit",
      "DOI / ISBN",
      "Tanggal Terbit",
      "Status",
    ];
    mapped = rows.map((r) => [
      r.id,
      r.judul_artikel,
      r.pengirim_nama,
      r.kategori_publikasi,
      r.jenis_publikasi,
      r.nama_jurnal || r.penerbit,
      r.doi || r.isbn || "-",
      r.tanggal_terbit,
      STATUS_META[Number(r.status)]?.label || "Proses",
    ]);
  } else {
    headers = [
      "ID",
      "Judul HKI",
      "Pengirim",
      "Kategori HKI",
      "Jenis HKI",
      "Tanggal Terbit",
      "Nomor Permohonan",
      "Status",
    ];
    mapped = rows.map((r) => [
      r.id,
      r.judul_hki,
      r.pengirim_nama,
      r.kategori_hki,
      r.jenis_hki,
      r.tanggal_terbit,
      r.nomor_permohonan,
      STATUS_META[Number(r.status)]?.label || "Proses",
    ]);
  }

  const lines = [headers, ...mapped].map((line) => line.map(csvEscape).join(","));
  const csvContent = "\uFEFF" + lines.join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `rekap-${modul}-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// --- Master Data CRUD (Terhubung ke masterService.js) ---
export function getMasterSection(sectionKey) {
  const store = getMasterData();
  return Array.isArray(store[sectionKey]) ? store[sectionKey] : [];
}

export function createMasterItem(sectionKey, payload) {
  const list = getMasterSection(sectionKey);

  if (sectionKey === "kategoriPublikasi") {
    const namaKategori = String(payload?.nama_kategori || "JURNAL")
      .trim()
      .toUpperCase();
    const tingkatan = String(payload?.tingkatan || payload?.nama || "").trim();
    const point = Number(payload?.point ?? 0);
    if (!tingkatan) {
      throw new Error("Nama jenis/tingkatan publikasi wajib diisi.");
    }

    const newItem = {
      id: `kp-${Date.now()}`,
      nama_kategori: namaKategori,
      tingkatan,
      point: Number.isNaN(point) || point < 0 ? 0 : point,
      nama: `${namaKategori} — ${tingkatan}`,
      aktif: payload?.aktif !== false,
    };

    const nextList = [newItem, ...list];
    updateMasterList(sectionKey, nextList);
    return newItem;
  }

  const nama = String(payload?.nama || "").trim();
  if (!nama) {
    throw new Error("Nama item master wajib diisi.");
  }

  const newItem = {
    id: `${sectionKey.slice(0, 2).toLowerCase()}-${Date.now()}`,
    kode: String(payload?.kode || "").trim().toUpperCase(),
    nama,
    aktif: payload?.aktif !== false,
  };

  const nextList = [newItem, ...list];
  updateMasterList(sectionKey, nextList);

  if (sectionKey === "kategoriHki") {
    const jenisList = getMasterSection("jenisHki");
    updateMasterList("jenisHki", [
      { id: `jh-${Date.now()}`, nama, kategori: nama, aktif: newItem.aktif },
      ...jenisList,
    ]);
  }

  return newItem;
}

export function updateMasterItem(sectionKey, id, payload) {
  const list = getMasterSection(sectionKey);
  const target = list.find((item) => item.id === id);
  if (!target) {
    throw new Error("Data master tidak ditemukan.");
  }

  if (sectionKey === "kategoriPublikasi") {
    const namaKategori = String(
      payload?.nama_kategori || target.nama_kategori || "JURNAL"
    )
      .trim()
      .toUpperCase();
    const tingkatan = String(
      payload?.tingkatan || payload?.nama || target.tingkatan || ""
    ).trim();
    const point = Number(
      payload?.point !== undefined ? payload.point : target.point ?? 0
    );

    if (!tingkatan) {
      throw new Error("Nama jenis/tingkatan publikasi wajib diisi.");
    }

    const nextList = list.map((item) =>
      item.id === id
        ? {
            ...item,
            nama_kategori: namaKategori,
            tingkatan,
            point: Number.isNaN(point) || point < 0 ? 0 : point,
            nama: `${namaKategori} — ${tingkatan}`,
            aktif:
              payload?.aktif !== undefined ? Boolean(payload.aktif) : item.aktif,
          }
        : item
    );

    updateMasterList(sectionKey, nextList);
    return nextList.find((item) => item.id === id);
  }

  const nama = String(payload?.nama || "").trim();
  if (!nama) {
    throw new Error("Nama item master wajib diisi.");
  }

  const nextList = list.map((item) =>
    item.id === id
      ? {
          ...item,
          kode:
            payload?.kode !== undefined
              ? String(payload.kode).trim().toUpperCase()
              : item.kode,
          nama,
          aktif: payload?.aktif !== undefined ? Boolean(payload.aktif) : item.aktif,
        }
      : item
  );

  updateMasterList(sectionKey, nextList);

  if (sectionKey === "kategoriHki") {
    const jenisList = getMasterSection("jenisHki");
    const updatedJenis = jenisList.map((j) =>
      j.kategori === target.nama || j.nama === target.nama
        ? { ...j, nama, kategori: nama, aktif: payload?.aktif ?? j.aktif }
        : j
    );
    updateMasterList("jenisHki", updatedJenis);
  }

  return nextList.find((item) => item.id === id);
}

export function deleteMasterItem(sectionKey, id) {
  const list = getMasterSection(sectionKey);
  const target = list.find((item) => item.id === id);
  const nextList = list.filter((item) => item.id !== id);
  updateMasterList(sectionKey, nextList);

  if (sectionKey === "kategoriHki" && target) {
    const jenisList = getMasterSection("jenisHki");
    updateMasterList(
      "jenisHki",
      jenisList.filter((j) => j.kategori !== target.nama && j.nama !== target.nama)
    );
  }

  return true;
}

// --- Manajemen Pengguna (Tersinkron ke ACCOUNTS & Referensi Anggota) ---
function readAccountsRaw() {
  return getStoredAccounts();
}

function saveAccountsRaw(accounts) {
  localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
}

function syncUserToMasterReferensi(account) {
  if (!account?.user_id) return;
  if (account.role === ROLES.DOSEN || account.role === ROLES.REVIEWER) {
    const list = getReferensiDosen();
    const entry = {
      user_id: account.user_id,
      nama_lengkap: account.nama,
      nidn: account.identifier,
      prodi: account.unit,
      afiliasi: "Universitas Ibn Khaldun Bogor",
    };
    const exists = list.some((item) => item.user_id === account.user_id);
    const next = exists
      ? list.map((item) => (item.user_id === account.user_id ? entry : item))
      : [entry, ...list];
    updateMasterList("referensiDosen", next);
  } else if (account.role === ROLES.MAHASISWA) {
    const list = getReferensiMahasiswa();
    const entry = {
      user_id: account.user_id,
      nama_lengkap: account.nama,
      npm: account.identifier,
      prodi: account.unit,
      afiliasi: "Universitas Ibn Khaldun Bogor",
    };
    const exists = list.some((item) => item.user_id === account.user_id);
    const next = exists
      ? list.map((item) => (item.user_id === account.user_id ? entry : item))
      : [entry, ...list];
    updateMasterList("referensiMahasiswa", next);
  }
}

export function listUsers() {
  return readAccountsRaw().map((acc) => ({
    user_id: acc.user_id,
    nama_lengkap: acc.nama,
    email: acc.email,
    role: acc.role,
    nidn_nim: acc.identifier,
    identifierLabel: acc.identifierLabel,
    prodi_unit: acc.unit,
    is_active: acc.status_aktif !== false,
  }));
}

function getIdentifierLabelByRole(role) {
  if (role === ROLES.MAHASISWA) return "NPM";
  if (role === ROLES.ADMIN) return "NIP";
  return "NIDN";
}

export function createUser(payload) {
  const accounts = readAccountsRaw();
  const nama = String(payload?.nama_lengkap || "").trim();
  const email = String(payload?.email || "").trim().toLowerCase();
  const nidnNim = String(payload?.nidn_nim || "").trim();
  const role = payload?.role || ROLES.DOSEN;
  const prodiUnit = String(payload?.prodi_unit || "").trim();

  if (!nama || !email || !nidnNim || !prodiUnit) {
    throw new Error("Nama lengkap, email, NIDN/NPM/NIP, dan prodi/unit wajib diisi.");
  }

  if (accounts.some((acc) => acc.email.toLowerCase() === email)) {
    throw new Error("Alamat email sudah terdaftar pada pengguna lain.");
  }

  const newAccount = {
    user_id: `usr-${role}-${Date.now()}`,
    role,
    nama,
    email,
    password: String(payload?.password || "uika2026"),
    identifierLabel: getIdentifierLabelByRole(role),
    identifier: nidnNim,
    unit: prodiUnit,
    fakultas: "Universitas Ibn Khaldun Bogor",
    status_aktif: payload?.is_active !== false,
  };

  saveAccountsRaw([newAccount, ...accounts]);
  syncUserToMasterReferensi(newAccount);
  syncProfileInstitutionalEmail(newAccount, newAccount.email);

  return {
    user_id: newAccount.user_id,
    nama_lengkap: newAccount.nama,
    email: newAccount.email,
    role: newAccount.role,
    nidn_nim: newAccount.identifier,
    prodi_unit: newAccount.unit,
    is_active: newAccount.status_aktif,
  };
}

export function updateUser(userId, payload) {
  const accounts = readAccountsRaw();
  const existing = accounts.find((acc) => acc.user_id === userId);
  if (!existing) {
    throw new Error("Pengguna tidak ditemukan.");
  }

  const nama = String(payload?.nama_lengkap || "").trim();
  const email = String(payload?.email || "").trim().toLowerCase();
  const nidnNim = String(payload?.nidn_nim || "").trim();
  const role = payload?.role || existing.role;
  const prodiUnit = String(payload?.prodi_unit || "").trim();

  if (!nama || !email || !nidnNim || !prodiUnit) {
    throw new Error("Nama lengkap, email, NIDN/NPM/NIP, dan prodi/unit wajib diisi.");
  }

  if (
    accounts.some(
      (acc) => acc.email.toLowerCase() === email && acc.user_id !== userId
    )
  ) {
    throw new Error("Alamat email sudah digunakan oleh pengguna lain.");
  }

  const updatedAccount = {
    ...existing,
    role,
    nama,
    email,
    identifierLabel: getIdentifierLabelByRole(role),
    identifier: nidnNim,
    unit: prodiUnit,
    status_aktif:
      payload?.is_active !== undefined
        ? Boolean(payload.is_active)
        : existing.status_aktif,
  };

  saveAccountsRaw(
    accounts.map((acc) => (acc.user_id === userId ? updatedAccount : acc))
  );
  syncUserToMasterReferensi(updatedAccount);
  syncProfileInstitutionalEmail(updatedAccount, updatedAccount.email);

  try {
    const sessionRaw = localStorage.getItem(STORAGE_KEYS.SESSION);
    if (sessionRaw) {
      const session = JSON.parse(sessionRaw);
      if (session?.user_id === userId) {
        const { password: _removed, ...safeUpdated } = updatedAccount;
        localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(safeUpdated));
      }
    }
  } catch {
    // Abaikan jika session localStorage tidak valid
  }

  return updatedAccount;
}

export function deleteUser(userId, currentAdminId) {
  if (userId === currentAdminId) {
    throw new Error("Anda tidak dapat menghapus akun Admin yang sedang aktif.");
  }
  const accounts = readAccountsRaw();
  saveAccountsRaw(accounts.filter((acc) => acc.user_id !== userId));
  return true;
}

// --- Manajemen Modul Dinamis ---
function readModulesStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DYNAMIC_MODULES);
    if (!raw) {
      localStorage.setItem(
        STORAGE_KEYS.DYNAMIC_MODULES,
        JSON.stringify(DEFAULT_MODULES)
      );
      return DEFAULT_MODULES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : DEFAULT_MODULES;
  } catch {
    return DEFAULT_MODULES;
  }
}

function saveModulesStore(modules) {
  localStorage.setItem(STORAGE_KEYS.DYNAMIC_MODULES, JSON.stringify(modules));
  window.dispatchEvent(new CustomEvent(MODULES_UPDATED_EVENT));
}

export function listModules() {
  return readModulesStore();
}

export function getModuleBySlug(slug) {
  return readModulesStore().find((m) => m.slug === slug) || null;
}

export function createModule(payload) {
  const modules = readModulesStore();
  const nama = String(payload?.nama || "").trim();
  const rawSlug = String(payload?.slug || nama)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (!nama || !rawSlug) {
    throw new Error("Nama modul dan slug URL wajib diisi.");
  }

  if (modules.some((m) => m.slug === rawSlug)) {
    throw new Error(`Slug modul "${rawSlug}" sudah digunakan.`);
  }

  const newMod = {
    id: `mod-${Date.now()}`,
    nama,
    slug: rawSlug,
    deskripsi: String(payload?.deskripsi || "").trim(),
    aktif: payload?.aktif !== false,
    is_core: false,
    roles:
      Array.isArray(payload?.roles) && payload.roles.length > 0
        ? payload.roles
        : [ROLES.ADMIN, ROLES.DOSEN],
  };

  saveModulesStore([...modules, newMod]);
  return newMod;
}

export function toggleModuleStatus(id) {
  const modules = readModulesStore();
  const next = modules.map((m) =>
    m.id === id ? { ...m, aktif: !m.aktif } : m
  );
  saveModulesStore(next);
  return next.find((m) => m.id === id);
}

export function updateModule(id, payload) {
  const modules = readModulesStore();
  const next = modules.map((m) =>
    m.id === id
      ? {
          ...m,
          nama: String(payload?.nama || m.nama).trim(),
          deskripsi: String(payload?.deskripsi ?? m.deskripsi).trim(),
          aktif:
            payload?.aktif !== undefined ? Boolean(payload.aktif) : m.aktif,
          roles: Array.isArray(payload?.roles) ? payload.roles : m.roles,
        }
      : m
  );
  saveModulesStore(next);
  return next.find((m) => m.id === id);
}

export function deleteModule(id) {
  const modules = readModulesStore();
  const target = modules.find((m) => m.id === id);
  if (target?.is_core) {
    throw new Error("Modul inti bawaan sistem tidak dapat dihapus.");
  }
  saveModulesStore(modules.filter((m) => m.id !== id));
  return true;
}
