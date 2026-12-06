import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Info, Save } from "lucide-react";
import PageHeader from "../../layout/PageHeader";
import Card from "../../common/Card";
import Button from "../../common/Button";
import Combobox from "../../common/Combobox";
import UploadDokumenModal from "../../common/UploadDokumenModal";
import AnggotaTable from "../../common/AnggotaTable";
import ConfirmModal from "../../common/ConfirmModal";
import {
  DateInput,
  FormField,
  TextareaInput,
  TextInput,
} from "../../common/FormControls";
import { useAuth } from "../../../context/AuthContext";
import { useToast } from "../../../context/ToastContext";
import { getRecordPermissions } from "../../../config/permissions";
import {
  getKategoriCapaian,
  getKategoriHki,
  getKategoriPublikasi,
} from "../../../services/masterService";
import { getOpsiPenelitianForUser } from "../../../services/penelitianService";
import {
  create,
  getById,
  update,
} from "../../../services/publikasiService";
import { RevisiBanner } from "../SharedPanels";

const PUBLIKASI_PERAN_OPTIONS = ["Penulis", "Editor", "Penerjemah", "Penemu"];

function isNoneValue(val) {
  const cleaned = String(val || "")
    .replace(/[()]/g, "")
    .trim()
    .toLowerCase();
  return cleaned === "none" || cleaned === "";
}

function inferKategoriUtama(record) {
  const raw = String(
    record?.kategori_publikasi || record?.jenis_publikasi || ""
  )
    .trim()
    .toUpperCase();
  if (!raw || raw === "(NONE)" || raw === "NONE") return "";
  if (raw.includes("BUKU") || raw.includes("BOOK")) return "BUKU";
  if (raw.includes("PROSIDING")) return "PROSIDING";
  return "JURNAL";
}

export default function PublikasiForm({ role, mode = "create" }) {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = mode === "edit";
  const base = `/${role}/pelaksanaan-penelitian/publikasi-karya`;

  const validKategoriList = useMemo(
    () =>
      (getKategoriPublikasi() || []).filter((item) => {
        if (item.aktif === false) return false;
        const kat = item.nama_kategori || item.nama;
        const tingkatan = item.tingkatan || item.nama;
        return !isNoneValue(kat) && !isNoneValue(tingkatan);
      }),
    []
  );

  const kategoriUtamaOptions = useMemo(() => {
    const order = ["JURNAL", "BUKU", "PROSIDING"];
    const unique = Array.from(
      new Set(
        validKategoriList.map((i) => {
          if (i.nama_kategori) return i.nama_kategori;
          return inferKategoriUtama({ kategori_publikasi: i.nama });
        })
      )
    ).filter(Boolean);

    unique.sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });
    return unique.map((name) => ({ label: name, value: name }));
  }, [validKategoriList]);

  const penelitianOptions = useMemo(
    () => getOpsiPenelitianForUser(user),
    [user]
  );

  const [existingRecord, setExistingRecord] = useState(null);
  const [confirmReviseOpen, setConfirmReviseOpen] = useState(false);
  const [confirmEditOpen, setConfirmEditOpen] = useState(false);

  const [form, setForm] = useState({
    jenis: "", // JURNAL | BUKU | PROSIDING (Kategori Publikasi)
    kategori_id: "",
    jenis_publikasi: "",
    penelitian_terkait_id: "",
    penelitian_terkait_judul: "",
    judul_artikel: "",
    kategori_capaian: "",
    nama_jurnal: "",
    tautan_jurnal: "",
    tanggal_terbit: "",
    volume: "",
    nomor: "",
    halaman: "",
    jumlah_halaman: "",
    penerbit: "",
    doi: "",
    issn: "",
    e_issn: "",
    isbn: "",
    tautan_eksternal: "",
    keterangan: "",
  });

  const [dokumen, setDokumen] = useState([]);
  const [anggota, setAnggota] = useState({
    dosen: [],
    mahasiswa: [],
    external: [],
  });

  const kategoriCapaianOptions = useMemo(() => {
    const masterNames = [
      ...(getKategoriCapaian() || []),
      ...(getKategoriHki() || []),
    ]
      .filter((item) => item && item.aktif !== false && item.nama)
      .map((item) => String(item.nama).trim());

    const unique = Array.from(new Set(masterNames));
    if (form.kategori_capaian && !unique.includes(form.kategori_capaian)) {
      unique.unshift(form.kategori_capaian);
    }
    return unique.map((name) => ({ label: name, value: name }));
  }, [form.kategori_capaian]);

  const jenisTingkatanOptions = useMemo(() => {
    if (!form.jenis) return [];
    return validKategoriList
      .filter((item) => {
        const kat =
          item.nama_kategori ||
          inferKategoriUtama({ kategori_publikasi: item.nama });
        return kat === form.jenis;
      })
      .sort((a, b) => Number(a.point || 0) - Number(b.point || 0))
      .map((item) => {
        const tingkatan = item.tingkatan || item.nama;
        return {
          label:
            item.point !== undefined
              ? `${tingkatan} (${item.point || 0} Poin)`
              : tingkatan,
          value: item.id,
          tingkatan,
        };
      });
  }, [validKategoriList, form.jenis]);

  useEffect(() => {
    if (!isEdit || !id) return;
    const record = getById(id);
    if (!record) {
      toast.error("Data publikasi karya tidak ditemukan.");
      navigate(base, { replace: true });
      return;
    }

    const perm = getRecordPermissions(record, user);
    if (!perm.canEdit) {
      toast.error(
        "Anda hanya dapat mengubah publikasi ini saat berstatus Proses atau Ditolak."
      );
      navigate(`${base}/detail/${id}`, { replace: true });
      return;
    }

    const detectedJenis = inferKategoriUtama(record);
    const matchedOption =
      validKategoriList.find((k) => k.id === record.kategori_id) ||
      validKategoriList.find(
        (k) =>
          (k.tingkatan || k.nama).toLowerCase() ===
          String(record.jenis_publikasi || "").toLowerCase()
      ) ||
      validKategoriList.find((k) => {
        const kat =
          k.nama_kategori || inferKategoriUtama({ kategori_publikasi: k.nama });
        return kat === detectedJenis;
      });

    setExistingRecord(record);
    setForm({
      jenis: detectedJenis,
      kategori_id: record.kategori_id || matchedOption?.id || "",
      jenis_publikasi:
        record.jenis_publikasi || matchedOption?.tingkatan || "",
      penelitian_terkait_id: record.penelitian_terkait_id || "",
      penelitian_terkait_judul: record.penelitian_terkait_judul || "",
      judul_artikel: record.judul_artikel || "",
      kategori_capaian: record.kategori_capaian || "",
      nama_jurnal: record.nama_jurnal || "",
      tautan_jurnal: record.tautan_jurnal || "",
      tanggal_terbit: record.tanggal_terbit || "",
      volume: record.volume || "",
      nomor: record.nomor || "",
      halaman: record.halaman || "",
      jumlah_halaman: record.jumlah_halaman || "",
      penerbit: record.penerbit || "",
      doi: record.doi || "",
      issn: record.issn || "",
      e_issn: record.e_issn || "",
      isbn: record.isbn || "",
      tautan_eksternal: record.tautan_eksternal || "",
      keterangan: record.keterangan || "",
    });
    setDokumen(Array.isArray(record.dokumen) ? record.dokumen : []);
    setAnggota(record.anggota || { dosen: [], mahasiswa: [], external: [] });
  }, [isEdit, id, user, navigate, base, toast, validKategoriList]);

  const isBuku = form.jenis === "BUKU";
  const isProsiding = form.jenis === "PROSIDING";

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const validatePayload = () => {
    if (!form.jenis) {
      toast.error("Silakan pilih Kategori Publikasi terlebih dahulu.");
      return false;
    }
    if (!form.kategori_id && !form.jenis_publikasi) {
      toast.error("Silakan pilih Jenis Publikasi terlebih dahulu.");
      return false;
    }
    if (!form.judul_artikel.trim()) {
      toast.error("Judul Artikel wajib diisi.");
      return false;
    }
    if (!form.kategori_capaian) {
      toast.error("Kategori Capaian wajib diisi.");
      return false;
    }
    if (!form.tanggal_terbit) {
      toast.error("Tanggal Terbit wajib diisi.");
      return false;
    }

    if (isBuku && !form.penerbit.trim()) {
      toast.error("Penerbit wajib diisi untuk kategori Buku.");
      return false;
    }

    if (!isBuku && !form.nama_jurnal.trim()) {
      toast.error("Nama Jurnal / Prosiding wajib diisi.");
      return false;
    }

    if (dokumen.length === 0) {
      toast.error(
        "Minimal harus menambahkan 1 dokumen pendukung (klik Unggah Dokumen Baru)."
      );
      return false;
    }

    const allAuthors = [
      ...(anggota.dosen || []).filter((i) => i.user_id),
      ...(anggota.mahasiswa || []).filter((i) => i.user_id),
      ...(anggota.external || []).filter((i) => i.external_id || i.nama),
    ];

    if (allAuthors.length === 0) {
      toast.error("Minimal harus ada 1 penulis yang dipilih.");
      return false;
    }

    const correspondTotal = allAuthors.filter((a) =>
      Boolean(a.is_corresponding)
    ).length;
    if (correspondTotal > 1) {
      toast.error(
        "Hanya boleh ada 1 Corresponding Author di seluruh blok penulis."
      );
      return false;
    }

    return true;
  };

  const buildPayload = () => {
    const resolvedNamaJurnal = isBuku
      ? form.nama_jurnal.trim() || form.penerbit.trim() || "-"
      : form.nama_jurnal.trim();

    return {
      ...form,
      kategori_publikasi: form.jenis,
      nama_jurnal: resolvedNamaJurnal,
      dokumen,
      anggota,
    };
  };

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
      toast.success("Data publikasi karya berhasil diajukan.");
      navigate(`${base}/detail/${created.id}`);
    } catch (err) {
      toast.error(err.message || "Gagal menyimpan publikasi karya.");
    }
  };

  const handleConfirmRevision = () => {
    try {
      update(id, buildPayload(), user);
      toast.success(
        "Revisi publikasi karya berhasil disimpan dan dikirim ulang ke Reviewer."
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
      toast.success("Perubahan data publikasi karya berhasil disimpan.");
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
        title={isEdit ? "Revisi Publikasi Karya" : "Tambah Publikasi Karya"}
        subtitle="Catat publikasi jurnal ilmiah, prosiding, buku referensi, maupun book chapter"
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
              Publikasi Karya
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Lengkapi metadata bibliografi, dokumen artikel/buku, dan tim
              penulis
            </p>
          </div>

          <div className="space-y-5 p-5">
            {/* 1. KATEGORI PUBLIKASI */}
            <FormField label="Kategori Publikasi" required>
              <Combobox
                options={kategoriUtamaOptions}
                value={form.jenis}
                allowClear
                onChange={(val) => {
                  const nextJenis = val || "";
                  setForm((prev) => {
                    const currentStillValid = validKategoriList.some(
                      (k) =>
                        k.id === prev.kategori_id &&
                        (k.nama_kategori ||
                          inferKategoriUtama({
                            kategori_publikasi: k.nama,
                          })) === nextJenis
                    );
                    return {
                      ...prev,
                      jenis: nextJenis,
                      kategori_id: currentStillValid ? prev.kategori_id : "",
                      jenis_publikasi: currentStillValid
                        ? prev.jenis_publikasi
                        : "",
                    };
                  });
                }}
                placeholder="-- Pilih Kategori Publikasi --"
              />
            </FormField>

            {!form.jenis ? (
              <div className="rounded-xl border border-dashed border-borderSoft bg-iceCanvas/80 px-5 py-8 text-center">
                <Info
                  className="mx-auto mb-2 h-8 w-8 text-royal"
                  strokeWidth={1.75}
                />
                <p className="text-sm font-semibold text-slate-800">
                  Pilih Kategori Publikasi Terlebih Dahulu
                </p>
                <p className="mx-auto mt-1 max-w-xl text-xs leading-relaxed text-slate-500">
                  Seluruh isian Jenis Publikasi, Penelitian Terkait, metadata,
                  Dokumen, dan Penulis akan terbuka otomatis setelah Kategori
                  Publikasi dipilih.
                </p>
              </div>
            ) : (
              <>
                {/* 2. JENIS PUBLIKASI */}
                <FormField label="Jenis Publikasi" required>
                  <Combobox
                    options={jenisTingkatanOptions}
                    value={form.kategori_id}
                    allowClear
                    onChange={(val, opt) =>
                      setForm((prev) => ({
                        ...prev,
                        kategori_id: val || "",
                        jenis_publikasi: opt?.tingkatan || opt?.label || "",
                      }))
                    }
                    placeholder={`-- Pilih Jenis Publikasi (${form.jenis}) --`}
                  />
                </FormField>

                {/* 3. PENELITIAN TERKAIT */}
                <FormField label="Penelitian Terkait / Aktivitas Litabmas">
                  <Combobox
                    options={penelitianOptions}
                    value={form.penelitian_terkait_id}
                    allowClear
                    onChange={(val, opt) =>
                      setForm((prev) => ({
                        ...prev,
                        penelitian_terkait_id: val || "",
                        penelitian_terkait_judul: opt?.label || "",
                      }))
                    }
                    placeholder="-- Pilih Penelitian Terkait (Opsional) --"
                  />
                </FormField>

                {/* 4. JUDUL ARTIKEL */}
                <FormField
                  label="Judul Artikel"
                  htmlFor="judul_artikel"
                  required
                >
                  <TextInput
                    id="judul_artikel"
                    value={form.judul_artikel}
                    onChange={handleChange("judul_artikel")}
                    placeholder="Masukkan judul artikel / buku / prosiding"
                    required
                  />
                </FormField>

                {/* 5. KATEGORI CAPAIAN */}
                <FormField label="Kategori Capaian" required>
                  <Combobox
                    options={kategoriCapaianOptions}
                    value={form.kategori_capaian}
                    allowClear
                    onChange={(val) =>
                      setForm((prev) => ({
                        ...prev,
                        kategori_capaian: val || "",
                      }))
                    }
                    placeholder="-- Pilih Kategori Capaian --"
                  />
                </FormField>

                {/* 6. NAMA JURNAL / SERI BUKU / PROSIDING */}
                <FormField
                  label={
                    isBuku
                      ? "Nama Jurnal / Seri Buku"
                      : isProsiding
                      ? "Nama Jurnal / Prosiding"
                      : "Nama Jurnal"
                  }
                  htmlFor="nama_jurnal"
                  required={!isBuku}
                >
                  <TextInput
                    id="nama_jurnal"
                    value={form.nama_jurnal}
                    onChange={handleChange("nama_jurnal")}
                    placeholder={
                      isBuku
                        ? "Opsional untuk Buku (otomatis diisi Penerbit atau '-' bila kosong)"
                        : "Masukkan nama jurnal / prosiding"
                    }
                    required={!isBuku}
                  />
                </FormField>

                {/* 7. TAUTAN JURNAL */}
                <FormField label="Tautan Jurnal" htmlFor="tautan_jurnal">
                  <TextInput
                    id="tautan_jurnal"
                    type="url"
                    mono
                    value={form.tautan_jurnal}
                    onChange={handleChange("tautan_jurnal")}
                    placeholder="https://..."
                  />
                </FormField>

                {/* 8. TANGGAL TERBIT */}
                <FormField
                  label="Tanggal Terbit"
                  htmlFor="tanggal_terbit"
                  required
                >
                  <DateInput
                    id="tanggal_terbit"
                    value={form.tanggal_terbit}
                    onChange={handleChange("tanggal_terbit")}
                    required
                  />
                </FormField>

                {/* 9. VOLUME */}
                <FormField label="Volume" htmlFor="volume">
                  <TextInput
                    id="volume"
                    mono
                    value={form.volume}
                    onChange={handleChange("volume")}
                    placeholder="Contoh: 12"
                  />
                </FormField>

                {/* 10. NOMOR / EDISI */}
                <FormField
                  label={isBuku ? "Nomor / Edisi" : "Nomor"}
                  htmlFor="nomor"
                >
                  <TextInput
                    id="nomor"
                    mono
                    value={form.nomor}
                    onChange={handleChange("nomor")}
                    placeholder={isBuku ? "Contoh: Edisi 1" : "Contoh: 3"}
                  />
                </FormField>

                {/* 11. HALAMAN */}
                <FormField label="Halaman" htmlFor="halaman">
                  <TextInput
                    id="halaman"
                    mono
                    value={form.halaman}
                    onChange={handleChange("halaman")}
                    placeholder="Contoh: 48-53"
                  />
                </FormField>

                {/* 12. JUMLAH HALAMAN */}
                <FormField label="Jumlah Halaman" htmlFor="jumlah_halaman">
                  <TextInput
                    id="jumlah_halaman"
                    type="number"
                    min="1"
                    mono
                    value={form.jumlah_halaman}
                    onChange={handleChange("jumlah_halaman")}
                    placeholder="Contoh: 250"
                  />
                </FormField>

                {/* 13. PENERBIT / PENYELENGGARA */}
                <FormField
                  label="Penerbit / Penyelenggara"
                  htmlFor="penerbit"
                  required={isBuku}
                >
                  <TextInput
                    id="penerbit"
                    value={form.penerbit}
                    onChange={handleChange("penerbit")}
                    placeholder="Nama penerbit atau penyelenggara"
                    required={isBuku}
                  />
                </FormField>

                {/* 14. DOI */}
                <FormField label="DOI" htmlFor="doi">
                  <TextInput
                    id="doi"
                    mono
                    value={form.doi}
                    onChange={handleChange("doi")}
                    placeholder="Contoh: 10.1016/..."
                  />
                </FormField>

                {/* 15. ISSN */}
                <FormField label="ISSN" htmlFor="issn">
                  <TextInput
                    id="issn"
                    mono
                    value={form.issn}
                    onChange={handleChange("issn")}
                    placeholder="Contoh: 1234-5678"
                  />
                </FormField>

                {/* 16. E-ISSN */}
                <FormField label="E-ISSN" htmlFor="e_issn">
                  <TextInput
                    id="e_issn"
                    mono
                    value={form.e_issn}
                    onChange={handleChange("e_issn")}
                    placeholder="Contoh: 2345-6789"
                  />
                </FormField>

                {/* 17. ISBN */}
                <FormField label="ISBN" htmlFor="isbn">
                  <TextInput
                    id="isbn"
                    mono
                    value={form.isbn}
                    onChange={handleChange("isbn")}
                    placeholder="Contoh: 978-602-..."
                  />
                </FormField>

                {/* 18. TAUTAN EKSTERNAL */}
                <FormField
                  label="Tautan Eksternal"
                  htmlFor="tautan_eksternal"
                >
                  <TextInput
                    id="tautan_eksternal"
                    type="url"
                    mono
                    value={form.tautan_eksternal}
                    onChange={handleChange("tautan_eksternal")}
                    placeholder="https://..."
                  />
                </FormField>

                {/* 19. KETERANGAN */}
                <FormField label="Keterangan" htmlFor="keteranganPub">
                  <TextareaInput
                    id="keteranganPub"
                    rows={4}
                    value={form.keterangan}
                    onChange={handleChange("keterangan")}
                    placeholder="Keterangan / petunjuk akses"
                  />
                </FormField>
              </>
            )}
          </div>
        </div>

        {form.jenis && (
          <>
            <Card
              title="Dokumen *"
              subtitle="Unggah salinan artikel terbit, bukti korespondensi, atau dokumen pendukung lainnya"
            >
              <UploadDokumenModal documents={dokumen} onChange={setDokumen} />
            </Card>

            <Card
              title="Daftar Penulis & Kolaborator"
              subtitle="Kelola penulis Dosen, Mahasiswa, dan Kolaborator External (maksimal 1 Corresponding Author)"
            >
              <AnggotaTable
                mode="author"
                peranOptions={PUBLIKASI_PERAN_OPTIONS}
                value={anggota}
                onChange={setAnggota}
                currentUser={user}
              />
            </Card>
          </>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 rounded-xl border border-borderSoft bg-white px-5 py-4">
          <Button
            type="button"
            variant="cancel"
            onClick={() => navigate(isEdit ? `${base}/detail/${id}` : base)}
          >
            Batal
          </Button>
          {form.jenis && (
            <Button type="submit" variant="primary" icon={Save}>
              {isEdit
                ? Number(existingRecord?.status) === 2
                  ? "Simpan & Submit Ulang Revisi"
                  : "Simpan Perubahan"
                : "Konfirmasi"}
            </Button>
          )}
        </div>
      </form>

      <ConfirmModal
        open={confirmReviseOpen}
        onClose={() => setConfirmReviseOpen(false)}
        onConfirm={handleConfirmRevision}
        tone="revise"
        title="Submit Ulang Revisi Publikasi"
        confirmLabel="Simpan & Submit Ulang"
        message="Status publikasi akan diubah menjadi Proses (0) dan dikirim ulang ke Reviewer untuk diverifikasi. Lanjutkan?"
      />

      <ConfirmModal
        open={confirmEditOpen}
        onClose={() => setConfirmEditOpen(false)}
        onConfirm={handleConfirmEdit}
        tone="edit"
        title="Simpan Perubahan Publikasi"
        confirmLabel="Ya, Simpan Perubahan"
        message="Apakah Anda yakin ingin menyimpan perubahan pada data publikasi karya ini?"
      />
    </div>
  );
}
