import { STATUS_PENGAJUAN, STORAGE_KEYS } from "../config/constants";
import { getRecordPermissions } from "../config/permissions";
import { ROLES } from "../config/roles";

function createSeedHki() {
  return [
    {
      id: "hki-2026-001",
      created_by: "usr-dosen-01",
      user_id: "usr-dosen-01",
      pengirim_nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
      kategori_hki: "Hak Cipta",
      jenis_hki: "Hak Cipta",
      kategori_capaian: "Luaran Tambahan",
      penelitian_terkait_id: "pnl-2025-002",
      penelitian_terkait_judul:
        "Pengembangan Sistem Pendukung Keputusan Penentuan Penerima Beasiswa Tahfidz UIKA Bogor",
      judul_hki:
        "Program Komputer Sistem Seleksi Beasiswa Tahfidz UIKA Bogor (SIM-TAHFIDZ v1.0)",
      tanggal_terbit: "2026-01-25",
      nomor_permohonan: "EC00202608914",
      keterangan:
        "Surat Pencatatan Ciptaan program komputer dari DJKI Kementerian Hukum RI.",
      status: STATUS_PENGAJUAN.DITERIMA,
      catatan_revisi: "",
      riwayat_revisi: [
        {
          id: "rev-hki-01a",
          tanggal: "2026-01-27 09:00",
          aktor: "Fitrah Satrya Fajar Kusumah, M.Kom.",
          status_ke: STATUS_PENGAJUAN.PROSES,
          catatan: "Pendaftaran sertifikat Hak Cipta program komputer.",
        },
        {
          id: "rev-hki-01b",
          tanggal: "2026-02-02 11:35",
          aktor: "Dr. H. Ahmad Fauzi, M.Si.",
          status_ke: STATUS_PENGAJUAN.DITERIMA,
          catatan: "Nomor pencatatan EC00202608914 tervalidasi di portal PDKI.",
        },
      ],
      dokumen: [
        {
          id: "dok-hki-001",
          jenis_dokumen: "Dokumentasi / Bukti Luaran",
          nama_dok: "Sertifikat_HakCipta_EC00202608914.pdf",
          keterangan: "Sertifikat resmi DJKI Kemenkumham.",
          source_type: "file",
          file_name: "Sertifikat_HakCipta_EC00202608914.pdf",
          file_size_label: "1.3 MB",
          uploaded_at: "2026-01-27",
        },
      ],
      anggota: {
        dosen: [
          {
            row_id: "row-hki-1-d1",
            user_id: "usr-dosen-01",
            nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
            urutan: 1,
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Penemu/Inventor",
            is_corresponding: true,
            locked: true,
          },
        ],
        mahasiswa: [
          {
            row_id: "row-hki-1-m1",
            user_id: "usr-mhs-01",
            nama: "Zahra Aulia",
            urutan: 2,
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Penemu/Inventor",
            is_corresponding: false,
          },
        ],
        external: [],
      },
      created_at: "2026-01-27",
      updated_at: "2026-02-02",
    },
    {
      id: "hki-2026-002",
      created_by: "usr-mhs-01",
      user_id: "usr-mhs-01",
      pengirim_nama: "Zahra Aulia",
      kategori_hki: "Hak Cipta",
      jenis_hki: "Hak Cipta",
      kategori_capaian: "Luaran Tambahan",
      penelitian_terkait_id: "",
      penelitian_terkait_judul: "",
      judul_hki:
        "Modul Panduan Visualisasi Data Penelitian Berbasis Web untuk Mahasiswa Teknik Informatika",
      tanggal_terbit: "2026-03-19",
      nomor_permohonan: "EC00202615290",
      keterangan: "Karya buku panduan digital hasil kegiatan laboratorium.",
      status: STATUS_PENGAJUAN.PROSES,
      catatan_revisi: "",
      riwayat_revisi: [
        {
          id: "rev-hki-02a",
          tanggal: "2026-03-21 15:20",
          aktor: "Zahra Aulia",
          status_ke: STATUS_PENGAJUAN.PROSES,
          catatan: "Usulan HKI buku panduan diajukan oleh mahasiswa.",
        },
      ],
      dokumen: [
        {
          id: "dok-hki-002",
          jenis_dokumen: "Dokumentasi / Bukti Luaran",
          nama_dok: "Permohonan_HKI_Modul_Visualisasi_2026.pdf",
          keterangan: "Tanda terima pendaftaran ciptaan.",
          source_type: "file",
          file_name: "Permohonan_HKI_Modul_Visualisasi_2026.pdf",
          file_size_label: "840 KB",
          uploaded_at: "2026-03-21",
        },
      ],
      anggota: {
        dosen: [
          {
            row_id: "row-hki-2-d1",
            user_id: "usr-dosen-01",
            nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
            urutan: 2,
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Anggota",
            is_corresponding: false,
          },
        ],
        mahasiswa: [
          {
            row_id: "row-hki-2-m1",
            user_id: "usr-mhs-01",
            nama: "Zahra Aulia",
            urutan: 1,
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Penulis",
            is_corresponding: true,
            locked: true,
          },
        ],
        external: [],
      },
      created_at: "2026-03-21",
      updated_at: "2026-03-21",
    },
    {
      id: "hki-2026-003",
      created_by: "usr-dosen-01",
      user_id: "usr-dosen-01",
      pengirim_nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
      kategori_hki: "Paten Sederhana",
      jenis_hki: "Paten Sederhana",
      kategori_capaian: "Luaran Tambahan",
      penelitian_terkait_id: "pnl-2026-001",
      penelitian_terkait_judul:
        "Implementasi Arsitektur Micro-Frontend dan Audit Mutu Berbasis AI untuk Sistem Informasi Akademik UIKA",
      judul_hki:
        "Metode Sinkronisasi Otomatis Dokumen Akreditasi Berbasis Pemetaan Metadata Standar BAN-PT",
      tanggal_terbit: "2026-04-05",
      nomor_permohonan: "S00202601842",
      keterangan: "Permohonan Paten Sederhana bersama mitra eksternal BRIN.",
      status: STATUS_PENGAJUAN.DITOLAK,
      catatan_revisi:
        "Mohon unggah Surat Pernyataan Pengalihan Hak atas Invensi yang telah ditandatangani seluruh inventor beserta lampiran klaim paten.",
      riwayat_revisi: [
        {
          id: "rev-hki-03a",
          tanggal: "2026-04-06 08:40",
          aktor: "Fitrah Satrya Fajar Kusumah, M.Kom.",
          status_ke: STATUS_PENGAJUAN.PROSES,
          catatan: "Pengajuan pencatatan Paten Sederhana ke LPPM.",
        },
        {
          id: "rev-hki-03b",
          tanggal: "2026-04-11 10:15",
          aktor: "Dr. H. Ahmad Fauzi, M.Si.",
          status_ke: STATUS_PENGAJUAN.DITOLAK,
          catatan:
            "Mohon unggah Surat Pernyataan Pengalihan Hak atas Invensi yang telah ditandatangani seluruh inventor beserta lampiran klaim paten.",
        },
      ],
      dokumen: [
        {
          id: "dok-hki-003",
          jenis_dokumen: "Dokumentasi / Bukti Luaran",
          nama_dok: "Draft_Klaim_Paten_Sederhana_BANPT.pdf",
          keterangan: "Dokumen deskripsi dan klaim awal invensi.",
          source_type: "file",
          file_name: "Draft_Klaim_Paten_Sederhana_BANPT.pdf",
          file_size_label: "2.1 MB",
          uploaded_at: "2026-04-06",
        },
      ],
      anggota: {
        dosen: [
          {
            row_id: "row-hki-3-d1",
            user_id: "usr-dosen-01",
            nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
            urutan: 1,
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Penemu/Inventor",
            is_corresponding: true,
            locked: true,
          },
        ],
        mahasiswa: [],
        external: [
          {
            row_id: "row-hki-3-e1",
            external_id: "ext-003",
            nama: "Ir. Bagus Santoso, M.Sc.",
            urutan: 2,
            afiliasi: "Badan Riset dan Inovasi Nasional (BRIN)",
            negara: "Indonesia",
            peran: "Penemu/Inventor",
            is_corresponding: false,
          },
        ],
      },
      created_at: "2026-04-06",
      updated_at: "2026-04-11",
    },
  ];
}

function readStore() {
  const seed = createSeedHki();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HKI);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.HKI, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return seed;
    let changed = false;
    const migrated = parsed.map((rec) => {
      let nextRec = rec;
      if (!nextRec?.kategori_capaian) {
        changed = true;
        nextRec = { ...nextRec, kategori_capaian: "Luaran Tambahan" };
      }
      if (Array.isArray(nextRec?.dokumen)) {
        const nextDocs = nextRec.dokumen.map((d) => {
          if (
            d?.jenis_dokumen === "Sertifikat HKI" ||
            d?.jenis_dokumen === "Surat Pernyataan Keaslian"
          ) {
            changed = true;
            return { ...d, jenis_dokumen: "Dokumentasi / Bukti Luaran" };
          }
          return d;
        });
        nextRec = { ...nextRec, dokumen: nextDocs };
      }
      if (!nextRec?.anggota) return nextRec;
      const fix = (arr) =>
        Array.isArray(arr)
          ? arr.map((m) =>
              m?.peran === "Pendamping" ? { ...m, peran: "Anggota" } : m
            )
          : [];
      return {
        ...nextRec,
        anggota: {
          dosen: fix(nextRec.anggota.dosen),
          mahasiswa: fix(nextRec.anggota.mahasiswa),
          external: fix(nextRec.anggota.external),
        },
      };
    });
    if (changed) {
      localStorage.setItem(STORAGE_KEYS.HKI, JSON.stringify(migrated));
    }
    return migrated;
  } catch {
    return seed;
  }
}

function saveStore(list) {
  localStorage.setItem(STORAGE_KEYS.HKI, JSON.stringify(list));
}

export function getAllHki() {
  return readStore();
}

export function getAllForUser(user) {
  const list = readStore();
  if (!user?.user_id) return [];
  if (user.role === ROLES.ADMIN || user.role === ROLES.REVIEWER) {
    return list;
  }
  return list.filter((rec) => {
    const perm = getRecordPermissions(rec, user);
    return perm.isPengirim || perm.isMember;
  });
}

export function getById(id) {
  return readStore().find((item) => item.id === id) || null;
}

export function create(payload, user) {
  const list = readStore();
  const nowDate = new Date().toISOString().slice(0, 10);
  const nowStamp = new Date().toISOString().slice(0, 16).replace("T", " ");

  const newRecord = {
    ...payload,
    id: `hki-${Date.now()}`,
    created_by: user.user_id,
    user_id: user.user_id,
    pengirim_nama: user.nama,
    status: STATUS_PENGAJUAN.PROSES,
    catatan_revisi: "",
    riwayat_revisi: [
      {
        id: `rev-${Date.now()}`,
        tanggal: nowStamp,
        aktor: user.nama,
        status_ke: STATUS_PENGAJUAN.PROSES,
        catatan: "Usulan HKI baru dikirim untuk verifikasi LPPM.",
      },
    ],
    created_at: nowDate,
    updated_at: nowDate,
  };

  saveStore([newRecord, ...list]);
  return newRecord;
}

export function update(id, payload, user) {
  const list = readStore();
  const existing = list.find((item) => item.id === id);
  if (!existing) {
    throw new Error("Data HKI tidak ditemukan.");
  }

  const perm = getRecordPermissions(existing, user);
  if (!perm.canEdit) {
    throw new Error("Anda tidak memiliki izin mengubah data HKI ini.");
  }

  const nowDate = new Date().toISOString().slice(0, 10);
  const nowStamp = new Date().toISOString().slice(0, 16).replace("T", " ");

  const nextHistory = [
    ...(existing.riwayat_revisi || []),
    {
      id: `rev-${Date.now()}`,
      tanggal: nowStamp,
      aktor: user.nama,
      status_ke: STATUS_PENGAJUAN.PROSES,
      catatan:
        payload.catatan_pengirim_revisi ||
        "Perbaikan HKI disimpan dan dikirim ulang untuk verifikasi Reviewer.",
    },
  ];

  const updatedRecord = {
    ...existing,
    ...payload,
    id,
    created_by: existing.created_by,
    user_id: existing.user_id,
    status: STATUS_PENGAJUAN.PROSES,
    catatan_revisi: "",
    riwayat_revisi: nextHistory,
    updated_at: nowDate,
  };

  saveStore(list.map((item) => (item.id === id ? updatedRecord : item)));
  return updatedRecord;
}

export function updateDokumen(id, dokumenList, user) {
  const list = readStore();
  const existing = list.find((item) => item.id === id);
  if (!existing) {
    throw new Error("Data HKI tidak ditemukan.");
  }

  const perm = getRecordPermissions(existing, user);
  if (!perm.canEdit) {
    throw new Error("Anda tidak memiliki izin memperbarui dokumen HKI ini.");
  }

  const nowDate = new Date().toISOString().slice(0, 10);
  const nowStamp = new Date().toISOString().slice(0, 16).replace("T", " ");
  const isResubmit = Number(existing.status) === STATUS_PENGAJUAN.DITOLAK;

  const updatedRecord = {
    ...existing,
    dokumen: dokumenList,
    status: isResubmit ? STATUS_PENGAJUAN.PROSES : existing.status,
    catatan_revisi: isResubmit ? "" : existing.catatan_revisi,
    riwayat_revisi: isResubmit
      ? [
          ...(existing.riwayat_revisi || []),
          {
            id: `rev-${Date.now()}`,
            tanggal: nowStamp,
            aktor: user.nama,
            status_ke: STATUS_PENGAJUAN.PROSES,
            catatan:
              "Dokumen HKI diperbarui dan dikirim ulang untuk verifikasi Reviewer.",
          },
        ]
      : existing.riwayat_revisi,
    updated_at: nowDate,
  };

  saveStore(list.map((item) => (item.id === id ? updatedRecord : item)));
  return updatedRecord;
}

export function remove(id, user) {
  const list = readStore();
  const existing = list.find((item) => item.id === id);
  if (!existing) {
    throw new Error("Data HKI tidak ditemukan.");
  }

  const perm = getRecordPermissions(existing, user);
  if (!perm.canDelete) {
    throw new Error("Hanya Pengirim pada status Ditolak yang dapat menghapus data ini.");
  }

  saveStore(list.filter((item) => item.id !== id));
  return true;
}
