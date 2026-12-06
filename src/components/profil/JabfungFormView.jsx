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
  createJabfung,
  getJabfungById,
  updateJabfung,
} from "../../services/profilService";

const JABFUNG_OPTIONS = [
  "Tenaga Pengajar",
  "Asisten Ahli",
  "Lektor",
  "Lektor Kepala",
  "Guru Besar / Profesor",
];

export default function JabfungFormView({ mode = "create" }) {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = mode === "edit";
  const backPath = "/dosen/profil#jabatan-fungsional";
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);

  const [form, setForm] = useState({
    jabatan_fungsional: "",
    angka_kredit: "",
    nomor_sk: "",
    tanggal_sk: "",
    tmt_jabatan: "",
    pejabat_penetap: "",
    file_sk_nama: "",
    keterangan: "",
  });

  useEffect(() => {
    if (isEdit && id) {
      const existing = getJabfungById(user, id);
      if (!existing) {
        toast.error("Data jabatan fungsional tidak ditemukan.");
        navigate(backPath, { replace: true });
        return;
      }
      setForm({
        jabatan_fungsional: existing.jabatan_fungsional || "",
        angka_kredit: existing.angka_kredit || "",
        nomor_sk: existing.nomor_sk || "",
        tanggal_sk: existing.tanggal_sk || "",
        tmt_jabatan: existing.tmt_jabatan || "",
        pejabat_penetap: existing.pejabat_penetap || "",
        file_sk_nama: existing.file_sk_nama || "",
        keterangan: existing.keterangan || "",
      });
    }
  }, [isEdit, id, user, navigate, toast]);

  const handleChange = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm((prev) => ({ ...prev, file_sk_nama: file.name }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.jabatan_fungsional || !form.nomor_sk.trim()) {
      toast.error("Jabatan fungsional dan nomor SK wajib diisi.");
      return;
    }

    if (isEdit) {
      setConfirmSaveOpen(true);
      return;
    }

    createJabfung(user, form);
    toast.success("Riwayat jabatan fungsional berhasil ditambahkan.");
    navigate(backPath);
  };

  const handleConfirmSave = () => {
    updateJabfung(user, id, form);
    setConfirmSaveOpen(false);
    toast.success("Riwayat jabatan fungsional berhasil diperbarui.");
    navigate(backPath);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={
          isEdit
            ? "Edit Jabatan Fungsional"
            : "Tambah Jabatan Fungsional"
        }
        subtitle="Catat SK pengangkatan atau kenaikan jabatan fungsional akademik dosen"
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

      <Card title="Formulir Jabatan Fungsional Akademik">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField
              label="Jabatan Fungsional"
              htmlFor="jabatan_fungsional"
              required
            >
              <SelectInput
                id="jabatan_fungsional"
                value={form.jabatan_fungsional}
                onChange={handleChange("jabatan_fungsional")}
                placeholder="Pilih jabatan fungsional"
                options={JABFUNG_OPTIONS}
                required
              />
            </FormField>

            <FormField label="Angka Kredit (KUM)" htmlFor="angka_kredit" required>
              <TextInput
                id="angka_kredit"
                mono
                value={form.angka_kredit}
                onChange={handleChange("angka_kredit")}
                placeholder="Contoh: 200"
                required
              />
            </FormField>

            <FormField label="Nomor SK" htmlFor="nomor_sk" required>
              <TextInput
                id="nomor_sk"
                mono
                value={form.nomor_sk}
                onChange={handleChange("nomor_sk")}
                placeholder="Contoh: 3108/LL4/KP/2022"
                required
              />
            </FormField>

            <FormField label="Pejabat Penetap" htmlFor="pejabat_penetap">
              <TextInput
                id="pejabat_penetap"
                value={form.pejabat_penetap}
                onChange={handleChange("pejabat_penetap")}
                placeholder="Contoh: Kepala LLDIKTI Wilayah IV"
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

            <FormField label="TMT Jabatan" htmlFor="tmt_jabatan" required>
              <DateInput
                id="tmt_jabatan"
                value={form.tmt_jabatan}
                onChange={handleChange("tmt_jabatan")}
                required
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
              {isEdit ? "Simpan Perubahan" : "Simpan Jabatan Fungsional"}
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
        title="Simpan Perubahan Jabatan Fungsional"
        confirmLabel="Ya, Simpan Perubahan"
        message="Apakah Anda yakin ingin menyimpan perubahan data jabatan fungsional ini?"
      />
    </div>
  );
}
