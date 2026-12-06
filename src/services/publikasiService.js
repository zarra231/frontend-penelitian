import { STATUS_PENGAJUAN, STORAGE_KEYS } from "../config/constants";
import { getRecordPermissions } from "../config/permissions";
import { ROLES } from "../config/roles";

function createSeedPublikasi() {
  return [
    {
      id: "pub-2026-001",
      created_by: "usr-dosen-01",
      user_id: "usr-dosen-01",
      pengirim_nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
      kategori_id: "kp-06",
      kategori_publikasi: "JURNAL",
      penelitian_terkait_id: "pnl-2025-002",
      penelitian_terkait_judul:
        "Pengembangan Sistem Pendukung Keputusan Penentuan Penerima Beasiswa Tahfidz UIKA Bogor",
      judul_artikel:
        "Hybrid SAW-TOPSIS Decision Support Framework for Islamic University Scholarship Selection",
      jenis_publikasi: "SINTA 2",
      kategori_capaian: "Publikasi Ilmiah",
      nama_jurnal: "International Journal of Informatics and Information Systems",
      tautan_jurnal: "https://ijiis.org/index.php/ijiis",
      volume: "9",
      nomor: "1",
      halaman: "42–55",
      doi: "10.47738/ijiis.v9i1.2041",
      issn: "2614-8870",
      e_issn: "2614-8889",
      penerbit: "IJIIS Academic Press",
      isbn: "",
      jumlah_halaman: "",
      tanggal_terbit: "2026-02-14",
      tautan_eksternal: "https://doi.org/10.47738/ijiis.v9i1.2041",
      keterangan: "Artikel terindeks Scopus Q3 hasil penelitian internal UIKA.",
      status: STATUS_PENGAJUAN.DITERIMA,
      catatan_revisi: "",
      riwayat_revisi: [
        {
          id: "rev-pub-01a",
          tanggal: "2026-02-18 10:00",
          aktor: "Fitrah Satrya Fajar Kusumah, M.Kom.",
          status_ke: STATUS_PENGAJUAN.PROSES,
          catatan: "Publikasi artikel diajukan untuk validasi LPPM.",
        },
        {
          id: "rev-pub-01b",
          tanggal: "2026-02-24 15:10",
          aktor: "Dr. H. Ahmad Fauzi, M.Si.",
          status_ke: STATUS_PENGAJUAN.DITERIMA,
          catatan: "DOI dan berkas artikel terbit terverifikasi valid.",
        },
      ],
      dokumen: [
        {
          id: "dok-pub-001",
          jenis_dokumen: "Dokumentasi / Bukti Luaran",
          nama_dok: "Published_Paper_Hybrid_SAW_TOPSIS_2026.pdf",
          keterangan: "Salinan PDF artikel terbit beserta metadata jurnal.",
          source_type: "file",
          file_name: "Published_Paper_Hybrid_SAW_TOPSIS_2026.pdf",
          file_size_label: "1.6 MB",
          uploaded_at: "2026-02-18",
        },
      ],
      anggota: {
        dosen: [
          {
            row_id: "row-pub-d1",
            user_id: "usr-dosen-01",
            nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
            urutan: 1,
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Penulis",
            is_corresponding: true,
            locked: true,
          },
        ],
        mahasiswa: [
          {
            row_id: "row-pub-m1",
            user_id: "usr-mhs-01",
            nama: "Zahra Aulia",
            urutan: 2,
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Penulis",
            is_corresponding: false,
          },
        ],
        external: [
          {
            row_id: "row-pub-e1",
            external_id: "ext-002",
            nama: "Dr. Nurul Huda Rahman",
            urutan: 3,
            afiliasi: "Universiti Kebangsaan Malaysia (UKM)",
            negara: "Malaysia",
            peran: "Editor",
            is_corresponding: false,
          },
        ],
      },
      created_at: "2026-02-18",
      updated_at: "2026-02-24",
    },
    {
      id: "pub-2026-002",
      created_by: "usr-dosen-01",
      user_id: "usr-dosen-01",
      pengirim_nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
      kategori_id: "kp-05",
      kategori_publikasi: "JURNAL",
      penelitian_terkait_id: "pnl-2026-001",
      penelitian_terkait_judul:
        "Implementasi Arsitektur Micro-Frontend dan Audit Mutu Berbasis AI untuk Sistem Informasi Akademik UIKA",
      judul_artikel:
        "Usability Evaluation of Modular Academic Research Portals Using Cognitive Walkthrough",
      jenis_publikasi: "SINTA 3",
      kategori_capaian: "Publikasi Ilmiah",
      nama_jurnal: "Journal of Applied Software Engineering & Human Factors",
      tautan_jurnal: "https://jasehf.org",
      volume: "14",
      nomor: "2",
      halaman: "110–124",
      doi: "10.1109/jasehf.2026.00419",
      issn: "2460-9912",
      e_issn: "2598-7710",
      penerbit: "Global Computing Society",
      isbn: "",
      jumlah_halaman: "",
      tanggal_terbit: "2026-03-28",
      tautan_eksternal: "https://doi.org/10.1109/jasehf.2026.00419",
      keterangan: "Artikel hasil riset bersama mahasiswa sebagai Corresponding Author.",
      status: STATUS_PENGAJUAN.DITOLAK,
      catatan_revisi:
        "Nomor e-ISSN pada metadata belum sesuai dengan laman resmi jurnal dan mohon unggah bukti korespondensi penerbitan artikel.",
      riwayat_revisi: [
        {
          id: "rev-pub-02a",
          tanggal: "2026-03-30 13:10",
          aktor: "Fitrah Satrya Fajar Kusumah, M.Kom.",
          status_ke: STATUS_PENGAJUAN.PROSES,
          catatan: "Publikasi dikirimkan dengan Zahra Aulia sebagai Corresponding Author.",
        },
        {
          id: "rev-pub-02b",
          tanggal: "2026-04-04 09:45",
          aktor: "Dr. H. Ahmad Fauzi, M.Si.",
          status_ke: STATUS_PENGAJUAN.DITOLAK,
          catatan:
            "Nomor e-ISSN pada metadata belum sesuai dengan laman resmi jurnal dan mohon unggah bukti korespondensi penerbitan artikel.",
        },
      ],
      dokumen: [
        {
          id: "dok-pub-002",
          jenis_dokumen: "Dokumentasi / Bukti Luaran",
          nama_dok: "Manuscript_Cognitive_Walkthrough_2026.pdf",
          keterangan: "Naskah artikel terbit versi penerbit.",
          source_type: "file",
          file_name: "Manuscript_Cognitive_Walkthrough_2026.pdf",
          file_size_label: "1.4 MB",
          uploaded_at: "2026-03-30",
        },
      ],
      anggota: {
        dosen: [
          {
            row_id: "row-pub-2-d1",
            user_id: "usr-dosen-01",
            nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
            urutan: 1,
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Penulis",
            is_corresponding: false,
            locked: true,
          },
        ],
        mahasiswa: [
          {
            row_id: "row-pub-2-m1",
            user_id: "usr-mhs-01",
            nama: "Zahra Aulia",
            urutan: 2,
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Penulis",
            is_corresponding: true,
          },
        ],
        external: [],
      },
      created_at: "2026-03-30",
      updated_at: "2026-04-04",
    },
    {
      id: "pub-2026-003",
      created_by: "usr-dosen-01",
      user_id: "usr-dosen-01",
      pengirim_nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
      kategori_id: "kp-08",
      kategori_publikasi: "BUKU",
      penelitian_terkait_id: "",
      penelitian_terkait_judul: "",
      judul_artikel:
        "Rekayasa Sistem Informasi Akademik Berbasis Standar Penjaminan Mutu Perguruan Tinggi",
      jenis_publikasi: "BER-ISBN",
      kategori_capaian: "Buku",
      nama_jurnal: "",
      tautan_jurnal: "",
      volume: "",
      nomor: "",
      halaman: "",
      doi: "",
      issn: "",
      e_issn: "",
      penerbit: "UIKA Press Bogor",
      isbn: "978-623-5412-88-4",
      jumlah_halaman: "248",
      tanggal_terbit: "2026-01-30",
      tautan_eksternal: "https://press.uika-bogor.ac.id/katalog/rekayasa-siakad",
      keterangan: "Buku referensi mata kuliah Rekayasa Perangkat Lunak.",
      status: STATUS_PENGAJUAN.PROSES,
      catatan_revisi: "",
      riwayat_revisi: [
        {
          id: "rev-pub-03a",
          tanggal: "2026-02-04 08:20",
          aktor: "Fitrah Satrya Fajar Kusumah, M.Kom.",
          status_ke: STATUS_PENGAJUAN.PROSES,
          catatan: "Pengajuan pencatatan buku referensi baru.",
        },
      ],
      dokumen: [
        {
          id: "dok-pub-003",
          jenis_dokumen: "Dokumentasi / Bukti Luaran",
          nama_dok: "Scan_ISBN_Halaman_Judul_UIKAPress.pdf",
          keterangan: "Bukti halaman judul dan nomor ISBN Perpusnas.",
          source_type: "file",
          file_name: "Scan_ISBN_Halaman_Judul_UIKAPress.pdf",
          file_size_label: "980 KB",
          uploaded_at: "2026-02-04",
        },
      ],
      anggota: {
        dosen: [
          {
            row_id: "row-pub-3-d1",
            user_id: "usr-dosen-01",
            nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
            urutan: 1,
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Penulis",
            is_corresponding: true,
            locked: true,
          },
          {
            row_id: "row-pub-3-d2",
            user_id: "usr-dosen-03",
            nama: "Dedi Kurniawan, M.T.",
            urutan: 2,
            afiliasi: "Universitas Ibn Khaldun Bogor",
            peran: "Editor",
            is_corresponding: false,
          },
        ],
        mahasiswa: [],
        external: [],
      },
      created_at: "2026-02-04",
      updated_at: "2026-02-04",
    },
    {
      id: "pub-2026-004",
      created_by: "usr-mhs-01",
      user_id: "usr-mhs-01",
      pengirim_nama: "Zahra Aulia",
      kategori_id: "kp-06",
      kategori_publikasi: "JURNAL",
      penelitian_terkait_id: "pnl-2025-002",
      penelitian_terkait_judul:
        "Pengembangan Sistem Pendukung Keputusan Penentuan Penerima Beasiswa Tahfidz UIKA Bogor",
      judul_artikel:
        "Design System Standardization for Indonesian Higher Education Research Portals",
      jenis_publikasi: "SINTA 2",
      kategori_capaian: "Publikasi Ilmiah",
      nama_jurnal: "Asia-Pacific Journal of Information Systems",
      tautan_jurnal: "https://apjis.or.kr",
      volume: "36",
      nomor: "1",
      halaman: "15–29",
      doi: "10.14329/apjis.2026.36.1.15",
      issn: "2288-5404",
      e_issn: "2288-6818",
      penerbit: "KMIS Academic",
      isbn: "",
      jumlah_halaman: "",
      tanggal_terbit: "2026-04-01",
      tautan_eksternal: "https://doi.org/10.14329/apjis.2026.36.1.15",
      keterangan: "Publikasi skripsi bersama dosen pembimbing.",
      status: STATUS_PENGAJUAN.PROSES,
      catatan_revisi: "",
      riwayat_revisi: [
        {
          id: "rev-pub-04a",
          tanggal: "2026-04-06 14:00",
          aktor: "Zahra Aulia",
          status_ke: STATUS_PENGAJUAN.PROSES,
          catatan: "Pengajuan publikasi oleh mahasiswa sebagai pengirim utama.",
        },
      ],
      dokumen: [
        {
          id: "dok-pub-004",
          jenis_dokumen: "Dokumentasi / Bukti Luaran",
          nama_dok: "APJIS_2026_Design_System_Zahra.pdf",
          keterangan: "Full paper terbit versi PDF.",
          source_type: "file",
          file_name: "APJIS_2026_Design_System_Zahra.pdf",
          file_size_label: "1.2 MB",
          uploaded_at: "2026-04-06",
        },
      ],
      anggota: {
        dosen: [
          {
            row_id: "row-pub-4-d1",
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
            row_id: "row-pub-4-m1",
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
      created_at: "2026-04-06",
      updated_at: "2026-04-06",
    },
  ];
}

function readStore() {
  const seed = createSeedPublikasi();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PUBLIKASI);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.PUBLIKASI, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return seed;
    let changed = false;
    const migrated = parsed.map((rec) => {
      let nextRec = rec;
      if (rec?.kategori_publikasi === "Jurnal Internasional Bereputasi") {
        changed = true;
        const isPub2 = rec.id === "pub-2026-002";
        nextRec = {
          ...nextRec,
          kategori_id: isPub2 ? "kp-05" : "kp-06",
          kategori_publikasi: "JURNAL",
          jenis_publikasi: isPub2 ? "SINTA 3" : "SINTA 2",
        };
      } else if (rec?.kategori_publikasi === "Buku Referensi") {
        changed = true;
        nextRec = {
          ...nextRec,
          kategori_id: "kp-08",
          kategori_publikasi: "BUKU",
          jenis_publikasi: "BER-ISBN",
        };
      }
      if (Array.isArray(nextRec?.dokumen)) {
        const nextDocs = nextRec.dokumen.map((d) => {
          if (
            d?.jenis_dokumen === "Artikel Terbit" ||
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
      localStorage.setItem(STORAGE_KEYS.PUBLIKASI, JSON.stringify(migrated));
    }
    return migrated;
  } catch {
    return seed;
  }
}

function saveStore(list) {
  localStorage.setItem(STORAGE_KEYS.PUBLIKASI, JSON.stringify(list));
}

export function getAllPublikasi() {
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
    id: `pub-${Date.now()}`,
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
        catatan: "Publikasi karya ilmiah dikirim untuk verifikasi LPPM.",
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
    throw new Error("Data publikasi karya tidak ditemukan.");
  }

  const perm = getRecordPermissions(existing, user);
  if (!perm.canEdit) {
    throw new Error("Anda tidak memiliki izin mengubah publikasi ini.");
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
        "Perbaikan publikasi disimpan dan dikirim ulang untuk verifikasi.",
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
    throw new Error("Data publikasi karya tidak ditemukan.");
  }

  const perm = getRecordPermissions(existing, user);
  if (!perm.canEdit) {
    throw new Error("Anda tidak memiliki izin memperbarui dokumen ini.");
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
              "Dokumen publikasi diperbarui dan dikirim ulang untuk verifikasi Reviewer.",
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
    throw new Error("Data publikasi karya tidak ditemukan.");
  }

  const perm = getRecordPermissions(existing, user);
  if (!perm.canDelete) {
    throw new Error("Hanya Pengirim pada status Ditolak yang dapat menghapus data ini.");
  }

  saveStore(list.filter((item) => item.id !== id));
  return true;
}
