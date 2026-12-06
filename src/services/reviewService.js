import { STATUS_PENGAJUAN, STORAGE_KEYS } from "../config/constants";
import { getAllPenelitian } from "./penelitianService";
import { getAllPublikasi } from "./publikasiService";
import { getAllHki } from "./hkiService";

const MODUL_CONFIG = {
  penelitian: {
    storageKey: STORAGE_KEYS.PENELITIAN,
    getter: getAllPenelitian,
    label: "Penelitian",
  },
  "publikasi-karya": {
    storageKey: STORAGE_KEYS.PUBLIKASI,
    getter: getAllPublikasi,
    label: "Publikasi Karya",
  },
  hki: {
    storageKey: STORAGE_KEYS.HKI,
    getter: getAllHki,
    label: "HKI",
  },
};

function getConfig(modul) {
  const cfg = MODUL_CONFIG[modul];
  if (!cfg) {
    throw new Error(`Modul review "${modul}" tidak dikenal.`);
  }
  return cfg;
}

export function getQueueByModul(modul) {
  const { getter } = getConfig(modul);
  return getter();
}

export function getRecordByModulAndId(modul, id) {
  return getQueueByModul(modul).find((item) => item.id === id) || null;
}

export function getAllReviewQueues() {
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

export function approveRecord(modul, id, reviewerUser, catatanOpsional = "") {
  const { storageKey, getter } = getConfig(modul);
  const list = getter();
  const target = list.find((item) => item.id === id);

  if (!target) {
    throw new Error("Data pengajuan tidak ditemukan.");
  }

  const nowDate = new Date().toISOString().slice(0, 10);
  const nowStamp = new Date().toISOString().slice(0, 16).replace("T", " ");
  const catatanFinal =
    String(catatanOpsional || "").trim() ||
    "Pengajuan disetujui dan dinyatakan valid oleh Reviewer LPPM UIKA.";

  const updated = {
    ...target,
    status: STATUS_PENGAJUAN.DITERIMA,
    catatan_revisi: "",
    reviewed_by: reviewerUser?.nama || "Reviewer LPPM",
    reviewed_at: nowStamp,
    riwayat_revisi: [
      ...(target.riwayat_revisi || []),
      {
        id: `rev-${Date.now()}`,
        tanggal: nowStamp,
        aktor: reviewerUser?.nama || "Reviewer LPPM",
        aksi: "Approve",
        status_ke: STATUS_PENGAJUAN.DITERIMA,
        catatan: catatanFinal,
      },
    ],
    updated_at: nowDate,
  };

  localStorage.setItem(
    storageKey,
    JSON.stringify(list.map((item) => (item.id === id ? updated : item)))
  );
  return updated;
}

export function rejectRecord(modul, id, reviewerUser, catatanRevisi) {
  const trimmedNote = String(catatanRevisi || "").trim();
  if (!trimmedNote) {
    throw new Error(
      "Catatan revisi wajib diisi saat menolak pengajuan."
    );
  }

  const { storageKey, getter } = getConfig(modul);
  const list = getter();
  const target = list.find((item) => item.id === id);

  if (!target) {
    throw new Error("Data pengajuan tidak ditemukan.");
  }

  const nowDate = new Date().toISOString().slice(0, 10);
  const nowStamp = new Date().toISOString().slice(0, 16).replace("T", " ");

  const updated = {
    ...target,
    status: STATUS_PENGAJUAN.DITOLAK,
    catatan_revisi: trimmedNote,
    reviewed_by: reviewerUser?.nama || "Reviewer LPPM",
    reviewed_at: nowStamp,
    riwayat_revisi: [
      ...(target.riwayat_revisi || []),
      {
        id: `rev-${Date.now()}`,
        tanggal: nowStamp,
        aktor: reviewerUser?.nama || "Reviewer LPPM",
        aksi: "Reject",
        status_ke: STATUS_PENGAJUAN.DITOLAK,
        catatan: trimmedNote,
      },
    ],
    updated_at: nowDate,
  };

  localStorage.setItem(
    storageKey,
    JSON.stringify(list.map((item) => (item.id === id ? updated : item)))
  );
  return updated;
}
