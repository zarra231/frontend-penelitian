import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, UserPlus } from "lucide-react";
import Modal from "./Modal";
import Button from "./Button";
import {
  DateInput,
  FormField,
  SelectInput,
  TextareaInput,
  TextInput,
} from "./FormControls";
import { createKolaboratorExternal } from "../../services/masterService";
import { useToast } from "../../context/ToastContext";

const INITIAL_FORM = {
  nama: "",
  instansi: "",
  negara: "Indonesia",
  jenkel: "",
  nik: "",
  tempat_lahir: "",
  tanggal_lahir: "",
  email: "",
  no_hp: "",
  jalan: "",
  rt: "",
  rw: "",
  desa_kelurahan: "",
  kota_kabupaten: "",
  provinsi: "",
  kode_pos: "",
};

const NEGARA_OPTIONS = [
  { label: "Indonesia", value: "Indonesia" },
  { label: "Singapura", value: "Singapura" },
  { label: "Malaysia", value: "Malaysia" },
  { label: "Filipina", value: "Filipina" },
  { label: "Thailand", value: "Thailand" },
  { label: "Vietnam", value: "Vietnam" },
  { label: "Brunei Darussalam", value: "Brunei Darussalam" },
  { label: "Jepang", value: "Jepang" },
  { label: "Australia", value: "Australia" },
  { label: "Lainnya", value: "Lainnya" },
];

const NUMERIC_FIELDS = new Set(["nik", "no_hp", "rt", "rw", "kode_pos"]);

export default function ModalKolaboratorExternal({
  open,
  onClose,
  initialName = "",
  onSuccess,
}) {
  const toast = useToast();

  const [form, setForm] = useState(INITIAL_FORM);
  const [conflict, setConflict] = useState(null); // { code, message, existing }

  useEffect(() => {
    if (open) {
      setForm({
        ...INITIAL_FORM,
        nama: initialName || "",
      });
      setConflict(null);
    }
  }, [open, initialName]);

  const handleClose = () => {
    setForm(INITIAL_FORM);
    setConflict(null);
    onClose?.();
  };

  const handleChange = (key) => (e) => {
    const raw = e?.target?.value ?? "";
    const nextValue = NUMERIC_FIELDS.has(key) ? raw.replace(/\D/g, "") : raw;
    setForm((prev) => ({ ...prev, [key]: nextValue }));
    if (conflict) setConflict(null);
  };

  const handleSubmit = (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();

    if (!form.nama?.trim()) {
      toast.error("Nama lengkap wajib diisi.");
      return;
    }
    if (!form.instansi?.trim()) {
      toast.error("Instansi asal wajib diisi.");
      return;
    }
    if (!form.nik?.trim()) {
      toast.error("NIK / No. Identitas wajib diisi.");
      return;
    }
    if (!form.negara) {
      toast.error("Negara wajib dipilih.");
      return;
    }

    try {
      const created = createKolaboratorExternal(form, { force: false });
      toast.success("Kolaborator eksternal berhasil ditambahkan.");
      setForm(INITIAL_FORM);
      onSuccess?.(created);
      onClose?.();
    } catch (err) {
      if (
        err.code === "DUPLICATE_NIK" ||
        err.code === "SIMILAR_COLLABORATOR"
      ) {
        setConflict({
          code: err.code,
          message: err.message,
          existing: err.existing,
        });
        return;
      }
      toast.error(err.message || "Gagal menambahkan kolaborator eksternal.");
    }
  };

  const handleForceSave = () => {
    try {
      const created = createKolaboratorExternal(form, { force: true });
      toast.success(
        `Kolaborator "${created.nama}" berhasil disimpan sebagai data baru.`
      );
      setForm(INITIAL_FORM);
      onSuccess?.(created);
      onClose?.();
    } catch (err) {
      toast.error(err.message || "Gagal menyimpan data kolaborator.");
    }
  };

  const handlePickExisting = () => {
    if (!conflict?.existing) return;
    toast.info(`Menggunakan data kolaborator ${conflict.existing.nama}.`);
    setForm(INITIAL_FORM);
    onSuccess?.(conflict.existing);
    onClose?.();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Tambah Kolaborator Eksternal"
      subtitle="Lengkapi data identitas, kontak, dan alamat peneliti mitra dari luar UIKA Bogor"
      size="lgWide"
      footer={
        <>
          <Button type="button" variant="softCancel" onClick={handleClose}>
            Batal
          </Button>
          <Button
            type="button"
            variant="softPrimary"
            icon={UserPlus}
            onClick={handleSubmit}
          >
            Simpan
          </Button>
        </>
      }
    >
      <div
        onKeyDown={(e) => {
          if (e.key === "Enter" && e.target?.tagName === "INPUT") {
            e.preventDefault();
            e.stopPropagation();
            handleSubmit(e);
          }
        }}
        className="space-y-6"
      >
        {conflict && (
          <div className="rounded-xl border border-warning-border bg-warning-soft p-4 text-xs text-warning-dark">
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-warning"
                strokeWidth={1.75}
              />
              <div className="flex-1 space-y-2">
                <p className="font-semibold">
                  {conflict.code === "DUPLICATE_NIK"
                    ? "Kolaborator dengan NIK ini sudah terdaftar"
                    : "Apakah ini orang yang sama?"}
                </p>
                <p className="leading-relaxed text-warning-dark">
                  {conflict.message}
                </p>
                {conflict.existing && (
                  <div className="rounded-lg border border-warning-border bg-white px-3 py-2 text-slate-800">
                    <p className="font-semibold">{conflict.existing.nama}</p>
                    <p className="text-[11px] text-slate-600">
                      {conflict.existing.instansi} ({conflict.existing.negara}) —{" "}
                      <span className="font-mono">
                        NIK: {conflict.existing.nik}
                      </span>
                    </p>
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Button
                    type="button"
                    size="sm"
                    variant="primary"
                    icon={CheckCircle2}
                    onClick={handlePickExisting}
                  >
                    {conflict.code === "DUPLICATE_NIK"
                      ? "Gunakan Data Ini"
                      : "Pakai yang Ada"}
                  </Button>
                  {conflict.code === "SIMILAR_COLLABORATOR" && (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={handleForceSave}
                    >
                      Tetap Tambah Baru
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Data Identitas & Kontak */}
        <div>
          <h4 className="mb-3 border-b border-borderSoft pb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Data Identitas &amp; Kontak
          </h4>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label="Nama Lengkap" htmlFor="extNama" required>
              <TextInput
                id="extNama"
                value={form.nama}
                onChange={handleChange("nama")}
                placeholder="Masukkan nama lengkap kolaborator"
                required
              />
            </FormField>

            <FormField label="Instansi Asal" htmlFor="extInstansi" required>
              <TextInput
                id="extInstansi"
                value={form.instansi}
                onChange={handleChange("instansi")}
                placeholder="Contoh: Universitas Indonesia, PT Maju Bersama, dsb."
                required
              />
            </FormField>

            <FormField label="NIK / No. Identitas" htmlFor="extNik" required>
              <TextInput
                id="extNik"
                mono
                inputMode="numeric"
                pattern="[0-9]*"
                value={form.nik}
                onChange={handleChange("nik")}
                placeholder="Contoh: 3201012345670001"
                required
              />
            </FormField>

            <FormField label="Negara" htmlFor="extNegara" required>
              <SelectInput
                id="extNegara"
                value={form.negara}
                onChange={handleChange("negara")}
                options={NEGARA_OPTIONS}
                searchable
                placeholder="Pilih negara..."
              />
            </FormField>

            <FormField label="Jenis Kelamin">
              <div className="flex h-10 items-center gap-6">
                <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
                  <input
                    type="radio"
                    name="jenkel"
                    value="Laki-Laki"
                    checked={form.jenkel === "Laki-Laki"}
                    onChange={handleChange("jenkel")}
                    className="h-4 w-4 border-inputBorder text-royal focus:ring-royal"
                  />
                  Laki-Laki
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
                  <input
                    type="radio"
                    name="jenkel"
                    value="Perempuan"
                    checked={form.jenkel === "Perempuan"}
                    onChange={handleChange("jenkel")}
                    className="h-4 w-4 border-inputBorder text-royal focus:ring-royal"
                  />
                  Perempuan
                </label>
                {form.jenkel && (
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, jenkel: "" }))}
                    className="text-xs text-slate-400 underline hover:text-danger"
                  >
                    Reset
                  </button>
                )}
              </div>
            </FormField>

            <FormField label="Tempat Lahir" htmlFor="extTempatLahir">
              <TextInput
                id="extTempatLahir"
                value={form.tempat_lahir}
                onChange={handleChange("tempat_lahir")}
                placeholder="Kota Kelahiran"
              />
            </FormField>

            <FormField label="Tanggal Lahir" htmlFor="extTanggalLahir">
              <DateInput
                id="extTanggalLahir"
                value={form.tanggal_lahir}
                onChange={handleChange("tanggal_lahir")}
              />
            </FormField>

            <FormField label="Email" htmlFor="extEmail">
              <TextInput
                id="extEmail"
                type="email"
                mono
                value={form.email}
                onChange={handleChange("email")}
                placeholder="nama@email.com"
              />
            </FormField>

            <FormField label="No. HP" htmlFor="extHp">
              <TextInput
                id="extHp"
                mono
                inputMode="numeric"
                pattern="[0-9]*"
                value={form.no_hp}
                onChange={handleChange("no_hp")}
                placeholder="08123456789"
              />
            </FormField>
          </div>
        </div>

        {/* Data Alamat */}
        <div>
          <h4 className="mb-3 border-b border-borderSoft pb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Data Alamat
          </h4>
          <div className="space-y-4">
            <FormField label="Alamat Lengkap / Jalan" htmlFor="extJalan">
              <TextareaInput
                id="extJalan"
                rows={2}
                value={form.jalan}
                onChange={handleChange("jalan")}
                placeholder="Masukkan nama jalan, nomor rumah, gedung, dsb."
              />
            </FormField>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <FormField label="RT" htmlFor="extRt">
                <TextInput
                  id="extRt"
                  mono
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={4}
                  value={form.rt}
                  onChange={handleChange("rt")}
                  placeholder="Contoh: 001"
                />
              </FormField>
              <FormField label="RW" htmlFor="extRw">
                <TextInput
                  id="extRw"
                  mono
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={4}
                  value={form.rw}
                  onChange={handleChange("rw")}
                  placeholder="Contoh: 002"
                />
              </FormField>
              <FormField label="Kode Pos" htmlFor="extKodePos">
                <TextInput
                  id="extKodePos"
                  mono
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={6}
                  value={form.kode_pos}
                  onChange={handleChange("kode_pos")}
                  placeholder="Contoh: 12345"
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <FormField label="Desa / Kelurahan" htmlFor="extDesaKel">
                <TextInput
                  id="extDesaKel"
                  value={form.desa_kelurahan}
                  onChange={handleChange("desa_kelurahan")}
                  placeholder="Kelurahan / Desa"
                />
              </FormField>
              <FormField label="Kota / Kabupaten" htmlFor="extKotaKab">
                <TextInput
                  id="extKotaKab"
                  value={form.kota_kabupaten}
                  onChange={handleChange("kota_kabupaten")}
                  placeholder="Kota / Kabupaten"
                />
              </FormField>
              <FormField label="Provinsi" htmlFor="extProvinsi">
                <TextInput
                  id="extProvinsi"
                  value={form.provinsi}
                  onChange={handleChange("provinsi")}
                  placeholder="Provinsi"
                />
              </FormField>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
