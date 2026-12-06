import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import PageHeader from "../layout/PageHeader";
import Card from "../common/Card";
import Button from "../common/Button";
import ConfirmModal from "../common/ConfirmModal";
import { FormField, TextareaInput, TextInput } from "../common/FormControls";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { updateAccountEmail } from "../../services/authService";
import { getProfile, updateProfileSection } from "../../services/profilService";

export default function EditAlamatKontakView() {
  const { user, refreshUser } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const initial = getProfile(user)?.alamatKontak || {};
  const [form, setForm] = useState({
    alamat: initial.alamat || initial.alamat_ktp || "",
    rt_rw: initial.rt_rw || "",
    kelurahan: initial.kelurahan || "",
    kecamatan: initial.kecamatan || "",
    kota_kabupaten: initial.kota_kabupaten || "",
    provinsi: initial.provinsi || "",
    kode_pos: initial.kode_pos || "",
    no_hp: initial.no_hp || "",
    email_pribadi: initial.email_pribadi || user?.email || "",
  });

  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);

  const backPath = `/${user?.role}/profil#alamat-dan-kontak`;
  const handleChange = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.alamat.trim() || !form.no_hp.trim()) {
      toast.error("Alamat dan nomor HP wajib diisi.");
      return;
    }
    setConfirmSaveOpen(true);
  };

  const handleConfirmSave = () => {
    try {
      const nextEmail = String(form.email_pribadi || "").trim().toLowerCase();
      if (nextEmail && nextEmail !== String(user?.email || "").toLowerCase()) {
        updateAccountEmail(user.user_id, nextEmail);
        refreshUser();
      }
      updateProfileSection(user, "alamatKontak", {
        ...form,
        email_pribadi: nextEmail || form.email_pribadi,
      });
      setConfirmSaveOpen(false);
      toast.success("Data alamat & kontak berhasil disimpan.");
      navigate(backPath);
    } catch (err) {
      setConfirmSaveOpen(false);
      toast.error(err.message || "Gagal menyimpan data alamat & kontak.");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit Alamat & Kontak"
        subtitle="Perbarui alamat tempat tinggal, nomor HP, dan email pribadi"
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

      <Card title="Formulir Alamat & Kontak">
        <form onSubmit={handleSubmit} className="space-y-5">
          <FormField label="Alamat" htmlFor="alamat" required>
            <TextareaInput
              id="alamat"
              rows={2}
              value={form.alamat}
              onChange={handleChange("alamat")}
              required
            />
          </FormField>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <FormField label="RT / RW" htmlFor="rt_rw">
              <TextInput
                id="rt_rw"
                mono
                value={form.rt_rw}
                onChange={handleChange("rt_rw")}
                placeholder="001/002"
              />
            </FormField>
            <FormField label="Kelurahan / Desa" htmlFor="kelurahan">
              <TextInput
                id="kelurahan"
                value={form.kelurahan}
                onChange={handleChange("kelurahan")}
              />
            </FormField>
            <FormField label="Kecamatan" htmlFor="kecamatan">
              <TextInput
                id="kecamatan"
                value={form.kecamatan}
                onChange={handleChange("kecamatan")}
              />
            </FormField>
            <FormField label="Kota / Kabupaten" htmlFor="kota_kabupaten" required>
              <TextInput
                id="kota_kabupaten"
                value={form.kota_kabupaten}
                onChange={handleChange("kota_kabupaten")}
                required
              />
            </FormField>
            <FormField label="Provinsi" htmlFor="provinsi">
              <TextInput
                id="provinsi"
                value={form.provinsi}
                onChange={handleChange("provinsi")}
              />
            </FormField>
            <FormField label="Kode Pos" htmlFor="kode_pos">
              <TextInput
                id="kode_pos"
                mono
                value={form.kode_pos}
                onChange={handleChange("kode_pos")}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label="Nomor HP" htmlFor="no_hp" required>
              <TextInput
                id="no_hp"
                mono
                value={form.no_hp}
                onChange={handleChange("no_hp")}
                required
              />
            </FormField>
            <FormField label="Email Pribadi" htmlFor="email_pribadi">
              <TextInput
                id="email_pribadi"
                type="email"
                mono
                value={form.email_pribadi}
                onChange={handleChange("email_pribadi")}
                placeholder="nama@gmail.com"
              />
            </FormField>
          </div>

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
        title="Simpan Perubahan Alamat & Kontak"
        confirmLabel="Ya, Simpan Perubahan"
        message="Apakah Anda yakin ingin menyimpan perubahan data alamat dan kontak ini?"
      />
    </div>
  );
}
