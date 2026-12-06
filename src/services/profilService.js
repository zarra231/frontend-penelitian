import { ROLES } from "../config/roles";
import { STORAGE_KEYS } from "../config/constants";
import { updateAccountName } from "./authService";

function buildDefaultProfiles() {
  return {
    "usr-dosen-01": {
      pribadi: {
        nama_lengkap: "Fitrah Satrya Fajar Kusumah, M.Kom.",
        gelar_depan: "",
        gelar_belakang: "M.Kom.",
        jenis_kelamin: "Laki-laki",
        tempat_lahir: "Bogor",
        tanggal_lahir: "1989-05-12",
        agama: "Islam",
        status_pernikahan: "Menikah",
        unit_kerja: "Prodi Teknik Informatika",
        fakultas: "Fakultas Teknik dan Sains",
        jabatan_akademik_ringkas: "Lektor — Teknik Informatika",
        bio_singkat:
          "Dosen tetap Program Studi Teknik Informatika Universitas Ibn Khaldun Bogor dengan fokus riset Sistem Informasi Akademik, Rekayasa Perangkat Lunak, dan Data Mining.",
        foto_url: "",
      },
      kependudukan: {
        nik: "3271041205890003",
        no_kk: "3271041802160011",
        kewarganegaraan: "Indonesia (WNI)",
      },
      alamatKontak: {
        alamat: "Jl. Sholeh Iskandar No. 48, Kebon Pedes",
        rt_rw: "003/007",
        kelurahan: "Kebon Pedes",
        kecamatan: "Tanah Sareal",
        kota_kabupaten: "Kota Bogor",
        provinsi: "Jawa Barat",
        kode_pos: "16162",
        no_hp: "0812-8490-5512",
        email_pribadi: "fitrah.kusumah@gmail.com",
      },
      keluarga: {
        status_perkawinan: "Sudah Menikah",
        nama_pasangan: "Freza",
        nip_pasangan: "410100267",
        pekerjaan_pasangan: "Dosen",
        terhitung_mulai_tgl_pns_pasangan: "2 Februari 2024",
      },
      lainya: {
        ttd_url: "",
        ttd_nama: "",
        foto_narasumber_url: "",
        foto_narasumber_nama: "",
      },
      kepangkatan: [
        {
          id: "pkt-001",
          pangkat: "Penata Muda Tk. I",
          golongan_ruang: "III/b",
          nomor_sk: "114/SK/YPIKA/VII/2018",
          tanggal_sk: "2018-07-10",
          tmt_pangkat: "2018-08-01",
          pejabat_penetap: "Ketua Pengurus Yayasan Pendidikan Islam Ibn Khaldun",
          masa_kerja_tahun: 3,
          masa_kerja_bulan: 4,
          file_sk_nama: "SK_Pangkat_IIIb_2018.pdf",
          keterangan: "Penyesuaian pangkat awal dosen tetap yayasan.",
        },
        {
          id: "pkt-002",
          pangkat: "Penata",
          golongan_ruang: "III/c",
          nomor_sk: "249/SK/YPIKA/IX/2022",
          tanggal_sk: "2022-09-12",
          tmt_pangkat: "2022-10-01",
          pejabat_penetap: "Ketua Pengurus Yayasan Pendidikan Islam Ibn Khaldun",
          masa_kerja_tahun: 7,
          masa_kerja_bulan: 6,
          file_sk_nama: "SK_Pangkat_IIIc_2022.pdf",
          keterangan: "Kenaikan pangkat reguler setelah pengangkatan Lektor.",
        },
      ],
      jabatanFungsional: [
        {
          id: "jaf-001",
          jabatan_fungsional: "Asisten Ahli",
          angka_kredit: "150",
          nomor_sk: "0921/K4/KP/2019",
          tanggal_sk: "2019-03-14",
          tmt_jabatan: "2019-04-01",
          pejabat_penetap: "Kepala LLDIKTI Wilayah IV Jawa Barat & Banten",
          file_sk_nama: "SK_Jabfung_AsistenAhli_2019.pdf",
          keterangan: "Pengangkatan jabatan fungsional pertama bidang Ilmu Komputer.",
        },
        {
          id: "jaf-002",
          jabatan_fungsional: "Lektor",
          angka_kredit: "200",
          nomor_sk: "3108/LL4/KP/2022",
          tanggal_sk: "2022-08-05",
          tmt_jabatan: "2022-09-01",
          pejabat_penetap: "Kepala LLDIKTI Wilayah IV Jawa Barat & Banten",
          file_sk_nama: "SK_Jabfung_Lektor200_2022.pdf",
          keterangan: "Kenaikan jabatan fungsional Lektor 200 AK.",
        },
      ],
    },

    "usr-mhs-01": {
      pribadi: {
        nama_lengkap: "Zahra Aulia",
        gelar_depan: "",
        gelar_belakang: "",
        jenis_kelamin: "Perempuan",
        tempat_lahir: "Bogor",
        tanggal_lahir: "2003-08-19",
        agama: "Islam",
        status_pernikahan: "Belum Menikah",
        unit_kerja: "Prodi Teknik Informatika",
        fakultas: "Fakultas Teknik dan Sains",
        jabatan_akademik_ringkas: "Mahasiswa Aktif — Semester 8",
        bio_singkat:
          "Mahasiswa tingkat akhir Program Studi Teknik Informatika UIKA Bogor yang aktif sebagai asisten riset di laboratorium Sistem Cerdas.",
        foto_url: "",
      },
      kependudukan: {
        nik: "3201025908030007",
        no_kk: "3201021409080021",
        kewarganegaraan: "Indonesia (WNI)",
      },
      alamatKontak: {
        alamat: "Jl. Raya Dramaga KM 7 No. 22, Margajaya",
        rt_rw: "002/004",
        kelurahan: "Margajaya",
        kecamatan: "Dramaga",
        kota_kabupaten: "Kabupaten Bogor",
        provinsi: "Jawa Barat",
        kode_pos: "16680",
        no_hp: "0857-7120-4489",
        email_pribadi: "zahra.aulia@gmail.com",
      },
      keluarga: {
        status_perkawinan: "Belum Menikah",
        nama_pasangan: "-",
        nip_pasangan: "-",
        pekerjaan_pasangan: "-",
        terhitung_mulai_tgl_pns_pasangan: "-",
      },
      wali: {
        nama_wali: "Hendra Gunawan",
        no_telp_wali: "0812-9044-6120",
        alamat_wali: "Jl. Raya Dramaga KM 7 No. 22, Dramaga, Kabupaten Bogor",
      },
      lainya: {
        pekerjaan: "Asisten Riset Laboratorium Sistem Cerdas",
        alamat_pekerjaan:
          "Kampus UIKA Jl. KH. Sholeh Iskandar KM 2, Kota Bogor",
        ttd_url: "",
        ttd_nama: "",
        foto_narasumber_url: "",
        foto_narasumber_nama: "",
      },
      kepangkatan: [],
      jabatanFungsional: [],
    },

    "usr-rev-01": {
      pribadi: {
        nama_lengkap: "Dr. H. Ahmad Fauzi, M.Si.",
        gelar_depan: "Dr. H.",
        gelar_belakang: "M.Si.",
        jenis_kelamin: "Laki-laki",
        tempat_lahir: "Bandung",
        tanggal_lahir: "1978-03-08",
        agama: "Islam",
        status_pernikahan: "Menikah",
        unit_kerja: "Komite Penilai LPPM",
        fakultas: "Lembaga Penelitian dan Pengabdian kepada Masyarakat",
        jabatan_akademik_ringkas: "Lektor Kepala — Komite Reviewer LPPM",
        bio_singkat:
          "Reviewer internal LPPM UIKA Bogor untuk penilaian kelayakan usulan penelitian, publikasi ilmiah terindeks, dan kekayaan intelektual dosen maupun mahasiswa.",
        foto_url: "",
      },
      kependudukan: {
        nik: "3271010803780005",
        no_kk: "3271012206050008",
        kewarganegaraan: "Indonesia (WNI)",
        npwp: "24.618.902.1-404.000",
        no_bpjs_kesehatan: "0001120498712",
        no_bpjs_ketenagakerjaan: "120049812394",
        status_domisili: "Penduduk Tetap Kota Bogor",
      },
      alamatKontak: {
        alamat_ktp: "Jl. Pajajaran Indah V No. 19, Baranangsiang",
        rt_rw: "004/009",
        kelurahan: "Baranangsiang",
        kecamatan: "Bogor Timur",
        kota_kabupaten: "Kota Bogor",
        provinsi: "Jawa Barat",
        kode_pos: "16143",
        alamat_domisili: "Jl. Pajajaran Indah V No. 19, Bogor Timur, Kota Bogor",
        no_hp: "0811-1182-7740",
        no_telepon: "(0251) 8319420",
        email_institusi: "ahmad.fauzi@gmail.com",
        email_pribadi: "ahmad.fauzi@gmail.com",
      },
      keluarga: {
        nama_ayah: "H. Abdullah Syarif",
        pekerjaan_ayah: "Pensiunan Dosen",
        nama_ibu: "Hj. Aminah",
        pekerjaan_ibu: "Ibu Rumah Tangga",
        status_hubungan: "Menikah",
        nama_pasangan: "Dr. Rina Marlina, M.Pd.",
        pekerjaan_pasangan: "Dosen",
        jumlah_anak: "3",
        kontak_darurat_nama: "Dr. Rina Marlina, M.Pd.",
        kontak_darurat_hubungan: "Istri",
        kontak_darurat_hp: "0811-1192-3310",
      },
      lainya: {},
      kepangkatan: [],
      jabatanFungsional: [],
    },

    "usr-adm-01": {
      pribadi: {
        nama_lengkap: "Staf Sekretariat LPPM UIKA",
        gelar_depan: "",
        gelar_belakang: "",
        jenis_kelamin: "Laki-laki",
        tempat_lahir: "Bogor",
        tanggal_lahir: "1990-04-15",
        agama: "Islam",
        status_pernikahan: "Menikah",
        unit_kerja: "Unit LPPM UIKA Bogor",
        fakultas: "Lembaga Penelitian dan Pengabdian kepada Masyarakat",
        jabatan_akademik_ringkas: "Administrator Sistem LPPM",
        bio_singkat:
          "Pengelola administrasi data master, monitoring luaran penelitian, publikasi karya, HKI, dan konfigurasi sistem SIPEN UIKA Bogor.",
        foto_url: "",
      },
      kependudukan: {
        nik: "3271051504900002",
        no_kk: "3271050911170006",
        kewarganegaraan: "Indonesia (WNI)",
        npwp: "62.104.882.9-404.000",
        no_bpjs_kesehatan: "0001928475102",
        no_bpjs_ketenagakerjaan: "180194827103",
        status_domisili: "Penduduk Tetap Kota Bogor",
      },
      alamatKontak: {
        alamat_ktp: "Jl. KS Tubun No. 12, Kedung Halang",
        rt_rw: "001/005",
        kelurahan: "Kedung Halang",
        kecamatan: "Bogor Utara",
        kota_kabupaten: "Kota Bogor",
        provinsi: "Jawa Barat",
        kode_pos: "16158",
        alamat_domisili: "Gedung LPPM Lt. 2, Kampus UIKA Jl. KH. Sholeh Iskandar KM 2, Kota Bogor",
        no_hp: "0813-1140-9002",
        no_telepon: "(0251) 8356884",
        email_institusi: "admin.lppm@gmail.com",
        email_pribadi: "admin.lppm@gmail.com",
      },
      keluarga: {
        nama_ayah: "M. Ridwan",
        pekerjaan_ayah: "Wiraswasta",
        nama_ibu: "Halimah",
        pekerjaan_ibu: "Ibu Rumah Tangga",
        status_hubungan: "Menikah",
        nama_pasangan: "Dian Anggraini, S.E.",
        pekerjaan_pasangan: "Karyawan Swasta",
        jumlah_anak: "1",
        kontak_darurat_nama: "Dian Anggraini",
        kontak_darurat_hubungan: "Istri",
        kontak_darurat_hp: "0813-1140-9003",
      },
      lainya: {},
      kepangkatan: [],
      jabatanFungsional: [],
    },
  };
}

function readAllProfiles() {
  const defaults = buildDefaultProfiles();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(defaults));
      return defaults;
    }
    const parsed = JSON.parse(raw);
    const merged = { ...defaults, ...parsed };

    // Sinkronkan data bawaan lama usr-dosen-01 & usr-mhs-01 ke struktur terbaru profilService.js
    let changed = false;
    const dosen = merged["usr-dosen-01"];
    if (dosen) {
      if (dosen.keluarga?.nama_ayah && !dosen.keluarga?.status_perkawinan) {
        dosen.keluarga = defaults["usr-dosen-01"].keluarga;
        changed = true;
      }
      if (dosen.alamatKontak?.alamat_ktp && !dosen.alamatKontak?.alamat) {
        dosen.alamatKontak = defaults["usr-dosen-01"].alamatKontak;
        changed = true;
      }
      if (dosen.lainya?.homebase && dosen.lainya?.ttd_url === undefined) {
        dosen.lainya = defaults["usr-dosen-01"].lainya;
        changed = true;
      }
    }

    const mhs = merged["usr-mhs-01"];
    if (mhs) {
      if (mhs.keluarga?.nama_ayah && !mhs.keluarga?.status_perkawinan) {
        mhs.keluarga = defaults["usr-mhs-01"].keluarga;
        changed = true;
      }
      if (mhs.alamatKontak?.alamat_ktp && !mhs.alamatKontak?.alamat) {
        mhs.alamatKontak = defaults["usr-mhs-01"].alamatKontak;
        changed = true;
      }
      if (mhs.wali?.hubungan_wali && !mhs.wali?.no_telp_wali) {
        mhs.wali = defaults["usr-mhs-01"].wali;
        changed = true;
      }
      if (mhs.lainya?.angkatan && mhs.lainya?.pekerjaan === undefined) {
        mhs.lainya = defaults["usr-mhs-01"].lainya;
        changed = true;
      }
      if (
        mhs.alamatKontak?.email_pribadi === "zahra@gmail.com" ||
        mhs.alamatKontak?.email_pribadi === "zahra.aulia@student.uika-bogor.ac.id"
      ) {
        mhs.alamatKontak.email_pribadi = "zahra.aulia@gmail.com";
        changed = true;
      }
    }

    if (
      dosen?.alamatKontak?.email_pribadi === "fitrah.kusumah@uika-bogor.ac.id"
    ) {
      dosen.alamatKontak.email_pribadi = "fitrah.kusumah@gmail.com";
      changed = true;
    }

    const rev = merged["usr-rev-01"];
    if (rev?.alamatKontak) {
      if (rev.alamatKontak.email_institusi === "ahmad.fauzi@uika-bogor.ac.id") {
        rev.alamatKontak.email_institusi = "ahmad.fauzi@gmail.com";
        changed = true;
      }
      if (rev.alamatKontak.email_pribadi === "ahmadfauzi.riset@gmail.com") {
        rev.alamatKontak.email_pribadi = "ahmad.fauzi@gmail.com";
        changed = true;
      }
    }

    const adm = merged["usr-adm-01"];
    if (adm?.alamatKontak) {
      if (adm.alamatKontak.email_institusi === "admin.lppm@uika-bogor.ac.id") {
        adm.alamatKontak.email_institusi = "admin.lppm@gmail.com";
        changed = true;
      }
      if (adm.alamatKontak.email_pribadi === "sekretariat.lppm.uika@gmail.com") {
        adm.alamatKontak.email_pribadi = "admin.lppm@gmail.com";
        changed = true;
      }
    }

    if (changed) {
      localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(merged));
    }

    return merged;
  } catch {
    return defaults;
  }
}

function saveAllProfiles(profiles) {
  localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
}

function createEmptyProfile(user) {
  return {
    pribadi: {
      nama_lengkap: user?.nama || "",
      gelar_depan: "",
      gelar_belakang: "",
      jenis_kelamin: "",
      tempat_lahir: "",
      tanggal_lahir: "",
      agama: "Islam",
      status_pernikahan: "",
      unit_kerja: user?.unit || "",
      fakultas: user?.fakultas || "",
      jabatan_akademik_ringkas: "",
      bio_singkat: "",
      foto_url: "",
    },
    kependudukan: {
      nik: "",
      no_kk: "",
      kewarganegaraan: "Indonesia (WNI)",
    },
    alamatKontak: {
      alamat: "",
      rt_rw: "",
      kelurahan: "",
      kecamatan: "",
      kota_kabupaten: "",
      provinsi: "",
      kode_pos: "",
      no_hp: "",
      email_pribadi: user?.email || "",
    },
    keluarga: {
      status_perkawinan: "",
      nama_pasangan: "",
      nip_pasangan: "",
      pekerjaan_pasangan: "",
      terhitung_mulai_tgl_pns_pasangan: "",
    },
    wali: {
      nama_wali: "",
      no_telp_wali: "",
      alamat_wali: "",
    },
    lainya: {
      pekerjaan: "",
      alamat_pekerjaan: "",
      ttd_url: "",
      ttd_nama: "",
      foto_narasumber_url: "",
      foto_narasumber_nama: "",
    },
    kepangkatan: [],
    jabatanFungsional: [],
  };
}

export function getProfile(user) {
  if (!user?.user_id) return null;
  const all = readAllProfiles();
  if (!all[user.user_id]) {
    all[user.user_id] = createEmptyProfile(user);
    saveAllProfiles(all);
  }
  return all[user.user_id];
}

export function updateProfileSection(user, sectionKey, data) {
  const all = readAllProfiles();
  const current = all[user.user_id] || createEmptyProfile(user);
  const updatedSection = {
    ...(current[sectionKey] || {}),
    ...data,
  };
  const nextProfile = {
    ...current,
    [sectionKey]: updatedSection,
  };
  all[user.user_id] = nextProfile;
  saveAllProfiles(all);

  if (sectionKey === "pribadi" && data?.nama_lengkap) {
    updateAccountName(user.user_id, data.nama_lengkap);
  }

  return nextProfile;
}

export function updateProfilePhoto(user, fotoUrl) {
  return updateProfileSection(user, "pribadi", { foto_url: fotoUrl || "" });
}

export function syncProfileInstitutionalEmail(user, newEmail) {
  if (!user?.user_id) return null;
  return updateProfileSection(user, "alamatKontak", {
    email_institusi: newEmail,
    email_pribadi: newEmail,
  });
}

// CRUD Kepangkatan (Khusus Dosen)
export function listKepangkatan(user) {
  const profile = getProfile(user);
  return profile?.kepangkatan || [];
}

export function getKepangkatanById(user, id) {
  return listKepangkatan(user).find((item) => item.id === id) || null;
}

export function createKepangkatan(user, payload) {
  const all = readAllProfiles();
  const current = all[user.user_id] || createEmptyProfile(user);
  const newItem = {
    ...payload,
    id: `pkt-${Date.now()}`,
  };
  current.kepangkatan = [newItem, ...(current.kepangkatan || [])];
  all[user.user_id] = current;
  saveAllProfiles(all);
  return newItem;
}

export function updateKepangkatan(user, id, payload) {
  const all = readAllProfiles();
  const current = all[user.user_id] || createEmptyProfile(user);
  current.kepangkatan = (current.kepangkatan || []).map((item) =>
    item.id === id ? { ...item, ...payload, id } : item
  );
  all[user.user_id] = current;
  saveAllProfiles(all);
  return current.kepangkatan.find((item) => item.id === id) || null;
}

export function deleteKepangkatan(user, id) {
  const all = readAllProfiles();
  const current = all[user.user_id] || createEmptyProfile(user);
  current.kepangkatan = (current.kepangkatan || []).filter(
    (item) => item.id !== id
  );
  all[user.user_id] = current;
  saveAllProfiles(all);
  return true;
}

// CRUD Jabatan Fungsional (Khusus Dosen)
export function listJabfung(user) {
  const profile = getProfile(user);
  return profile?.jabatanFungsional || [];
}

export function getJabfungById(user, id) {
  return listJabfung(user).find((item) => item.id === id) || null;
}

export function createJabfung(user, payload) {
  const all = readAllProfiles();
  const current = all[user.user_id] || createEmptyProfile(user);
  const newItem = {
    ...payload,
    id: `jaf-${Date.now()}`,
  };
  current.jabatanFungsional = [newItem, ...(current.jabatanFungsional || [])];
  all[user.user_id] = current;
  saveAllProfiles(all);
  return newItem;
}

export function updateJabfung(user, id, payload) {
  const all = readAllProfiles();
  const current = all[user.user_id] || createEmptyProfile(user);
  current.jabatanFungsional = (current.jabatanFungsional || []).map((item) =>
    item.id === id ? { ...item, ...payload, id } : item
  );
  all[user.user_id] = current;
  saveAllProfiles(all);
  return current.jabatanFungsional.find((item) => item.id === id) || null;
}

export function deleteJabfung(user, id) {
  const all = readAllProfiles();
  const current = all[user.user_id] || createEmptyProfile(user);
  current.jabatanFungsional = (current.jabatanFungsional || []).filter(
    (item) => item.id !== id
  );
  all[user.user_id] = current;
  saveAllProfiles(all);
  return true;
}

export function getProfileCompletion(user) {
  const profile = getProfile(user);
  if (!profile) {
    return { percentage: 0, sections: [] };
  }

  const hasContent = (obj, keys) =>
    keys.every((k) => {
      const val = obj?.[k];
      return val !== undefined && val !== null && String(val).trim() !== "";
    });

  const checks = [
    {
      key: "pribadi",
      label: "Data Pribadi",
      complete: hasContent(profile.pribadi, ["nama_lengkap", "tempat_lahir", "tanggal_lahir", "jenis_kelamin"]),
    },
    {
      key: "kependudukan",
      label: "Kependudukan",
      complete:
        hasContent(profile.kependudukan, ["nik", "kewarganegaraan"]) &&
        Boolean(
          String(
            profile.kependudukan?.agama || profile.pribadi?.agama || ""
          ).trim()
        ),
    },
    {
      key: "alamatKontak",
      label: "Alamat & Kontak",
      complete:
        Boolean(
          String(
            profile.alamatKontak?.alamat ||
            profile.alamatKontak?.alamat_ktp ||
            ""
          ).trim()
        ) &&
        hasContent(profile.alamatKontak, ["kota_kabupaten", "no_hp"]),
    },
    {
      key: "keluarga",
      label: "Keluarga",
      complete: Boolean(
        String(
          profile.keluarga?.status_perkawinan ||
          profile.keluarga?.status_hubungan ||
          ""
        ).trim()
      ),
    },
  ];

  if (user.role === ROLES.MAHASISWA) {
    checks.push({
      key: "wali",
      label: "Data Wali",
      complete:
        hasContent(profile.wali, ["nama_wali", "alamat_wali"]) &&
        Boolean(
          String(
            profile.wali?.no_telp_wali || profile.wali?.no_hp_wali || ""
          ).trim()
        ),
    });
  }

  if (user.role === ROLES.DOSEN || user.role === ROLES.MAHASISWA) {
    checks.push({
      key: "lainya",
      label: "Data Lainnya",
      complete:
        user.role === ROLES.MAHASISWA
          ? hasContent(profile.lainya, ["pekerjaan", "alamat_pekerjaan"]) &&
          Boolean(
            profile.lainya?.ttd_url && profile.lainya?.foto_narasumber_url
          )
          : Boolean(
            profile.lainya?.ttd_url && profile.lainya?.foto_narasumber_url
          ),
    });
  }

  if (user.role === ROLES.DOSEN) {
    checks.push(
      {
        key: "kepangkatan",
        label: "Riwayat Kepangkatan",
        complete: (profile.kepangkatan || []).length > 0,
      },
      {
        key: "jabatanFungsional",
        label: "Jabatan Fungsional",
        complete: (profile.jabatanFungsional || []).length > 0,
      }
    );
  }

  const completedCount = checks.filter((item) => item.complete).length;
  const percentage = Math.round((completedCount / checks.length) * 100);

  return {
    percentage,
    completedCount,
    totalCount: checks.length,
    sections: checks,
  };
}
