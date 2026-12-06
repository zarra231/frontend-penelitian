import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import PageHeader from "../layout/PageHeader";
import Card from "../common/Card";
import Button from "../common/Button";
import ConfirmModal from "../common/ConfirmModal";
import { FormField, SelectInput, TextInput } from "../common/FormControls";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { getProfile, updateProfileSection } from "../../services/profilService";

export default function EditKependudukanView() {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const profile = getProfile(user);
  const initial = profile?.kependudukan || {};
  const [form, setForm] = useState({
    nik: initial.nik || "",
    agama: initial.agama || profile?.pribadi?.agama || "Islam",
    kewarganegaraan: initial.kewarganegaraan || "Indonesia (WNI)",
  });

  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);

  const backPath = `/${user?.role}/profil#kependudukan`;
  const handleChange = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nik.trim()) {
      toast.error("Nomor Induk Kependudukan (NIK) wajib diisi.");
      return;
    }
    setConfirmSaveOpen(true);
  };

  const handleConfirmSave = () => {
    updateProfileSection(user, "kependudukan", form);
    if (form.agama) {
      updateProfileSection(user, "pribadi", { agama: form.agama });
    }
    setConfirmSaveOpen(false);
    toast.success("Data kependudukan berhasil disimpan.");
    navigate(backPath);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit Data Kependudukan"
        subtitle="Perbarui NIK, agama, dan kewarganegaraan"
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

      <Card title="Formulir Kependudukan">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField
              label="Nomor Induk Kependudukan (NIK)"
              htmlFor="nik"
              required
            >
              <TextInput
                id="nik"
                mono
                maxLength={20}
                value={form.nik}
                onChange={handleChange("nik")}
                required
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

            <FormField
              label="Kewarganegaraan"
              htmlFor="kewarganegaraan"
              className="md:col-span-2"
            >
              <SelectInput
                id="kewarganegaraan"
                value={form.kewarganegaraan}
                onChange={handleChange("kewarganegaraan")}
                options={["Indonesia (WNI)", "Warga Negara Asing (WNA)"]}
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
        title="Simpan Perubahan Kependudukan"
        confirmLabel="Ya, Simpan Perubahan"
        message="Apakah Anda yakin ingin menyimpan perubahan data kependudukan ini?"
      />
    </div>
  );
}
