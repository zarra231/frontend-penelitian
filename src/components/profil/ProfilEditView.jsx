import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
import { getProfile, updateProfileSection } from "../../services/profilService";

export default function ProfilEditView() {
  const { user, refreshUser } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const initial = getProfile(user)?.pribadi || {};
  const [form, setForm] = useState({
    nama_lengkap: initial.nama_lengkap || user?.nama || "",
    jenis_kelamin: initial.jenis_kelamin || "",
    tempat_lahir: initial.tempat_lahir || "",
    tanggal_lahir: initial.tanggal_lahir || "",
    agama: initial.agama || "Islam",
    status_pernikahan: initial.status_pernikahan || "",
    unit_kerja: initial.unit_kerja || user?.unit || "",
    fakultas: initial.fakultas || user?.fakultas || "",
    jabatan_akademik_ringkas: initial.jabatan_akademik_ringkas || "",
    bio_singkat: initial.bio_singkat || "",
  });

  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);

  const backPath = `/${user?.role}/profil`;

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nama_lengkap.trim()) {
      toast.error("Nama lengkap wajib diisi.");
      return;
    }
    setConfirmSaveOpen(true);
  };

  const handleConfirmSave = () => {
    updateProfileSection(user, "pribadi", form);
    refreshUser();
    setConfirmSaveOpen(false);
    toast.success("Data pribadi berhasil diperbarui.");
    navigate(backPath);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit Data Pribadi"
        subtitle="Perbarui informasi identitas utama dan tautan indeks peneliti"
        actions={
          <Button
            variant="outline"
            icon={ArrowLeft}
            onClick={() => navigate(backPath)}
          >
            Kembali ke Profil
          </Button>
        }
      />

      <Card title="Formulir Data Pribadi">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label="Nama Lengkap & Gelar" htmlFor="nama_lengkap" required>
              <TextInput
                id="nama_lengkap"
                value={form.nama_lengkap}
                onChange={handleChange("nama_lengkap")}
                required
              />
            </FormField>

            <FormField
              label="Jabatan / Status Ringkas"
              htmlFor="jabatan_akademik_ringkas"
            >
              <TextInput
                id="jabatan_akademik_ringkas"
                value={form.jabatan_akademik_ringkas}
                onChange={handleChange("jabatan_akademik_ringkas")}
                placeholder="Contoh: Lektor — Teknik Informatika"
              />
            </FormField>

            <FormField label="Jenis Kelamin" htmlFor="jenis_kelamin">
              <SelectInput
                id="jenis_kelamin"
                value={form.jenis_kelamin}
                onChange={handleChange("jenis_kelamin")}
                placeholder="Pilih jenis kelamin"
                options={["Laki-laki", "Perempuan"]}
              />
            </FormField>

            <FormField label="Agama" htmlFor="agama">
              <SelectInput
                id="agama"
                value={form.agama}
                onChange={handleChange("agama")}
                options={[
                  "Islam",
                  "Kristen",
                  "Katolik",
                  "Hindu",
                  "Buddha",
                  "Konghucu",
                ]}
              />
            </FormField>

            <FormField label="Tempat Lahir" htmlFor="tempat_lahir">
              <TextInput
                id="tempat_lahir"
                value={form.tempat_lahir}
                onChange={handleChange("tempat_lahir")}
              />
            </FormField>

            <FormField label="Tanggal Lahir" htmlFor="tanggal_lahir">
              <DateInput
                id="tanggal_lahir"
                value={form.tanggal_lahir}
                onChange={handleChange("tanggal_lahir")}
              />
            </FormField>

            <FormField label="Status Pernikahan" htmlFor="status_pernikahan">
              <SelectInput
                id="status_pernikahan"
                value={form.status_pernikahan}
                onChange={handleChange("status_pernikahan")}
                placeholder="Pilih status"
                options={["Belum Menikah", "Menikah", "Cerai Hidup", "Cerai Mati"]}
              />
            </FormField>

            <FormField label="Unit Kerja / Program Studi" htmlFor="unit_kerja">
              <TextInput
                id="unit_kerja"
                value={form.unit_kerja}
                onChange={handleChange("unit_kerja")}
              />
            </FormField>

            <FormField label="Fakultas / Lembaga" htmlFor="fakultas">
              <TextInput
                id="fakultas"
                value={form.fakultas}
                onChange={handleChange("fakultas")}
              />
            </FormField>
          </div>

          <FormField label="Biografi Singkat Akademik" htmlFor="bio_singkat">
            <TextareaInput
              id="bio_singkat"
              rows={3}
              value={form.bio_singkat}
              onChange={handleChange("bio_singkat")}
            />
          </FormField>

          <div className="flex items-center gap-3 border-t border-borderMuted pt-4">
            <Button type="submit" variant="primary" icon={Save}>
              Simpan Perubahan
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
        title="Simpan Perubahan Data Pribadi"
        confirmLabel="Ya, Simpan Perubahan"
        message="Apakah Anda yakin ingin menyimpan perubahan pada data pribadi Anda?"
      />
    </div>
  );
}
