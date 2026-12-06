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
import { getProfile, updateProfileSection } from "../../services/profilService";

export default function EditWaliView() {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const initial = getProfile(user)?.wali || {};
  const [form, setForm] = useState({
    nama_wali: initial.nama_wali || "",
    no_telp_wali: initial.no_telp_wali || initial.no_hp_wali || "",
    alamat_wali: initial.alamat_wali || "",
  });

  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);

  const backPath = "/mahasiswa/profil#wali";
  const handleChange = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nama_wali.trim() || !form.no_telp_wali.trim()) {
      toast.error("Nama wali dan no. telp wali wajib diisi.");
      return;
    }
    setConfirmSaveOpen(true);
  };

  const handleConfirmSave = () => {
    updateProfileSection(user, "wali", form);
    setConfirmSaveOpen(false);
    toast.success("Data wali mahasiswa berhasil disimpan.");
    navigate(backPath);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit Data Wali Mahasiswa"
        subtitle="Perbarui nama wali, nomor telepon wali, dan alamat wali"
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

      <Card title="Formulir Data Wali">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label="Nama Wali" htmlFor="nama_wali" required>
              <TextInput
                id="nama_wali"
                value={form.nama_wali}
                onChange={handleChange("nama_wali")}
                required
              />
            </FormField>

            <FormField label="No. Telp Wali" htmlFor="no_telp_wali" required>
              <TextInput
                id="no_telp_wali"
                mono
                value={form.no_telp_wali}
                onChange={handleChange("no_telp_wali")}
                required
              />
            </FormField>
          </div>

          <FormField label="Alamat Wali" htmlFor="alamat_wali" required>
            <TextareaInput
              id="alamat_wali"
              rows={3}
              value={form.alamat_wali}
              onChange={handleChange("alamat_wali")}
              required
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
        title="Simpan Perubahan Data Wali"
        confirmLabel="Ya, Simpan Perubahan"
        message="Apakah Anda yakin ingin menyimpan perubahan data wali mahasiswa ini?"
      />
    </div>
  );
}
