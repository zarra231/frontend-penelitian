import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import PageHeader from "../layout/PageHeader";
import Card from "../common/Card";
import Button from "../common/Button";
import ConfirmModal from "../common/ConfirmModal";
import {
  DateInput,
  FormField,
  SelectInput,
  TextareaInput,
  TextInput,
} from "../common/FormControls";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import {
  createKepangkatan,
  getKepangkatanById,
  updateKepangkatan,
} from "../../services/profilService";

const PANGKAT_OPTIONS = [
  "Penata Muda (III/a)",
  "Penata Muda Tk. I (III/b)",
  "Penata (III/c)",
  "Penata Tk. I (III/d)",
  "Pembina (IV/a)",
  "Pembina Tk. I (IV/b)",
  "Pembina Utama Muda (IV/c)",
  "Pembina Utama Madya (IV/d)",
  "Pembina Utama (IV/e)",
];

const GOLONGAN_OPTIONS = [
  "III/a",
  "III/b",
  "III/c",
  "III/d",
  "IV/a",
  "IV/b",
  "IV/c",
  "IV/d",
  "IV/e",
];

export default function KepangkatanFormView({ mode = "create" }) {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = mode === "edit";
  const backPath = "/dosen/profil#kepangkatan";
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);

  const [form, setForm] = useState({
    pangkat: "",
    golongan_ruang: "",
    nomor_sk: "",
    tanggal_sk: "",
    tmt_pangkat: "",
    pejabat_penetap: "",
    masa_kerja_tahun: "0",
    masa_kerja_bulan: "0",
    file_sk_nama: "",
    keterangan: "",
  });

  useEffect(() => {
    if (isEdit && id) {
      const existing = getKepangkatanById(user, id);
      if (!existing) {
        toast.error("Data riwayat kepangkatan tidak ditemukan.");
        navigate(backPath, { replace: true });
        return;
      }
      setForm({
        pangkat: existing.pangkat || "",
        golongan_ruang: existing.golongan_ruang || "",
        nomor_sk: existing.nomor_sk || "",
        tanggal_sk: existing.tanggal_sk || "",
        tmt_pangkat: existing.tmt_pangkat || "",
        pejabat_penetap: existing.pejabat_penetap || "",
        masa_kerja_tahun: String(existing.masa_kerja_tahun ?? "0"),
        masa_kerja_bulan: String(existing.masa_kerja_bulan ?? "0"),
        file_sk_nama: existing.file_sk_nama || "",
        keterangan: existing.keterangan || "",
      });
    }
  }, [isEdit, id, user, navigate, toast]);

  const handleChange = (key) => (e) => {
    const val = e.target.value;
    setForm((prev) => {
      if (key === "pangkat") {
        const match = val.match(/\(([^)]+)\)/);
        return {
          ...prev,
          pangkat: val.replace(/\s*\([^)]+\)/, ""),
          golongan_ruang: match ? match[1] : prev.golongan_ruang,
        };
      }
      return { ...prev, [key]: val };
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm((prev) => ({ ...prev, file_sk_nama: file.name }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.pangkat.trim() || !form.golongan_ruang || !form.nomor_sk.trim()) {
      toast.error("Pangkat, golongan ruang, dan nomor SK wajib diisi.");
      return;
    }

    const payload = {
      ...form,
      masa_kerja_tahun: Number(form.masa_kerja_tahun || 0),
      masa_kerja_bulan: Number(form.masa_kerja_bulan || 0),
    };

    if (isEdit) {
      setConfirmSaveOpen(true);
      return;
    }

    createKepangkatan(user, payload);
    toast.success("Riwayat kepangkatan berhasil ditambahkan.");
    navigate(backPath);
  };

  const handleConfirmSave = () => {
    const payload = {
      ...form,
      masa_kerja_tahun: Number(form.masa_kerja_tahun || 0),
      masa_kerja_bulan: Number(form.masa_kerja_bulan || 0),
    };
    updateKepangkatan(user, id, payload);
    setConfirmSaveOpen(false);
    toast.success("Riwayat kepangkatan berhasil diperbarui.");
    navigate(backPath);
  };

  const selectedPangkatValue =
    PANGKAT_OPTIONS.find((opt) => opt.startsWith(form.pangkat)) || form.pangkat;

  return (
    <div className="space-y-6">
      <PageHeader
        title={isEdit ? "Edit Riwayat Kepangkatan" : "Tambah Riwayat Kepangkatan"}
        subtitle="Lengkapi rincian Surat Keputusan (SK) penetapan pangkat/golongan dosen"
        actions={
          <Button
            variant="outline"
            icon={ArrowLeft}
            onClick={() => navigate(backPath)}
          >
            Kembali
          </Button>
        }
      />

      <Card title="Formulir Riwayat Kepangkatan">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label="Pangkat" htmlFor="pangkat" required>
              <SelectInput
                id="pangkat"
                value={selectedPangkatValue}
                onChange={handleChange("pangkat")}
                placeholder="Pilih pangkat"
                options={PANGKAT_OPTIONS}
                required
              />
            </FormField>

            <FormField label="Golongan Ruang" htmlFor="golongan_ruang" required>
              <SelectInput
                id="golongan_ruang"
                value={form.golongan_ruang}
                onChange={handleChange("golongan_ruang")}
                placeholder="Pilih golongan"
                options={GOLONGAN_OPTIONS}
                required
              />
            </FormField>

            <FormField label="Nomor SK" htmlFor="nomor_sk" required>
              <TextInput
                id="nomor_sk"
                mono
                value={form.nomor_sk}
                onChange={handleChange("nomor_sk")}
                placeholder="Contoh: 249/SK/YPIKA/IX/2022"
                required
              />
            </FormField>

            <FormField label="Pejabat Penetap" htmlFor="pejabat_penetap">
              <TextInput
                id="pejabat_penetap"
                value={form.pejabat_penetap}
                onChange={handleChange("pejabat_penetap")}
                placeholder="Contoh: Ketua Pengurus YPIKA / Kepala LLDIKTI IV"
              />
            </FormField>

            <FormField label="Tanggal SK" htmlFor="tanggal_sk" required>
              <DateInput
                id="tanggal_sk"
                value={form.tanggal_sk}
                onChange={handleChange("tanggal_sk")}
                required
              />
            </FormField>

            <FormField label="TMT Pangkat" htmlFor="tmt_pangkat" required>
              <DateInput
                id="tmt_pangkat"
                value={form.tmt_pangkat}
                onChange={handleChange("tmt_pangkat")}
                required
              />
            </FormField>

            <FormField label="Masa Kerja (Tahun)" htmlFor="masa_kerja_tahun">
              <TextInput
                id="masa_kerja_tahun"
                type="number"
                min="0"
                mono
                value={form.masa_kerja_tahun}
                onChange={handleChange("masa_kerja_tahun")}
              />
            </FormField>

            <FormField label="Masa Kerja (Bulan)" htmlFor="masa_kerja_bulan">
              <TextInput
                id="masa_kerja_bulan"
                type="number"
                min="0"
                max="11"
                mono
                value={form.masa_kerja_bulan}
                onChange={handleChange("masa_kerja_bulan")}
              />
            </FormField>
          </div>

          <FormField
            label="Unggah Dokumen SK (PDF)"
            htmlFor="file_sk_nama"
            hint={
              form.file_sk_nama
                ? `File terpilih: ${form.file_sk_nama}`
                : "Opsional pada mode frontend demo"
            }
          >
            <input
              id="file_sk_nama"
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="uika-input file:mr-3 file:rounded-md file:border-0 file:bg-softBlue file:px-3 file:py-1 file:text-xs file:font-semibold file:text-royal"
            />
          </FormField>

          <FormField label="Keterangan" htmlFor="keterangan">
            <TextareaInput
              id="keterangan"
              rows={3}
              value={form.keterangan}
              onChange={handleChange("keterangan")}
            />
          </FormField>

          <div className="flex items-center gap-3 border-t border-borderMuted pt-4">
            <Button type="submit" variant="primary" icon={Save}>
              {isEdit ? "Simpan Perubahan" : "Simpan Kepangkatan"}
            </Button>
            <Button
              type="button"
              variant="cancel"
              onClick={() => navigate(backPath)}
            >
              Batal
            </Button>
          </div>
        </form>
      </Card>

      <ConfirmModal
        open={confirmSaveOpen}
        onClose={() => setConfirmSaveOpen(false)}
        onConfirm={handleConfirmSave}
        tone="edit"
        title="Simpan Perubahan Kepangkatan"
        confirmLabel="Ya, Simpan Perubahan"
        message="Apakah Anda yakin ingin menyimpan perubahan data riwayat kepangkatan ini?"
      />
    </div>
  );
}
