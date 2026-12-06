import { STATUS_PENGAJUAN, STORAGE_KEYS } from "../config/constants";
import { getRecordPermissions } from "../config/permissions";
import { ROLES } from "../config/roles";

function createSeedPenelitian() {
  return [
    {
      id: "pnl-2026-001",
      created_by: "usr-dosen-01",
      user_id: "usr-dosen-01",
      pengirim_nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
      judul_kegiatan:
        "Implementasi Arsitektur Micro-Frontend dan Audit Mutu Berbasis AI untuk Sistem Informasi Akademik UIKA",
      kelompok_bidang: "Teknik & Rekayasa",
      jenis_skim: "Penelitian Terapan Unggulan",
      tahun_pelaksanaan_ke: 1,
      lokasi_kegiatan: "Kampus UIKA Bogor & Sekolah Mitra Jawa Barat",
      tahun_usulan: 2026,
      tahun_kegiatan: 2026,
      tahun_pelaksanaan: 2026,
      dana_dikti: 15000000,
      dana_pt: 25000000,
      dana_institusi_lain: 5000000,
      lama_kegiatan: 1,
      nomor_sk_penugasan: "084/LPPM-UIKA/SK-PNL/III/2026",
      tanggal_sk_penugasan: "2026-03-18",
      status: STATUS_PENGAJUAN.PROSES,
      catatan_revisi: "",
      riwayat_revisi: [
        {
          id: "rev-pnl-01",
          tanggal: "2026-03-20 09:30",
          aktor: "Fitrah Satrya Fajar Kusumah, M.Kom.",
          status_ke: STATUS_PENGAJUAN.PROSES,
          catatan: "Pengajuan awal usulan penelitian diserahkan ke LPPM UIKA.",
        },
      ],
      dokumen: [
        {
          id: "dok-pnl-001",
          jenis_dokumen: "Proposal Penelitian",
          nama_dok: "Proposal_Audit_Mutu_SIAKAD_2026.pdf",
          keterangan: "Dokumen proposal lengkap beserta RAB.",
          source_type: "file",
          file_name: "Proposal_Audit_Mutu_SIAKAD_2026.pdf",
          file_size_label: "2.4 MB",
          uploaded_at: "2026-03-20",
        },
      ],
      anggota: {
        dosen: [
          {
            row_id: "row-usr-dosen-01",
            user_id: "usr-dosen-01",
            nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Ketua",
            is_corresponding: true,
            is_aktif: true,
            locked: true,
          },
          {
            row_id: "row-usr-dosen-03",
            user_id: "usr-dosen-03",
            nama: "Dedi Kurniawan, M.T.",
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Anggota",
            is_corresponding: false,
            is_aktif: true,
          },
        ],
        mahasiswa: [
          {
            row_id: "row-usr-mhs-02",
            user_id: "usr-mhs-02",
            nama: "Muhammad Rizky Pratama",
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Anggota",
            is_corresponding: false,
            is_aktif: true,
          },
        ],
        external: [],
      },
      created_at: "2026-03-20",
      updated_at: "2026-03-20",
    },
    {
      id: "pnl-2025-002",
      created_by: "usr-dosen-01",
      user_id: "usr-dosen-01",
      pengirim_nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
      judul_kegiatan:
        "Pengembangan Sistem Pendukung Keputusan Penentuan Penerima Beasiswa Tahfidz UIKA Bogor",
      kelompok_bidang: "Teknik & Rekayasa",
      jenis_skim: "Penelitian Dasar Internal UIKA",
      tahun_pelaksanaan_ke: 1,
      lokasi_kegiatan: "Universitas Ibn Khaldun Bogor",
      tahun_usulan: 2025,
      tahun_kegiatan: 2025,
      tahun_pelaksanaan: 2026,
      dana_dikti: 0,
      dana_pt: 18500000,
      dana_institusi_lain: 0,
      lama_kegiatan: 1,
      nomor_sk_penugasan: "219/LPPM-UIKA/SK-PNL/XI/2025",
      tanggal_sk_penugasan: "2025-11-12",
      status: STATUS_PENGAJUAN.DITERIMA,
      catatan_revisi: "",
      riwayat_revisi: [
        {
          id: "rev-pnl-02a",
          tanggal: "2025-11-15 10:00",
          aktor: "Fitrah Satrya Fajar Kusumah, M.Kom.",
          status_ke: STATUS_PENGAJUAN.PROSES,
          catatan: "Usulan penelitian diserahkan untuk verifikasi reviewer.",
        },
        {
          id: "rev-pnl-02b",
          tanggal: "2025-11-28 14:20",
          aktor: "Dr. H. Ahmad Fauzi, M.Si.",
          status_ke: STATUS_PENGAJUAN.DITERIMA,
          catatan: "Disetujui untuk didanai pada skim Penelitian Dasar Internal.",
        },
      ],
      dokumen: [
        {
          id: "dok-pnl-002a",
          jenis_dokumen: "SK Penugasan / Kontrak",
          nama_dok: "SK_Penugasan_SPK_Beasiswa_UIKA.pdf",
          keterangan: "SK resmi pelaksanaan penelitian internal.",
          source_type: "file",
          file_name: "SK_Penugasan_SPK_Beasiswa_UIKA.pdf",
          file_size_label: "1.1 MB",
          uploaded_at: "2025-11-15",
        },
        {
          id: "dok-pnl-002b",
          jenis_dokumen: "Laporan Akhir",
          nama_dok: "Laporan_Akhir_SPK_Beasiswa_Tahfidz.pdf",
          keterangan: "Laporan akhir tervalidasi LPPM.",
          source_type: "file",
          file_name: "Laporan_Akhir_SPK_Beasiswa_Tahfidz.pdf",
          file_size_label: "3.8 MB",
          uploaded_at: "2026-01-20",
        },
      ],
      anggota: {
        dosen: [
          {
            row_id: "row-usr-dosen-01-b",
            user_id: "usr-dosen-01",
            nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Ketua",
            is_corresponding: true,
            is_aktif: true,
            locked: true,
          },
        ],
        mahasiswa: [
          {
            row_id: "row-usr-mhs-01-b",
            user_id: "usr-mhs-01",
            nama: "Zahra Aulia",
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Anggota",
            is_corresponding: false,
            is_aktif: true,
          },
        ],
        external: [
          {
            row_id: "row-ext-001",
            external_id: "ext-001",
            nama: "Prof. Dr. Hendra Wijaya",
            afiliasi: "Institut Pertanian Bogor (IPB University)",
            negara: "Indonesia",
            peran: "Anggota",
            is_corresponding: false,
            is_aktif: true,
          },
        ],
      },
      created_at: "2025-11-15",
      updated_at: "2026-01-20",
    },
    {
      id: "pnl-2026-003",
      created_by: "usr-dosen-01",
      user_id: "usr-dosen-01",
      pengirim_nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
      judul_kegiatan:
        "Analisis Sentimen Layanan Akademik Mahasiswa Berbasis IndoBERT pada Lingkungan Perguruan Tinggi Islam",
      kelompok_bidang: "Pendidikan & Keguruan",
      jenis_skim: "Penelitian Dosen Pemula",
      tahun_pelaksanaan_ke: 1,
      lokasi_kegiatan: "Kota Bogor, Jawa Barat",
      tahun_usulan: 2026,
      tahun_kegiatan: 2026,
      tahun_pelaksanaan: 2026,
      dana_dikti: 12000000,
      dana_pt: 8000000,
      dana_institusi_lain: 0,
      lama_kegiatan: 1,
      nomor_sk_penugasan: "102/LPPM-UIKA/SK-PNL/IV/2026",
      tanggal_sk_penugasan: "2026-04-02",
      status: STATUS_PENGAJUAN.DITOLAK,
      catatan_revisi:
        "Mohon lengkapi rincian instrumen kuesioner pada lampiran proposal serta perjelas pembagian tugas antara dosen ketua dan kolaborator eksternal.",
      riwayat_revisi: [
        {
          id: "rev-pnl-03a",
          tanggal: "2026-04-03 11:15",
          aktor: "Fitrah Satrya Fajar Kusumah, M.Kom.",
          status_ke: STATUS_PENGAJUAN.PROSES,
          catatan: "Usulan diajukan ke komite reviewer.",
        },
        {
          id: "rev-pnl-03b",
          tanggal: "2026-04-10 16:05",
          aktor: "Dr. H. Ahmad Fauzi, M.Si.",
          status_ke: STATUS_PENGAJUAN.DITOLAK,
          catatan:
            "Mohon lengkapi rincian instrumen kuesioner pada lampiran proposal serta perjelas pembagian tugas antara dosen ketua dan kolaborator eksternal.",
        },
      ],
      dokumen: [
        {
          id: "dok-pnl-003",
          jenis_dokumen: "Proposal Penelitian",
          nama_dok: "Draft_Proposal_IndoBERT_UIKA_v1.pdf",
          keterangan: "Versi awal sebelum revisi instrumen.",
          source_type: "file",
          file_name: "Draft_Proposal_IndoBERT_UIKA_v1.pdf",
          file_size_label: "1.9 MB",
          uploaded_at: "2026-04-03",
        },
      ],
      anggota: {
        dosen: [
          {
            row_id: "row-usr-dosen-01-c",
            user_id: "usr-dosen-01",
            nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Ketua",
            is_corresponding: true,
            is_aktif: true,
            locked: true,
          },
          {
            row_id: "row-usr-dosen-02-c",
            user_id: "usr-dosen-02",
            nama: "Dr. Rina Marlina, M.Pd.",
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Anggota",
            is_corresponding: false,
            is_aktif: true,
          },
        ],
        mahasiswa: [],
        external: [
          {
            row_id: "row-ext-003",
            external_id: "ext-003",
            nama: "Ir. Bagus Santoso, M.Sc.",
            afiliasi: "Badan Riset dan Inovasi Nasional (BRIN)",
            negara: "Indonesia",
            peran: "Anggota",
            is_corresponding: false,
            is_aktif: true,
          },
        ],
      },
      created_at: "2026-04-03",
      updated_at: "2026-04-10",
    },
  ];
}

function readStore() {
  const seed = createSeedPenelitian();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PENELITIAN);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.PENELITIAN, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return seed;
    let changed = false;
    const migrated = parsed.map((rec) => {
      let nextRec = rec;
      if (Array.isArray(rec?.dokumen)) {
        const nextDocs = rec.dokumen.map((d) => {
          if (d?.jenis_dokumen === "SK Penugasan") {
            changed = true;
            return { ...d, jenis_dokumen: "SK Penugasan / Kontrak" };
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
      localStorage.setItem(STORAGE_KEYS.PENELITIAN, JSON.stringify(migrated));
    }
    return migrated;
  } catch {
    return seed;
  }
}

function saveStore(list) {
  localStorage.setItem(STORAGE_KEYS.PENELITIAN, JSON.stringify(list));
}

export function getAllPenelitian() {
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

export function getOpsiPenelitianForUser(user) {
  return getAllForUser(user).map((rec) => ({
    value: rec.id,
    label: rec.judul_kegiatan,
    sublabel: `${rec.jenis_skim || "Penelitian"} • Tahun ${
      rec.tahun_pelaksanaan || rec.tahun_kegiatan || "-"
    }`,
  }));
}

export function create(payload, user) {
  const list = readStore();
  const nowDate = new Date().toISOString().slice(0, 10);
  const nowStamp = new Date().toISOString().slice(0, 16).replace("T", " ");

  const newRecord = {
    ...payload,
    id: `pnl-${Date.now()}`,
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
        catatan: "Usulan penelitian baru dikirim untuk verifikasi LPPM.",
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
    throw new Error("Data penelitian tidak ditemukan.");
  }

  const perm = getRecordPermissions(existing, user);
  if (!perm.canEdit) {
    throw new Error("Anda tidak memiliki izin mengubah data ini.");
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
        "Perbaikan revisi disimpan dan dikirim ulang untuk verifikasi Reviewer.",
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
    throw new Error("Data penelitian tidak ditemukan.");
  }

  const perm = getRecordPermissions(existing, user);
  if (!perm.canEdit) {
    throw new Error("Anda tidak memiliki izin memperbarui dokumen data ini.");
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
              "Dokumen revisi diperbarui dan dikirim ulang untuk verifikasi Reviewer.",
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
    throw new Error("Data penelitian tidak ditemukan.");
  }

  const perm = getRecordPermissions(existing, user);
  if (!perm.canDelete) {
    throw new Error("Hanya Pengirim pada status Ditolak yang dapat menghapus data ini.");
  }

  saveStore(list.filter((item) => item.id !== id));
  return true;
}
