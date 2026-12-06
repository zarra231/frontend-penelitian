import { useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Eye,
  FileText,
  Link2,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import Modal from "./Modal";
import ConfirmModal from "./ConfirmModal";
import Button from "./Button";
import Combobox from "./Combobox";
import PdfPreviewModal from "./PdfPreviewModal";
import { FormField, TextInput } from "./FormControls";
import { getJenisDokumen } from "../../services/masterService";
import { useToast } from "../../context/ToastContext";

const MAX_FILE_BYTES = 20 * 1024 * 1024; // 20 MB
const ALLOWED_EXTENSIONS = [
  "pdf",
  "jpg",
  "jpeg",
  "png",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "txt",
];

function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function UploadDokumenDialog({ open, onClose, onAdd }) {
  const toast = useToast();
  const fileInputRef = useRef(null);

  const [jenisDokumen, setJenisDokumen] = useState("");
  const [namaDok, setNamaDok] = useState("");
  const [keterangan, setKeterangan] = useState("");
  const [externalUrl, setExternalUrl] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const jenisOptions = useMemo(
    () =>
      getJenisDokumen()
        .filter((j) => j.aktif !== false)
        .map((j) => ({ value: j.nama, label: j.nama })),
    [open]
  );

  const resetForm = () => {
    setJenisDokumen("");
    setNamaDok("");
    setKeterangan("");
    setExternalUrl("");
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClose = () => {
    resetForm();
    onClose?.();
  };

  const handleFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.includes(".")
      ? file.name.split(".").pop().toLowerCase()
      : "";

    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      toast.error(
        "Format file harus berupa pdf, jpg, jpeg, png, doc, docx, xls, xlsx, atau txt."
      );
      e.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      toast.error("Ukuran file maksimal 20 MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setSelectedFile({
        file_name: file.name,
        file_size: file.size,
        file_size_label: formatBytes(file.size),
        file_url: String(reader.result || ""),
      });
      if (!namaDok.trim()) {
        setNamaDok(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddDocument = (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    const trimmedUrl = externalUrl.trim();

    if (!selectedFile && !trimmedUrl) {
      toast.error("Isi minimal salah satu antara File atau Tautan Dokumen.");
      return;
    }

    if (trimmedUrl && !/^https?:\/\//i.test(trimmedUrl)) {
      toast.error(
        "Masukkan tautan dokumen yang valid (diawali http:// atau https://)."
      );
      return;
    }

    if (!String(jenisDokumen || "").trim()) {
      toast.error("Jenis Dokumen wajib dipilih.");
      return;
    }

    if (!namaDok.trim()) {
      toast.error("Nama Dokumen wajib diisi.");
      return;
    }

    const finalNama = namaDok.trim();
    const hasFile = Boolean(selectedFile);

    const newDoc = {
      id: `dok-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      jenis_dokumen: String(jenisDokumen).trim(),
      nama_dok: finalNama,
      keterangan: keterangan.trim(),
      source_type: hasFile ? "file" : "link",
      file_name: hasFile ? selectedFile.file_name : "",
      file_size_label: hasFile
        ? selectedFile.file_size_label
        : "Tautan Eksternal",
      file_url: hasFile ? selectedFile.file_url : "",
      external_url: trimmedUrl,
      uploaded_at: new Date().toISOString().slice(0, 10),
    };

    onAdd?.(newDoc);
    toast.success(`Dokumen "${finalNama}" berhasil ditambahkan.`);
    resetForm();
    onClose?.();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Unggah Dokumen"
      subtitle="(Maksimal ukuran file : 20 MB) Isi minimal salah satu antara File atau Tautan Dokumen."
      size="mdWide"
      footer={
        <>
          <Button type="button" variant="softCancel" onClick={handleClose}>
            Batal
          </Button>
          <Button
            type="button"
            variant="softPrimary"
            icon={Upload}
            onClick={handleAddDocument}
          >
            Tambahkan Dokumen
          </Button>
        </>
      }
    >
      <div
        onKeyDown={(e) => {
          if (e.key === "Enter" && e.target?.tagName === "INPUT") {
            e.preventDefault();
            e.stopPropagation();
            handleAddDocument(e);
          }
        }}
        className="space-y-4"
      >
        <FormField label="File" htmlFor="pdfUploadInput">
          <p className="text-xs text-slate-500">
            (Jenis file: pdf, jpg, jpeg, png, doc, docx, xls, xlsx, txt)
          </p>
          <input
            ref={fileInputRef}
            id="pdfUploadInput"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx,.txt"
            onChange={handleFilePick}
            className="uika-input file:mr-3 file:rounded-lg file:border-0 file:bg-softBlue file:px-3 file:py-1 file:text-xs file:font-semibold file:text-royal"
          />
          {selectedFile && (
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-success-border bg-success-soft px-2.5 py-1 text-xs font-medium text-success-dark">
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0"
                strokeWidth={1.75}
              />
              <span className="font-mono">
                Berkas siap: {selectedFile.file_name}
              </span>
            </div>
          )}
        </FormField>

        <FormField label="Jenis Dokumen" required>
          <Combobox
            inlineSearch
            allowClear
            options={jenisOptions}
            value={jenisDokumen}
            onChange={(val) => setJenisDokumen(val)}
            placeholder="-- Pilih Jenis Dokumen --"
            emptyText="Jenis dokumen tidak ditemukan"
          />
        </FormField>

        <FormField label="Nama Dokumen" htmlFor="namaDokInput" required>
          <TextInput
            id="namaDokInput"
            value={namaDok}
            onChange={(e) => setNamaDok(e.target.value)}
            placeholder="Masukkan nama/judul dokumen"
            required
          />
        </FormField>

        <FormField label="Keterangan" htmlFor="keteranganDokInput">
          <TextInput
            id="keteranganDokInput"
            value={keterangan}
            onChange={(e) => setKeterangan(e.target.value)}
            placeholder="Contoh: Proposal Penelitian / Laporan"
          />
        </FormField>

        <FormField label="Tautan Dokumen" htmlFor="docExternalUrl">
          <TextInput
            id="docExternalUrl"
            type="url"
            mono
            value={externalUrl}
            onChange={(e) => setExternalUrl(e.target.value)}
            placeholder="https://..."
          />
        </FormField>
      </div>
    </Modal>
  );
}

export default function UploadDokumenModal({
  documents = [],
  onChange,
  readOnly = false,
  buttonLabel = "Unggah Dokumen Baru",
  defaultOpen = false,
}) {
  const toast = useToast();
  const [modalOpen, setModalOpen] = useState(Boolean(defaultOpen));
  const [previewDoc, setPreviewDoc] = useState(null);
  const [deleteDocTarget, setDeleteDocTarget] = useState(null);

  const handleConfirmRemove = () => {
    if (!deleteDocTarget) return;
    onChange?.(documents.filter((item) => item.id !== deleteDocTarget.id));
    toast.info("Lampiran dokumen dihapus dari daftar.");
    setDeleteDocTarget(null);
  };

  return (
    <div className="space-y-3">
      {!readOnly && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-slate-500">
            Mendukung multi-dokumen (pdf, jpg, png, doc, xls, txt maks. 20 MB)
            atau tautan dokumen resmi.
          </p>
          <Button
            type="button"
            variant="primary"
            size="sm"
            icon={Plus}
            onClick={() => setModalOpen(true)}
          >
            {buttonLabel}
          </Button>
        </div>
      )}

      {documents.length === 0 ? (
        <div className="rounded-xl border border-dashed border-borderSoft bg-iceCanvas/70 px-4 py-6 text-center text-xs text-slate-500">
          Belum ada dokumen lampiran yang diunggah.
        </div>
      ) : (
        <div className="divide-y divide-borderMuted overflow-hidden rounded-xl border border-borderSoft bg-white">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
            >
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-borderSoft bg-softBlue text-royal">
                  {doc.source_type === "link" || doc.external_url ? (
                    <Link2 className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <FileText className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {doc.nama_dok}
                    </p>
                    {doc.jenis_dokumen && (
                      <span className="rounded-md border border-borderSoft bg-softBlue px-2 py-0.5 text-[11px] font-medium text-royal">
                        {doc.jenis_dokumen}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-slate-500">
                    {doc.external_url || doc.file_name || "-"}{" "}
                    {doc.file_size_label ? `(${doc.file_size_label})` : ""}
                  </p>
                  {doc.keterangan && (
                    <p className="mt-1 text-xs text-slate-600">
                      {doc.keterangan}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  icon={Eye}
                  onClick={() => setPreviewDoc(doc)}
                >
                  Pratinjau
                </Button>
                {!readOnly && (
                  <button
                    type="button"
                    onClick={() => setDeleteDocTarget(doc)}
                    aria-label="Hapus dokumen"
                    className="inline-flex items-center gap-1 rounded-lg border border-danger-border bg-danger-soft px-2.5 py-1.5 text-xs font-medium text-danger-dark transition-colors hover:bg-red-200/70"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Hapus
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <UploadDokumenDialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={(newDoc) => onChange?.([...documents, newDoc])}
      />

      <PdfPreviewModal
        open={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        document={previewDoc}
      />

      <ConfirmModal
        open={Boolean(deleteDocTarget)}
        onClose={() => setDeleteDocTarget(null)}
        onConfirm={handleConfirmRemove}
        tone="danger"
        title="Hapus Lampiran Dokumen"
        confirmLabel="Ya, Hapus"
        message={`Apakah Anda yakin ingin menghapus lampiran "${deleteDocTarget?.nama_dok}" dari daftar?`}
      />
    </div>
  );
}
