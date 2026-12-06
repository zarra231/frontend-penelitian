import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import PageHeader from "../layout/PageHeader";
import Card from "../common/Card";
import Button from "../common/Button";
import ConfirmModal from "../common/ConfirmModal";
import { FormField, TextareaInput, TextInput } from "../common/FormControls";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { ROLES } from "../../config/roles";
import { getProfile, updateProfileSection } from "../../services/profilService";

const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB

export default function EditLainyaView() {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const isMahasiswa = user?.role === ROLES.MAHASISWA;
  const ttdInputRef = useRef(null);
  const narasumberInputRef = useRef(null);

  const initial = getProfile(user)?.lainya || {};
  const [form, setForm] = useState({
    ...(isMahasiswa
      ? {
          pekerjaan: initial.pekerjaan || "",
          alamat_pekerjaan: initial.alamat_pekerjaan || "",
        }
      : {}),
    ttd_url: initial.ttd_url || "",
    ttd_nama: initial.ttd_nama || "",
    foto_narasumber_url: initial.foto_narasumber_url || "",
    foto_narasumber_nama: initial.foto_narasumber_nama || "",
  });

  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
  const [clearImageTarget, setClearImageTarget] = useState(null);

  const backPath = `/${user?.role}/profil#lainya`;

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleImagePick = (urlKey, nameKey, label) => (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error(`${label} harus berupa berkas gambar (JPG, PNG, WEBP).`);
      e.target.value = "";
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      toast.error(`Ukuran berkas ${label} maksimal 2 MB.`);
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        [urlKey]: String(reader.result || ""),
        [nameKey]: file.name,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleConfirmClearImage = () => {
    if (!clearImageTarget) return;
    const { urlKey, nameKey, ref, label } = clearImageTarget;
    setForm((prev) => ({ ...prev, [urlKey]: "", [nameKey]: "" }));
    if (ref?.current) ref.current.value = "";
    setClearImageTarget(null);
    toast.info(`${label} dihapus dari formulir.`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmSaveOpen(true);
  };

  const handleConfirmSave = () => {
    updateProfileSection(user, "lainya", form);
    setConfirmSaveOpen(false);
    toast.success("Data lainnya berhasil disimpan.");
    navigate(backPath);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit Data Lainnya"
        subtitle={
          isMahasiswa
            ? "Perbarui pekerjaan, alamat pekerjaan, tanda tangan digital (TTD), dan foto sebagai narasumber"
            : "Unggah tanda tangan digital (TTD) dan foto sebagai narasumber"
        }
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

      <Card
        title={
          isMahasiswa
            ? "Formulir Data Lainnya"
            : "Formulir TTD & Foto sebagai Narasumber"
        }
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {isMahasiswa && (
            <div className="space-y-4">
              <FormField label="Pekerjaan" htmlFor="pekerjaan">
                <TextInput
                  id="pekerjaan"
                  value={form.pekerjaan}
                  onChange={handleChange("pekerjaan")}
                  placeholder="Contoh: Asisten Riset / Staf / Freelancer"
                />
              </FormField>

              <FormField label="Alamat Pekerjaan" htmlFor="alamat_pekerjaan">
                <TextareaInput
                  id="alamat_pekerjaan"
                  rows={2}
                  value={form.alamat_pekerjaan}
                  onChange={handleChange("alamat_pekerjaan")}
                  placeholder="Masukkan alamat tempat bekerja"
                />
              </FormField>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* TTD */}
            <FormField
              label="TTD"
              htmlFor="ttdUploadInput"
              hint="Format gambar JPG, PNG, atau WEBP (maks. 2 MB)."
            >
              <input
                ref={ttdInputRef}
                id="ttdUploadInput"
                type="file"
                accept="image/*"
                onChange={handleImagePick("ttd_url", "ttd_nama", "TTD")}
                className="uika-input file:mr-3 file:rounded-lg file:border-0 file:bg-softBlue file:px-3 file:py-1 file:text-xs file:font-semibold file:text-royal"
              />
              {form.ttd_url ? (
                <div className="mt-3 space-y-2 rounded-xl border border-borderSoft bg-iceCanvas/60 p-3">
                  <div className="flex h-40 items-center justify-center overflow-hidden rounded-lg border border-borderSoft bg-white p-2">
                    <img
                      src={form.ttd_url}
                      alt="Pratinjau TTD"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-[11px] text-slate-600">
                      {form.ttd_nama || "TTD tersimpan"}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setClearImageTarget({
                          urlKey: "ttd_url",
                          nameKey: "ttd_nama",
                          ref: ttdInputRef,
                          label: "TTD",
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-danger-border bg-danger-soft px-2 py-1 text-[11px] font-semibold text-danger-dark hover:bg-red-200/70"
                    >
                      <Trash2 className="h-3 w-3" strokeWidth={1.75} />
                      Hapus
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-3 flex h-40 items-center justify-center rounded-xl border border-dashed border-borderSoft bg-iceCanvas/60 text-xs text-slate-400">
                  Belum ada TTD dipilih.
                </div>
              )}
            </FormField>

            {/* Foto sebagai Narasumber */}
            <FormField
              label="Foto sebagai Narasumber"
              htmlFor="fotoNarasumberInput"
              hint="Format gambar JPG, PNG, atau WEBP (maks. 2 MB)."
            >
              <input
                ref={narasumberInputRef}
                id="fotoNarasumberInput"
                type="file"
                accept="image/*"
                onChange={handleImagePick(
                  "foto_narasumber_url",
                  "foto_narasumber_nama",
                  "Foto sebagai Narasumber"
                )}
                className="uika-input file:mr-3 file:rounded-lg file:border-0 file:bg-softBlue file:px-3 file:py-1 file:text-xs file:font-semibold file:text-royal"
              />
              {form.foto_narasumber_url ? (
                <div className="mt-3 space-y-2 rounded-xl border border-borderSoft bg-iceCanvas/60 p-3">
                  <div className="flex h-40 items-center justify-center overflow-hidden rounded-lg border border-borderSoft bg-white p-2">
                    <img
                      src={form.foto_narasumber_url}
                      alt="Pratinjau Foto Narasumber"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-[11px] text-slate-600">
                      {form.foto_narasumber_nama || "Foto tersimpan"}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setClearImageTarget({
                          urlKey: "foto_narasumber_url",
                          nameKey: "foto_narasumber_nama",
                          ref: narasumberInputRef,
                          label: "Foto sebagai Narasumber",
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-danger-border bg-danger-soft px-2 py-1 text-[11px] font-semibold text-danger-dark hover:bg-red-200/70"
                    >
                      <Trash2 className="h-3 w-3" strokeWidth={1.75} />
                      Hapus
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-3 flex h-40 items-center justify-center rounded-xl border border-dashed border-borderSoft bg-iceCanvas/60 text-xs text-slate-400">
                  Belum ada foto sebagai narasumber dipilih.
                </div>
              )}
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
        title="Simpan Perubahan Data Lainnya"
        confirmLabel="Ya, Simpan Perubahan"
        message="Apakah Anda yakin ingin menyimpan perubahan pada bagian lainnya ini?"
      />

      <ConfirmModal
        open={Boolean(clearImageTarget)}
        onClose={() => setClearImageTarget(null)}
        onConfirm={handleConfirmClearImage}
        tone="danger"
        title={`Hapus ${clearImageTarget?.label || "Berkas"}`}
        confirmLabel="Ya, Hapus"
        message={`Apakah Anda yakin ingin menghapus ${clearImageTarget?.label || "berkas ini"} dari formulir?`}
      />
    </div>
  );
}
