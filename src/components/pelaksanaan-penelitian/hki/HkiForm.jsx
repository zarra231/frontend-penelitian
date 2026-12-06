import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import PageHeader from "../../layout/PageHeader";
import Card from "../../common/Card";
import Button from "../../common/Button";
import Combobox from "../../common/Combobox";
import UploadDokumenModal from "../../common/UploadDokumenModal";
import AnggotaTable from "../../common/AnggotaTable";
import ConfirmModal from "../../common/ConfirmModal";
import {
  DateInput,
  FormField,
  TextareaInput,
  TextInput,
} from "../../common/FormControls";
import { useAuth } from "../../../context/AuthContext";
import { useToast } from "../../../context/ToastContext";
import { getRecordPermissions } from "../../../config/permissions";
import {
  getJenisHki,
  getKategoriCapaian,
  getKategoriHki,
} from "../../../services/masterService";
import { getOpsiPenelitianForUser } from "../../../services/penelitianService";
import { create, getById, update } from "../../../services/hkiService";
import { RevisiBanner } from "../SharedPanels";

const HKI_PERAN_OPTIONS = ["Penulis", "Editor", "Penerjemah", "Penemu"];

export function getHkiFieldGroup(jenisHki) {
  const lower = String(jenisHki || "").trim().toLowerCase();
  if (lower.startsWith("paten")) {
    return "paten"; // Menampilkan: Nomor Paten & Pemberi Paten
  }
  if (lower === "karya sastra" || lower.includes("tidak dipublikasikan")) {
    return "naskah"; // Menampilkan: Penerbit, ISBN, Jumlah Halaman
  }
  return "penyelenggara"; // Default (Hak Cipta, Karya Seni, Karya Desain): Menampilkan Penyelenggara
}

function resolveJenisHkiValue(rawJenis, options = []) {
  const trimmed = String(rawJenis || "").trim();
  if (!trimmed) return "";
  const lower = trimmed.toLowerCase();
  const matched = options.find(
    (opt) => String(opt.value || "").toLowerCase() === lower
  );
  return matched ? matched.value : trimmed;
}

export default function HkiForm({ role, mode = "create" }) {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = mode === "edit";
  const base = `/${role}/pelaksanaan-penelitian/hki`;

  const penelitianOptions = useMemo(
    () => getOpsiPenelitianForUser(user),
    [user]
  );

  const [existingRecord, setExistingRecord] = useState(null);
  const [confirmReviseOpen, setConfirmReviseOpen] = useState(false);
  const [confirmEditOpen, setConfirmEditOpen] = useState(false);

  const [form, setForm] = useState({
    jenis_hki: "",
    kategori_capaian: "Luaran Tambahan",
    penelitian_terkait_id: "",
    penelitian_terkait_judul: "",
    judul_hki: "",
    tanggal_terbit: "",
    nomor_paten: "",
    pemberi_paten: "",
    penerbit: "",
    isbn: "",
    jumlah_halaman: "",
    tautan_eksternal: "",
    keterangan: "",
  });

  const [dokumen, setDokumen] = useState([]);
  const [anggota, setAnggota] = useState({
    dosen: [],
    mahasiswa: [],
    external: [],
  });

  const masterJenisOptions = useMemo(() => {
    const names = [
      ...(getKategoriHki() || []),
      ...(getJenisHki() || []),
    ]
      .filter((item) => item && item.aktif !== false && item.nama)
      .map((item) => String(item.nama).trim());

    return Array.from(new Set(names)).map((name) => ({
      value: name,
      label: name,
    }));
  }, []);

  const resolvedJenisOptions = useMemo(() => {
    if (
      !form.jenis_hki ||
      masterJenisOptions.some((o) => o.value === form.jenis_hki)
    ) {
      return masterJenisOptions;
    }
    return [
      { value: form.jenis_hki, label: form.jenis_hki },
      ...masterJenisOptions,
    ];
  }, [form.jenis_hki, masterJenisOptions]);

  const kategoriCapaianOptions = useMemo(() => {
    const names = [
      ...(getKategoriCapaian() || []),
      ...(getKategoriHki() || []),
    ]
      .filter((item) => item && item.aktif !== false && item.nama)
      .map((item) => String(item.nama).trim());

    const unique = Array.from(new Set(names));
    if (form.kategori_capaian && !unique.includes(form.kategori_capaian)) {
      unique.unshift(form.kategori_capaian);
    }
    return unique.map((name) => ({ label: name, value: name }));
  }, [form.kategori_capaian]);

  useEffect(() => {
    if (!isEdit || !id) return;
    const record = getById(id);
    if (!record) {
      toast.error("Data HKI tidak ditemukan.");
      navigate(base, { replace: true });
      return;
    }

    const perm = getRecordPermissions(record, user);
    if (!perm.canEdit) {
      toast.error(
        "Anda hanya dapat mengubah data HKI saat berstatus Proses atau Ditolak."
      );
      navigate(`${base}/detail/${id}`, { replace: true });
      return;
    }

    setExistingRecord(record);
    setForm({
      jenis_hki: resolveJenisHkiValue(record.jenis_hki, masterJenisOptions),
      kategori_capaian: record.kategori_capaian || "Luaran Tambahan",
      penelitian_terkait_id: record.penelitian_terkait_id || "",
      penelitian_terkait_judul: record.penelitian_terkait_judul || "",
      judul_hki: record.judul_hki || "",
      tanggal_terbit: record.tanggal_terbit || "",
      nomor_paten: record.nomor_paten || record.nomor_permohonan || "",
      pemberi_paten: record.pemberi_paten || "",
      penerbit: record.penerbit || "",
      isbn: record.isbn || "",
      jumlah_halaman:
        record.jumlah_halaman !== null && record.jumlah_halaman !== undefined
          ? String(record.jumlah_halaman)
          : "",
      tautan_eksternal: record.tautan_eksternal || "",
      keterangan: record.keterangan || "",
    });
    setDokumen(Array.isArray(record.dokumen) ? record.dokumen : []);
    setAnggota(record.anggota || { dosen: [], mahasiswa: [], external: [] });
  }, [isEdit, id, user, navigate, base, toast, masterJenisOptions]);

  const fieldGroup = getHkiFieldGroup(form.jenis_hki);

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const validatePayload = () => {
    if (!form.jenis_hki) {
      toast.error("Jenis HKI wajib dipilih.");
      return false;
    }
    if (!form.judul_hki.trim()) {
      toast.error("Judul Karya/Kegiatan wajib diisi.");
      return false;
    }
    if (!form.tanggal_terbit) {
      toast.error("Tanggal wajib diisi.");
      return false;
    }

    if (dokumen.length === 0) {
      toast.error(
        "Minimal harus melampirkan 1 dokumen pendukung (klik Unggah Dokumen Baru)."
      );
      return false;
    }

    const allAuthors = [
      ...(anggota.dosen || []).filter((i) => i.user_id),
      ...(anggota.mahasiswa || []).filter((i) => i.user_id),
      ...(anggota.external || []).filter((i) => i.external_id || i.nama),
    ];

    if (allAuthors.length === 0) {
      toast.error(
        "Minimal harus terdapat 1 penulis / inventor (Dosen, Mahasiswa, atau Kolaborator External)."
      );
      return false;
    }

    const correspondCount = allAuthors.filter((a) =>
      Boolean(a.is_corresponding)
    ).length;
    if (correspondCount > 1) {
      toast.error("Hanya boleh memilih maksimal 1 Corresponding Author.");
      return false;
    }

    return true;
  };

  const buildPayload = () => {
    const isPaten = fieldGroup === "paten";
    const isNaskah = fieldGroup === "naskah";

    return {
      jenis_hki: form.jenis_hki,
      kategori_hki: form.jenis_hki,
      kategori_capaian: form.kategori_capaian || "",
      penelitian_terkait_id: form.penelitian_terkait_id || "",
      penelitian_terkait_judul: form.penelitian_terkait_judul || "",
      judul_hki: form.judul_hki.trim(),
      tanggal_terbit: form.tanggal_terbit,
      nomor_paten: isPaten ? form.nomor_paten || "" : "",
      nomor_permohonan: isPaten
        ? form.nomor_paten || ""
        : existingRecord?.nomor_permohonan || "",
      pemberi_paten: isPaten ? form.pemberi_paten || "" : "",
      penerbit: !isPaten ? form.penerbit || "" : "",
      isbn: isNaskah ? form.isbn || "" : "",
      jumlah_halaman: isNaskah ? form.jumlah_halaman || "" : "",
      tautan_eksternal: form.tautan_eksternal || "",
      keterangan: form.keterangan || "",
      dokumen,
      anggota,
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validatePayload()) return;

    if (isEdit) {
      if (Number(existingRecord?.status) === 2) {
        setConfirmReviseOpen(true);
        return;
      }
      setConfirmEditOpen(true);
      return;
    }

    try {
      const created = create(buildPayload(), user);
      toast.success("Data HKI berhasil diajukan ke LPPM.");
      navigate(`${base}/detail/${created.id}`);
    } catch (err) {
      toast.error(err.message || "Gagal menyimpan data HKI.");
    }
  };

  const handleConfirmRevision = () => {
    try {
      update(id, buildPayload(), user);
      toast.success(
        "Perbaikan HKI berhasil disimpan dan dikirim ulang ke Reviewer."
      );
      setConfirmReviseOpen(false);
      navigate(`${base}/detail/${id}`);
    } catch (err) {
      toast.error(err.message || "Gagal menyimpan perbaikan HKI.");
      setConfirmReviseOpen(false);
    }
  };

  const handleConfirmEdit = () => {
    try {
      update(id, buildPayload(), user);
      toast.success("Perubahan data HKI berhasil disimpan.");
      setConfirmEditOpen(false);
      navigate(`${base}/detail/${id}`);
    } catch (err) {
      toast.error(err.message || "Gagal menyimpan perubahan HKI.");
      setConfirmEditOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={isEdit ? "Revisi Data HKI" : "Tambah Pengajuan HKI"}
        subtitle="Daftarkan sertifikat atau permohonan Hak Cipta, Paten, Karya Seni, maupun Desain"
        actions={
          <Button
            variant="outline"
            icon={ArrowLeft}
            onClick={() => navigate(isEdit ? `${base}/detail/${id}` : base)}
          >
            Kembali
          </Button>
        }
      />

      {isEdit && existingRecord?.status === 2 && (
        <RevisiBanner catatan={existingRecord.catatan_revisi} />
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="uika-card overflow-hidden">
          <div className="border-b border-borderSoft bg-tableHeader/60 px-5 py-4 text-center">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              HKI
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Lengkapi informasi Kekayaan Intelektual, dokumen sertifikat/permohonan,
              dan daftar penulis/inventor
            </p>
          </div>

          <div className="space-y-5 p-5">
            {/* 1. Jenis * */}
            <FormField label="Jenis" required>
              <Combobox
                options={resolvedJenisOptions}
                value={form.jenis_hki}
                allowClear
                onChange={(val) =>
                  setForm((prev) => ({ ...prev, jenis_hki: val || "" }))
                }
                placeholder="Pilih..."
              />
            </FormField>

            {/* 2. Kategori Capaian */}
            <FormField label="Kategori Capaian">
              <Combobox
                options={kategoriCapaianOptions}
                value={form.kategori_capaian}
                allowClear
                onChange={(val) =>
                  setForm((prev) => ({ ...prev, kategori_capaian: val || "" }))
                }
                placeholder="Pilih..."
              />
            </FormField>

            {/* 3. Aktivitas Litabmas */}
            <FormField label="Aktivitas Litabmas">
              <Combobox
                options={penelitianOptions}
                value={form.penelitian_terkait_id}
                allowClear
                onChange={(val, opt) =>
                  setForm((prev) => ({
                    ...prev,
                    penelitian_terkait_id: val || "",
                    penelitian_terkait_judul: opt?.label || "",
                  }))
                }
                placeholder="Pilih..."
              />
            </FormField>

            {/* 4. Judul Karya/Kegiatan * */}
            <FormField
              label="Judul Karya/Kegiatan"
              htmlFor="judul_hki"
              required
            >
              <TextInput
                id="judul_hki"
                value={form.judul_hki}
                onChange={handleChange("judul_hki")}
                placeholder="Masukkan judul karya atau kegiatan HKI"
                required
              />
            </FormField>

            {/* 5. Tanggal * */}
            <FormField label="Tanggal" htmlFor="tanggal_terbit" required>
              <DateInput
                id="tanggal_terbit"
                value={form.tanggal_terbit}
                onChange={handleChange("tanggal_terbit")}
                required
              />
            </FormField>

            {/* 6. Field Spesifik sesuai Jenis (SISTER /tridharma/paten/create) */}
            {fieldGroup === "paten" && (
              <>
                <FormField label="Nomor Paten" htmlFor="nomor_paten">
                  <TextInput
                    id="nomor_paten"
                    mono
                    value={form.nomor_paten}
                    onChange={handleChange("nomor_paten")}
                    placeholder="Contoh: IDP000063465"
                  />
                </FormField>

                <FormField label="Pemberi Paten" htmlFor="pemberi_paten">
                  <TextInput
                    id="pemberi_paten"
                    value={form.pemberi_paten}
                    onChange={handleChange("pemberi_paten")}
                    placeholder="Contoh: Direktorat Jenderal Kekayaan Intelektual / Indonesia"
                  />
                </FormField>
              </>
            )}

            {fieldGroup === "penyelenggara" && (
              <FormField label="Penyelenggara" htmlFor="penerbitPenyelenggara">
                <TextInput
                  id="penerbitPenyelenggara"
                  value={form.penerbit}
                  onChange={handleChange("penerbit")}
                  placeholder="Contoh: Direktur Hak Cipta dan Desain Industri, Kemenkumham"
                />
              </FormField>
            )}

            {fieldGroup === "naskah" && (
              <>
                <FormField label="Penerbit" htmlFor="penerbitNaskah">
                  <TextInput
                    id="penerbitNaskah"
                    value={form.penerbit}
                    onChange={handleChange("penerbit")}
                  />
                </FormField>

                <FormField label="ISBN" htmlFor="isbnHki">
                  <TextInput
                    id="isbnHki"
                    mono
                    value={form.isbn}
                    onChange={handleChange("isbn")}
                  />
                </FormField>

                <FormField label="Jumlah Halaman" htmlFor="jumlahHalamanHki">
                  <TextInput
                    id="jumlahHalamanHki"
                    type="number"
                    min="0"
                    mono
                    value={form.jumlah_halaman}
                    onChange={handleChange("jumlah_halaman")}
                  />
                </FormField>
              </>
            )}

            {/* 7. Tautan Eksternal */}
            <FormField label="Tautan Eksternal" htmlFor="tautan_eksternal">
              <TextInput
                id="tautan_eksternal"
                type="url"
                mono
                value={form.tautan_eksternal}
                onChange={handleChange("tautan_eksternal")}
                placeholder="https://..."
              />
            </FormField>

            {/* 8. Keterangan/Petunjuk Akses */}
            <FormField
              label="Keterangan/Petunjuk Akses"
              htmlFor="keterangan_hki"
            >
              <TextareaInput
                id="keterangan_hki"
                rows={4}
                value={form.keterangan}
                onChange={handleChange("keterangan")}
                placeholder="Jelaskan ringkasan karya HKI atau petunjuk akses"
              />
            </FormField>
          </div>
        </div>

        <Card
          title="Dokumen *"
          subtitle="Unggah Sertifikat HKI, tanda terima permohonan DJKI, atau dokumen pendukung lainnya"
        >
          <UploadDokumenModal documents={dokumen} onChange={setDokumen} />
        </Card>

        <Card
          title="Daftar Penulis / Inventor & Kolaborator"
          subtitle="Kelola penulis dari unsur Dosen, Mahasiswa, dan Kolaborator External (maksimal 1 Corresponding Author)"
        >
          <AnggotaTable
            mode="author"
            peranOptions={HKI_PERAN_OPTIONS}
            value={anggota}
            onChange={setAnggota}
            currentUser={user}
          />
        </Card>

        <div className="flex flex-wrap items-center justify-end gap-3 rounded-xl border border-borderSoft bg-white px-5 py-4">
          <Button
            type="button"
            variant="cancel"
            onClick={() => navigate(isEdit ? `${base}/detail/${id}` : base)}
          >
            Batal
          </Button>
          <Button type="submit" variant="primary" icon={Save}>
            {isEdit
              ? Number(existingRecord?.status) === 2
                ? "Simpan & Submit Ulang Revisi"
                : "Simpan Perubahan"
              : "Konfirmasi"}
          </Button>
        </div>
      </form>

      <ConfirmModal
        open={confirmReviseOpen}
        onClose={() => setConfirmReviseOpen(false)}
        onConfirm={handleConfirmRevision}
        tone="revise"
        title="Submit Ulang Revisi HKI"
        confirmLabel="Simpan & Submit Ulang"
        message="Status pengajuan HKI akan diubah menjadi Proses (0) dan dikirim ulang ke Reviewer untuk diverifikasi. Lanjutkan?"
      />

      <ConfirmModal
        open={confirmEditOpen}
        onClose={() => setConfirmEditOpen(false)}
        onConfirm={handleConfirmEdit}
        tone="edit"
        title="Simpan Perubahan HKI"
        confirmLabel="Ya, Simpan Perubahan"
        message="Apakah Anda yakin ingin menyimpan perubahan pada data HKI ini?"
      />
    </div>
  );
}
