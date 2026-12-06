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
import { DateInput, FormField, TextareaInput, TextInput } from "../../common/FormControls";
import { useAuth } from "../../../context/AuthContext";
import { useToast } from "../../../context/ToastContext";
import { getRecordPermissions } from "../../../config/permissions";
import {
  getKelompokBidang,
  getSkimKegiatan,
} from "../../../services/masterService";
import {
  create,
  getById,
  update,
} from "../../../services/penelitianService";
import { formatRupiah, RevisiBanner } from "../SharedPanels";

export default function PenelitianForm({ role, mode = "create" }) {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = mode === "edit";
  const base = `/${role}/pelaksanaan-penelitian/penelitian`;

  const kelompokOptions = useMemo(
    () =>
      getKelompokBidang()
        .filter((k) => k.aktif !== false)
        .map((k) => ({ value: k.nama, label: k.nama })),
    []
  );

  const skimOptions = useMemo(
    () =>
      getSkimKegiatan()
        .filter((s) => s.aktif !== false)
        .map((s) => ({ value: s.nama, label: s.nama })),
    []
  );

  const [existingRecord, setExistingRecord] = useState(null);
  const [confirmReviseOpen, setConfirmReviseOpen] = useState(false);
  const [confirmEditOpen, setConfirmEditOpen] = useState(false);

  const [form, setForm] = useState({
    judul_kegiatan: "",
    kelompok_bidang: "",
    jenis_skim: "",
    tahun_pelaksanaan_ke: "1",
    lokasi_kegiatan: "",
    tahun_usulan: String(new Date().getFullYear()),
    tahun_kegiatan: String(new Date().getFullYear()),
    tahun_pelaksanaan: String(new Date().getFullYear()),
    dana_dikti: "0",
    dana_pt: "0",
    dana_institusi_lain: "0",
    lama_kegiatan: "1",
    nomor_sk_penugasan: "",
    tanggal_sk_penugasan: "",
  });

  const [dokumen, setDokumen] = useState([]);
  const [anggota, setAnggota] = useState({
    dosen: [],
    mahasiswa: [],
    external: [],
  });

  // Route Guard Lapis 2 untuk mode edit
  useEffect(() => {
    if (!isEdit || !id) return;
    const record = getById(id);
    if (!record) {
      toast.error("Data penelitian tidak ditemukan.");
      navigate(base, { replace: true });
      return;
    }

    const perm = getRecordPermissions(record, user);
    if (!perm.canEdit) {
      toast.error(
        "Anda hanya dapat mengubah data ini saat berstatus Proses atau Ditolak."
      );
      navigate(`${base}/detail/${id}`, { replace: true });
      return;
    }

    setExistingRecord(record);
    setForm({
      judul_kegiatan: record.judul_kegiatan || "",
      kelompok_bidang: record.kelompok_bidang || "",
      jenis_skim: record.jenis_skim || "",
      tahun_pelaksanaan_ke: String(record.tahun_pelaksanaan_ke ?? "1"),
      lokasi_kegiatan: record.lokasi_kegiatan || "",
      tahun_usulan: String(record.tahun_usulan ?? "2026"),
      tahun_kegiatan: String(record.tahun_kegiatan ?? "2026"),
      tahun_pelaksanaan: String(record.tahun_pelaksanaan ?? "2026"),
      dana_dikti: String(record.dana_dikti ?? "0"),
      dana_pt: String(record.dana_pt ?? "0"),
      dana_institusi_lain: String(record.dana_institusi_lain ?? "0"),
      lama_kegiatan: String(record.lama_kegiatan ?? "1"),
      nomor_sk_penugasan: record.nomor_sk_penugasan || "",
      tanggal_sk_penugasan: record.tanggal_sk_penugasan || "",
    });
    setDokumen(Array.isArray(record.dokumen) ? record.dokumen : []);
    setAnggota(
      record.anggota || { dosen: [], mahasiswa: [], external: [] }
    );
  }, [isEdit, id, user, navigate, base, toast]);

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const totalDana =
    Number(form.dana_dikti || 0) +
    Number(form.dana_pt || 0) +
    Number(form.dana_institusi_lain || 0);

  const validatePayload = () => {
    if (
      !form.judul_kegiatan.trim() ||
      !form.kelompok_bidang ||
      !form.jenis_skim ||
      !form.lokasi_kegiatan.trim() ||
      !form.nomor_sk_penugasan.trim() ||
      !form.tanggal_sk_penugasan
    ) {
      toast.error("Mohon lengkapi seluruh kolom wajib bertanda bintang (*).");
      return false;
    }

    if (dokumen.length === 0) {
      toast.error("Minimal 1 dokumen pendukung wajib diunggah.");
      return false;
    }

    return true;
  };

  const buildPayload = () => ({
    ...form,
    tahun_pelaksanaan_ke: Number(form.tahun_pelaksanaan_ke || 1),
    tahun_usulan: Number(form.tahun_usulan || 2026),
    tahun_kegiatan: Number(form.tahun_kegiatan || 2026),
    tahun_pelaksanaan: Number(form.tahun_pelaksanaan || 2026),
    dana_dikti: Number(form.dana_dikti || 0),
    dana_pt: Number(form.dana_pt || 0),
    dana_institusi_lain: Number(form.dana_institusi_lain || 0),
    lama_kegiatan: Number(form.lama_kegiatan || 1),
    dokumen,
    anggota,
  });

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
      toast.success("Usulan penelitian berhasil diajukan ke LPPM.");
      navigate(`${base}/detail/${created.id}`);
    } catch (err) {
      toast.error(err.message || "Gagal menyimpan usulan penelitian.");
    }
  };

  const handleConfirmRevision = () => {
    try {
      update(id, buildPayload(), user);
      toast.success(
        "Perbaikan penelitian berhasil disimpan dan dikirim ulang untuk verifikasi."
      );
      setConfirmReviseOpen(false);
      navigate(`${base}/detail/${id}`);
    } catch (err) {
      toast.error(err.message || "Gagal menyimpan perbaikan.");
      setConfirmReviseOpen(false);
    }
  };

  const handleConfirmEdit = () => {
    try {
      update(id, buildPayload(), user);
      toast.success("Perubahan data penelitian berhasil disimpan.");
      setConfirmEditOpen(false);
      navigate(`${base}/detail/${id}`);
    } catch (err) {
      toast.error(err.message || "Gagal menyimpan perubahan.");
      setConfirmEditOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={isEdit ? "Revisi Data Penelitian" : "Tambah Usulan Penelitian"}
        subtitle="Lengkapi identitas kegiatan penelitian, pendanaan, dokumen SK/proposal, dan tim pelaksana"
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
              Penelitian
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Formulir pencatatan kegiatan penelitian, pendanaan, dan tim
              pelaksana UIKA Bogor
            </p>
          </div>

          <div className="space-y-5 p-5">
            <FormField label="Judul Kegiatan Penelitian" htmlFor="judul_kegiatan" required>
              <TextareaInput
                id="judul_kegiatan"
                rows={2}
                value={form.judul_kegiatan}
                onChange={handleChange("judul_kegiatan")}
                placeholder="Masukkan judul lengkap kegiatan penelitian"
                required
              />
            </FormField>

            <FormField label="Kelompok Bidang" required>
              <Combobox
                options={kelompokOptions}
                value={form.kelompok_bidang}
                onChange={(val) =>
                  setForm((prev) => ({ ...prev, kelompok_bidang: val }))
                }
                placeholder="Pilih kelompok bidang..."
              />
            </FormField>

            <FormField label="Jenis Skim Kegiatan" required>
              <Combobox
                options={skimOptions}
                value={form.jenis_skim}
                onChange={(val) =>
                  setForm((prev) => ({ ...prev, jenis_skim: val }))
                }
                placeholder="Pilih jenis skim..."
              />
            </FormField>

            <FormField
              label="Lokasi Kegiatan"
              htmlFor="lokasi_kegiatan"
              required
            >
              <TextInput
                id="lokasi_kegiatan"
                value={form.lokasi_kegiatan}
                onChange={handleChange("lokasi_kegiatan")}
                placeholder="Contoh: Kampus UIKA Bogor"
                required
              />
            </FormField>

            <FormField
              label="Tahun Pelaksanaan Ke-"
              htmlFor="tahun_pelaksanaan_ke"
              required
            >
              <TextInput
                id="tahun_pelaksanaan_ke"
                type="number"
                min="1"
                mono
                value={form.tahun_pelaksanaan_ke}
                onChange={handleChange("tahun_pelaksanaan_ke")}
                required
              />
            </FormField>

            <FormField label="Tahun Usulan" htmlFor="tahun_usulan" required>
              <TextInput
                id="tahun_usulan"
                type="number"
                mono
                value={form.tahun_usulan}
                onChange={handleChange("tahun_usulan")}
                required
              />
            </FormField>

            <FormField label="Tahun Kegiatan" htmlFor="tahun_kegiatan" required>
              <TextInput
                id="tahun_kegiatan"
                type="number"
                mono
                value={form.tahun_kegiatan}
                onChange={handleChange("tahun_kegiatan")}
                required
              />
            </FormField>

            <FormField
              label="Tahun Pelaksanaan"
              htmlFor="tahun_pelaksanaan"
              required
            >
              <TextInput
                id="tahun_pelaksanaan"
                type="number"
                mono
                value={form.tahun_pelaksanaan}
                onChange={handleChange("tahun_pelaksanaan")}
                required
              />
            </FormField>

            <FormField
              label="Lama Kegiatan (Tahun)"
              htmlFor="lama_kegiatan"
              required
            >
              <TextInput
                id="lama_kegiatan"
                type="number"
                min="1"
                mono
                value={form.lama_kegiatan}
                onChange={handleChange("lama_kegiatan")}
                required
              />
            </FormField>

            <FormField label="Dana DIKTI (Rp)" htmlFor="dana_dikti">
              <TextInput
                id="dana_dikti"
                type="number"
                min="0"
                mono
                value={form.dana_dikti}
                onChange={handleChange("dana_dikti")}
              />
            </FormField>

            <FormField label="Dana Perguruan Tinggi (Rp)" htmlFor="dana_pt">
              <TextInput
                id="dana_pt"
                type="number"
                min="0"
                mono
                value={form.dana_pt}
                onChange={handleChange("dana_pt")}
              />
            </FormField>

            <FormField
              label="Dana Institusi Lain (Rp)"
              htmlFor="dana_institusi_lain"
            >
              <TextInput
                id="dana_institusi_lain"
                type="number"
                min="0"
                mono
                value={form.dana_institusi_lain}
                onChange={handleChange("dana_institusi_lain")}
              />
            </FormField>

            <div className="flex items-center justify-between rounded-xl border border-borderSoft bg-softBlue/65 px-4 py-3 text-sm">
              <span className="font-medium text-slate-700">
                Rekapitulasi Total Pendanaan Penelitian
              </span>
              <span className="font-mono text-base font-bold text-royal">
                {formatRupiah(totalDana)}
              </span>
            </div>

            <FormField
              label="Nomor SK Penugasan"
              htmlFor="nomor_sk_penugasan"
              required
            >
              <TextInput
                id="nomor_sk_penugasan"
                mono
                value={form.nomor_sk_penugasan}
                onChange={handleChange("nomor_sk_penugasan")}
                placeholder="Contoh: 084/LPPM-UIKA/SK-PNL/III/2026"
                required
              />
            </FormField>

            <FormField
              label="Tanggal SK Penugasan"
              htmlFor="tanggal_sk_penugasan"
              required
            >
              <DateInput
                id="tanggal_sk_penugasan"
                value={form.tanggal_sk_penugasan}
                onChange={handleChange("tanggal_sk_penugasan")}
                required
              />
            </FormField>
          </div>
        </div>

        <Card
          title="Dokumen Pendukung Penelitian *"
          subtitle="Unggah Proposal, SK Penugasan, atau Laporan Kegiatan dalam format PDF"
        >
          <UploadDokumenModal documents={dokumen} onChange={setDokumen} />
        </Card>

        <Card
          title="Tim Peneliti & Kolaborator"
          subtitle="Kelola keanggotaan Dosen, Mahasiswa, dan Kolaborator External"
        >
          <AnggotaTable
            mode="research"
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
              : "Konfirmasi & Simpan"}
          </Button>
        </div>
      </form>

      <ConfirmModal
        open={confirmReviseOpen}
        onClose={() => setConfirmReviseOpen(false)}
        onConfirm={handleConfirmRevision}
        tone="revise"
        title="Submit Ulang Revisi Penelitian"
        confirmLabel="Simpan & Submit Ulang"
        message="Status pengajuan akan diubah kembali menjadi Proses (0) dan dikirim ke Reviewer untuk diverifikasi ulang. Lanjutkan?"
      />

      <ConfirmModal
        open={confirmEditOpen}
        onClose={() => setConfirmEditOpen(false)}
        onConfirm={handleConfirmEdit}
        tone="edit"
        title="Simpan Perubahan Penelitian"
        confirmLabel="Ya, Simpan Perubahan"
        message="Apakah Anda yakin ingin menyimpan perubahan pada data penelitian ini?"
      />
    </div>
  );
}
