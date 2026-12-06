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

export default function EditKeluargaView() {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const initial = getProfile(user)?.keluarga || {};
  const [form, setForm] = useState({
    status_perkawinan:
      initial.status_perkawinan || initial.status_hubungan || "Belum Menikah",
    nama_pasangan: initial.nama_pasangan || "",
    nip_pasangan: initial.nip_pasangan || "",
    pekerjaan_pasangan: initial.pekerjaan_pasangan || "",
    terhitung_mulai_tgl_pns_pasangan:
      initial.terhitung_mulai_tgl_pns_pasangan || "",
  });

  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);

  const backPath = `/${user?.role}/profil#keluarga`;
  const handleChange = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmSaveOpen(true);
  };

  const handleConfirmSave = () => {
    updateProfileSection(user, "keluarga", form);
    setConfirmSaveOpen(false);
    toast.success("Data keluarga berhasil disimpan.");
    navigate(backPath);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit Data Keluarga"
        subtitle="Perbarui status perkawinan dan informasi pasangan"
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

      <Card title="Formulir Data Keluarga">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField
              label="Status Perkawinan"
              htmlFor="status_perkawinan"
              required
            >
              <SelectInput
                id="status_perkawinan"
                value={form.status_perkawinan}
                onChange={handleChange("status_perkawinan")}
                options={[
                  "Belum Menikah",
                  "Sudah Menikah",
                  "Cerai Hidup",
                  "Cerai Mati",
                ]}
              />
            </FormField>

            <FormField label="Nama Pasangan" htmlFor="nama_pasangan">
              <TextInput
                id="nama_pasangan"
                value={form.nama_pasangan}
                onChange={handleChange("nama_pasangan")}
              />
            </FormField>

            <FormField label="NIP Pasangan" htmlFor="nip_pasangan">
              <TextInput
                id="nip_pasangan"
                mono
                value={form.nip_pasangan}
                onChange={handleChange("nip_pasangan")}
              />
            </FormField>

            <FormField label="Pekerjaan Pasangan" htmlFor="pekerjaan_pasangan">
              <TextInput
                id="pekerjaan_pasangan"
                value={form.pekerjaan_pasangan}
                onChange={handleChange("pekerjaan_pasangan")}
              />
            </FormField>

            <FormField
              label="Terhitung Mulai Tanggal PNS Pasangan"
              htmlFor="terhitung_mulai_tgl_pns_pasangan"
              className="md:col-span-2"
            >
              <TextInput
                id="terhitung_mulai_tgl_pns_pasangan"
                value={form.terhitung_mulai_tgl_pns_pasangan}
                onChange={handleChange("terhitung_mulai_tgl_pns_pasangan")}
                placeholder="Contoh: 2 Februari 2024"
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
        title="Simpan Perubahan Data Keluarga"
        confirmLabel="Ya, Simpan Perubahan"
        message="Apakah Anda yakin ingin menyimpan perubahan data keluarga ini?"
      />
    </div>
  );
}
