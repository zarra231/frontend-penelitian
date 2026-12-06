import { STORAGE_KEYS } from "../config/constants";

function createSeedMasterData() {
  return {
    kelompokBidang: [
      { id: "kb-01", kode: "TEK", nama: "Teknik & Rekayasa", aktif: true },
      { id: "kb-02", kode: "PDD", nama: "Pendidikan & Keguruan", aktif: true },
      { id: "kb-03", kode: "EBI", nama: "Ekonomi & Bisnis Islam", aktif: true },
      { id: "kb-04", kode: "HKS", nama: "Hukum & Syariah", aktif: true },
      { id: "kb-05", kode: "KES", nama: "Ilmu Kesehatan", aktif: true },
    ],
    skimKegiatan: [
      { id: "sk-01", kode: "PDI", nama: "Penelitian Dasar Internal UIKA", aktif: true },
      { id: "sk-02", kode: "PTU", nama: "Penelitian Terapan Unggulan", aktif: true },
      { id: "sk-03", kode: "PDP", nama: "Penelitian Dosen Pemula", aktif: true },
      { id: "sk-04", kode: "HKN", nama: "Hibah Kompetitif Nasional", aktif: true },
    ],
    jenisDokumen: [
      { id: "jd-01", nama: "Proposal Penelitian", aktif: true },
      { id: "jd-02", nama: "Laporan Kemajuan", aktif: true },
      { id: "jd-03", nama: "Laporan Akhir", aktif: true },
      { id: "jd-04", nama: "SK Penugasan / Kontrak", aktif: true },
      { id: "jd-05", nama: "Dokumentasi / Bukti Luaran", aktif: true },
    ],
    kategoriPublikasi: [
      {
        id: "kp-01",
        nama_kategori: "JURNAL",
        tingkatan: "NON SINTA",
        point: 100,
        nama: "JURNAL — NON SINTA",
        aktif: true,
      },
      {
        id: "kp-02",
        nama_kategori: "JURNAL",
        tingkatan: "SINTA 6",
        point: 175,
        nama: "JURNAL — SINTA 6",
        aktif: true,
      },
      {
        id: "kp-03",
        nama_kategori: "JURNAL",
        tingkatan: "SINTA 5",
        point: 250,
        nama: "JURNAL — SINTA 5",
        aktif: true,
      },
      {
        id: "kp-04",
        nama_kategori: "JURNAL",
        tingkatan: "SINTA 4",
        point: 375,
        nama: "JURNAL — SINTA 4",
        aktif: true,
      },
      {
        id: "kp-05",
        nama_kategori: "JURNAL",
        tingkatan: "SINTA 3",
        point: 500,
        nama: "JURNAL — SINTA 3",
        aktif: true,
      },
      {
        id: "kp-06",
        nama_kategori: "JURNAL",
        tingkatan: "SINTA 2",
        point: 650,
        nama: "JURNAL — SINTA 2",
        aktif: true,
      },
      {
        id: "kp-07",
        nama_kategori: "BUKU",
        tingkatan: "NON-ISBN",
        point: 100,
        nama: "BUKU — NON-ISBN",
        aktif: true,
      },
      {
        id: "kp-08",
        nama_kategori: "BUKU",
        tingkatan: "BER-ISBN",
        point: 500,
        nama: "BUKU — BER-ISBN",
        aktif: true,
      },
      {
        id: "kp-09",
        nama_kategori: "PROSIDING",
        tingkatan: "INTERNASIONAL",
        point: 500,
        nama: "PROSIDING — INTERNASIONAL",
        aktif: true,
      },
    ],
    jenisPublikasi: [
      { id: "jp-01", nama: "Jurnal internasional", aktif: true },
      { id: "jp-02", nama: "Jurnal nasional", aktif: true },
      { id: "jp-03", nama: "Prosiding", aktif: true },
      { id: "jp-04", nama: "Buku referensi", aktif: true },
      { id: "jp-05", nama: "Book chapter", aktif: true },
    ],
    kategoriCapaian: [
      { id: "kc-01", nama: "Publikasi Ilmiah", aktif: true },
      { id: "kc-02", nama: "Buku", aktif: true },
      { id: "kc-03", nama: "Luaran Tambahan", aktif: true },
    ],
    kategoriHki: [
      { id: "kh-01", nama: "Hak Cipta", aktif: true },
      { id: "kh-02", nama: "Paten", aktif: true },
      { id: "kh-03", nama: "Paten Sederhana", aktif: true },
      { id: "kh-04", nama: "Merek", aktif: true },
      { id: "kh-05", nama: "Desain Industri", aktif: true },
    ],
    jenisHki: [
      { id: "jh-01", nama: "Hak Cipta", kategori: "Hak Cipta", aktif: true },
      { id: "jh-02", nama: "Paten", kategori: "Paten", aktif: true },
      {
        id: "jh-03",
        nama: "Paten Sederhana",
        kategori: "Paten Sederhana",
        aktif: true,
      },
      { id: "jh-04", nama: "Merek", kategori: "Merek", aktif: true },
      {
        id: "jh-05",
        nama: "Desain Industri",
        kategori: "Desain Industri",
        aktif: true,
      },
    ],
    referensiDosen: [
      {
        user_id: "usr-dosen-01",
        nama_lengkap: "Fitrah Satrya Fajar Kusumah, M.Kom.",
        nidn: "0412058901",
        prodi: "Prodi Teknik Informatika",
        afiliasi: "Universitas Ibn Khaldun Bogor",
      },
      {
        user_id: "usr-rev-01",
        nama_lengkap: "Dr. H. Ahmad Fauzi, M.Si.",
        nidn: "0408037802",
        prodi: "Prodi Manajemen Pendidikan Islam",
        afiliasi: "Universitas Ibn Khaldun Bogor",
      },
      {
        user_id: "usr-dosen-02",
        nama_lengkap: "Dr. Rina Marlina, M.Pd.",
        nidn: "0419078103",
        prodi: "Prodi Pendidikan Bahasa Inggris",
        afiliasi: "Universitas Ibn Khaldun Bogor",
      },
      {
        user_id: "usr-dosen-03",
        nama_lengkap: "Dedi Kurniawan, M.T.",
        nidn: "0425028604",
        prodi: "Prodi Teknik Sipil",
        afiliasi: "Universitas Ibn Khaldun Bogor",
      },
      {
        user_id: "usr-dosen-04",
        nama_lengkap: "Siti Aminah, M.E.I.",
        nidn: "0403119002",
        prodi: "Prodi Ekonomi Syariah",
        afiliasi: "Universitas Ibn Khaldun Bogor",
      },
    ],
    referensiMahasiswa: [
      {
        user_id: "usr-mhs-01",
        nama_lengkap: "Zahra Aulia",
        npm: "211106041234",
        prodi: "Prodi Teknik Informatika",
        afiliasi: "Universitas Ibn Khaldun Bogor",
      },
      {
        user_id: "usr-mhs-02",
        nama_lengkap: "Muhammad Rizky Pratama",
        npm: "221106041087",
        prodi: "Prodi Teknik Informatika",
        afiliasi: "Universitas Ibn Khaldun Bogor",
      },
      {
        user_id: "usr-mhs-03",
        nama_lengkap: "Nabila Putri Azzahra",
        npm: "221105010412",
        prodi: "Prodi Ekonomi Syariah",
        afiliasi: "Universitas Ibn Khaldun Bogor",
      },
      {
        user_id: "usr-mhs-04",
        nama_lengkap: "Fajar Ramadhan",
        npm: "231106020198",
        prodi: "Prodi Teknik Mesin",
        afiliasi: "Universitas Ibn Khaldun Bogor",
      },
    ],
  };
}

function createSeedKolaboratorExternal() {
  return [
    {
      id: "ext-001",
      nama: "Prof. Dr. Hendra Wijaya",
      instansi: "Institut Pertanian Bogor (IPB University)",
      negara: "Indonesia",
      nik: "3271051204720001",
      email: "hendra.wijaya@apps.ipb.ac.id",
      no_hp: "081290118821",
      alamat: "Jl. Raya Dramaga Kampus IPB, Bogor",
      rt: "002",
      rw: "005",
      kode_pos: "16680",
    },
    {
      id: "ext-002",
      nama: "Dr. Nurul Huda Rahman",
      instansi: "Universiti Kebangsaan Malaysia (UKM)",
      negara: "Malaysia",
      nik: "9004121054210002",
      email: "nurulhuda@ukm.edu.my",
      no_hp: "0128840192",
      alamat: "43600 Bangi, Selangor",
      rt: "001",
      rw: "001",
      kode_pos: "43600",
    },
    {
      id: "ext-003",
      nama: "Ir. Bagus Santoso, M.Sc.",
      instansi: "Badan Riset dan Inovasi Nasional (BRIN)",
      negara: "Indonesia",
      nik: "3174082108850004",
      email: "bagus.santoso@brin.go.id",
      no_hp: "081384712290",
      alamat: "Kawasan Sains Teknologi Soekarno, Cibinong",
      rt: "004",
      rw: "002",
      kode_pos: "16911",
    },
  ];
}

function readMasterStore() {
  const seed = createSeedMasterData();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MASTER_DATA);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.MASTER_DATA, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    const merged = { ...seed, ...parsed };

    // Sinkronisasi daftar Jenis Dokumen bawaan lama ke daftar baru jika belum dikustomisasi
    const legacyNames = [
      "Proposal Penelitian",
      "Laporan Kemajuan",
      "Laporan Akhir",
      "SK Penugasan",
      "Artikel Terbit",
      "Sertifikat HKI",
      "Surat Pernyataan Keaslian",
    ];
    if (
      Array.isArray(merged.jenisDokumen) &&
      merged.jenisDokumen.length === legacyNames.length &&
      merged.jenisDokumen.every((item, idx) => item?.nama === legacyNames[idx])
    ) {
      merged.jenisDokumen = seed.jenisDokumen;
      localStorage.setItem(STORAGE_KEYS.MASTER_DATA, JSON.stringify(merged));
    }

    // Sinkronisasi daftar Kategori Publikasi bawaan lama ke struktur terbaru (NON SINTA, SINTA 2-6, NON-ISBN, BER-ISBN, INTERNASIONAL)
    const legacyKategoriNames = [
      "Jurnal Internasional Bereputasi",
      "Jurnal Nasional Terakreditasi (Sinta 1–6)",
      "Prosiding Internasional",
      "Buku Referensi",
      "(none)",
    ];
    const hasLegacyV1 =
      Array.isArray(merged.kategoriPublikasi) &&
      merged.kategoriPublikasi.length === legacyKategoriNames.length &&
      merged.kategoriPublikasi.every(
        (item, idx) => item?.nama === legacyKategoriNames[idx]
      );
    const hasLegacyV2 =
      Array.isArray(merged.kategoriPublikasi) &&
      merged.kategoriPublikasi.some(
        (item) =>
          item?.id === "kp-01" &&
          item?.tingkatan === "Jurnal Internasional Bereputasi (Scopus Q1–Q2)"
      );
    if (hasLegacyV1 || hasLegacyV2) {
      merged.kategoriPublikasi = seed.kategoriPublikasi;
      localStorage.setItem(STORAGE_KEYS.MASTER_DATA, JSON.stringify(merged));
    }

    return merged;
  } catch {
    return seed;
  }
}

function saveMasterStore(data) {
  localStorage.setItem(STORAGE_KEYS.MASTER_DATA, JSON.stringify(data));
}

function readKolabExternalStore() {
  const seed = createSeedKolaboratorExternal();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.KOLAB_EXTERNAL);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.KOLAB_EXTERNAL, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : seed;
  } catch {
    return seed;
  }
}

function saveKolabExternalStore(list) {
  localStorage.setItem(STORAGE_KEYS.KOLAB_EXTERNAL, JSON.stringify(list));
}

export function getMasterData() {
  return readMasterStore();
}

export function getKelompokBidang() {
  return readMasterStore().kelompokBidang;
}

export function getSkimKegiatan() {
  return readMasterStore().skimKegiatan;
}

export function getJenisDokumen() {
  return readMasterStore().jenisDokumen;
}

export function getKategoriPublikasi() {
  return readMasterStore().kategoriPublikasi;
}

export function getJenisPublikasi() {
  return readMasterStore().jenisPublikasi;
}

export function getKategoriCapaian() {
  return readMasterStore().kategoriCapaian;
}

export function getKategoriHki() {
  return readMasterStore().kategoriHki;
}

export function getJenisHki() {
  return readMasterStore().jenisHki;
}

export function getReferensiDosen() {
  return readMasterStore().referensiDosen;
}

export function getReferensiMahasiswa() {
  return readMasterStore().referensiMahasiswa;
}

export function updateMasterList(sectionKey, nextList) {
  const store = readMasterStore();
  store[sectionKey] = nextList;
  saveMasterStore(store);
  return nextList;
}

export function listKolaboratorExternal() {
  return readKolabExternalStore();
}

export function searchKolaboratorExternal(keyword = "") {
  const list = readKolabExternalStore();
  const q = String(keyword || "").trim().toLowerCase();
  if (!q) return list;

  return list.filter(
    (item) =>
      String(item.nama || "").toLowerCase().includes(q) ||
      String(item.instansi || "").toLowerCase().includes(q) ||
      String(item.negara || "").toLowerCase().includes(q) ||
      String(item.nik || "").toLowerCase().includes(q)
  );
}

function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

/**
 * Menambahkan kolaborator eksternal baru ke localStorage.
 * - Menolak jika `nik` persis sama (`DUPLICATE_NIK`).
 * - Mendeteksi kemiripan `nama` + `negara` kecuali `options.force === true` (`SIMILAR_COLLABORATOR`).
 */
export function createKolaboratorExternal(data, options = {}) {
  const list = readKolabExternalStore();

  const nama = String(data?.nama || "").trim();
  const instansi = String(data?.instansi || "").trim();
  const negara = String(data?.negara || "Indonesia").trim();
  const nik = String(data?.nik || "").replace(/\D/g, "");

  if (!nama || !instansi || !nik) {
    const err = new Error("Nama lengkap, instansi/afiliasi, dan NIK wajib diisi.");
    err.code = "VALIDATION_ERROR";
    throw err;
  }

  const duplicateNik = list.find(
    (item) => String(item.nik || "").replace(/\D/g, "") === nik
  );
  if (duplicateNik) {
    const err = new Error(
      `NIK ${nik} sudah terdaftar atas nama ${duplicateNik.nama} (${duplicateNik.instansi}).`
    );
    err.code = "DUPLICATE_NIK";
    err.existing = duplicateNik;
    throw err;
  }

  const normNama = normalizeText(nama);
  const normNegara = normalizeText(negara);
  const similar = list.find((item) => {
    const itemNama = normalizeText(item.nama);
    const itemNegara = normalizeText(item.negara || "Indonesia");
    const sameCountry = itemNegara === normNegara;
    const nameMatch =
      itemNama === normNama ||
      itemNama.includes(normNama) ||
      normNama.includes(itemNama);
    return sameCountry && nameMatch;
  });

  if (similar && !options.force) {
    const err = new Error(
      `Ditemukan kolaborator mirip: ${similar.nama} — ${similar.instansi} (${similar.negara}).`
    );
    err.code = "SIMILAR_COLLABORATOR";
    err.existing = similar;
    throw err;
  }

  const newEntry = {
    id: `ext-${Date.now()}`,
    nama,
    instansi,
    negara,
    nik,
    jenkel:
      data?.jenkel === "Perempuan" || data?.jenkel === "P"
        ? "P"
        : data?.jenkel
        ? "L"
        : "",
    tempat_lahir: String(data?.tempat_lahir || "").trim(),
    tanggal_lahir: String(data?.tanggal_lahir || "").trim(),
    email: String(data?.email || "").trim(),
    no_hp: String(data?.no_hp || "").replace(/\D/g, ""),
    jalan: String(data?.jalan || data?.alamat || "").trim(),
    alamat: String(data?.jalan || data?.alamat || "").trim(),
    rt: String(data?.rt || "").replace(/\D/g, ""),
    rw: String(data?.rw || "").replace(/\D/g, ""),
    desa_kelurahan: String(data?.desa_kelurahan || "").trim(),
    kota_kabupaten: String(data?.kota_kabupaten || "").trim(),
    provinsi: String(data?.provinsi || "").trim(),
    kode_pos: String(data?.kode_pos || "").replace(/\D/g, ""),
  };

  const next = [newEntry, ...list];
  saveKolabExternalStore(next);
  return newEntry;
}
