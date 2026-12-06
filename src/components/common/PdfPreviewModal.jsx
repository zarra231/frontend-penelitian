import { useMemo, useState } from "react";
import {
  Download,
  ExternalLink,
  FileText,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Modal from "./Modal";
import Button from "./Button";

function buildSimplePdfBlob(doc) {
  const title = String(doc?.nama_dok || "Dokumen SIPEN UIKA").replace(/[()\\]/g, "");
  const type = String(doc?.jenis_dokumen || "Dokumen Akademik").replace(/[()\\]/g, "");
  const note = String(doc?.keterangan || "Pratinjau dokumen arsip SIPEN UIKA Bogor.").replace(
    /[()\\]/g,
    ""
  );

  const streamContent = [
    "BT",
    "/F1 14 Tf",
    "50 760 Td",
    "(SIPEN UIKA - UNIVERSITAS IBN KHALDUN BOGOR) Tj",
    "0 -26 Td",
    "/F1 11 Tf",
    `(Nama Dokumen : ${title}) Tj`,
    "0 -18 Td",
    `(Jenis Dokumen: ${type}) Tj`,
    "0 -18 Td",
    `(Keterangan   : ${note}) Tj`,
    "ET",
  ].join("\n");

  const pdfText = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj
4 0 obj << /Length ${streamContent.length} >> stream
${streamContent}
endstream endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000241 00000 n 
0000000490 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
560
%%EOF`;

  return new Blob([pdfText], { type: "application/pdf" });
}

export default function PdfPreviewModal({ open, onClose, document: doc }) {
  const [zoom, setZoom] = useState(100);

  const hasEmbeddedPdf = useMemo(() => {
    const url = doc?.file_url || doc?.dataUrl || "";
    return (
      typeof url === "string" &&
      (url.startsWith("data:application/pdf") || url.startsWith("blob:"))
    );
  }, [doc]);

  const hasEmbeddedImage = useMemo(() => {
    const url = doc?.file_url || doc?.dataUrl || "";
    return typeof url === "string" && url.startsWith("data:image/");
  }, [doc]);

  const handleZoomIn = () => setZoom((z) => Math.min(150, z + 15));
  const handleZoomOut = () => setZoom((z) => Math.max(70, z - 15));

  const handleDownload = () => {
    if (!doc) return;
    const rawName = doc.file_name || doc.nama_dok || "dokumen-sipen-uika.pdf";
    const fileName = rawName.toLowerCase().endsWith(".pdf")
      ? rawName
      : `${rawName}.pdf`;

    const existingUrl = doc.file_url || doc.dataUrl;
    if (existingUrl && (existingUrl.startsWith("data:") || existingUrl.startsWith("blob:"))) {
      const a = window.document.createElement("a");
      a.href = existingUrl;
      a.download = fileName;
      a.click();
      return;
    }

    const blob = buildSimplePdfBlob(doc);
    const objectUrl = URL.createObjectURL(blob);
    const a = window.document.createElement("a");
    a.href = objectUrl;
    a.download = fileName;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  };

  if (!doc) return null;

  const isExternalLink = doc.source_type === "link" || Boolean(doc.external_url);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={doc.nama_dok || "Pratinjau Dokumen PDF"}
      subtitle={doc.jenis_dokumen || "Lampiran Dokumen Akademik"}
      size="xl"
      footer={
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              icon={ZoomOut}
              onClick={handleZoomOut}
              disabled={zoom <= 70}
            >
              Perkecil
            </Button>
            <span className="min-w-[52px] text-center font-mono text-xs font-semibold text-slate-700">
              {zoom}%
            </span>
            <Button
              size="sm"
              variant="outline"
              icon={ZoomIn}
              onClick={handleZoomIn}
              disabled={zoom >= 150}
            >
              Perbesar
            </Button>
          </div>

          <div className="flex items-center gap-2">
            {isExternalLink && doc.external_url ? (
              <a
                href={doc.external_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="sm" variant="primary" icon={ExternalLink}>
                  Buka Tautan
                </Button>
              </a>
            ) : (
              <Button
                size="sm"
                variant="primary"
                icon={Download}
                onClick={handleDownload}
              >
                Unduh PDF
              </Button>
            )}
            <Button size="sm" variant="softCancel" onClick={onClose}>
              Tutup
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-borderSoft bg-iceCanvas px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-slate-700">
            <FileText className="h-4 w-4 text-royal" strokeWidth={1.75} />
            <span className="font-mono font-medium">
              {doc.file_name || doc.external_url || doc.nama_dok}
            </span>
          </div>
          {doc.file_size_label && (
            <span className="font-mono text-[11px] text-slate-500">
              Ukuran: {doc.file_size_label}
            </span>
          )}
        </div>

        {/* Area Baca Netral */}
        <div className="max-h-[58vh] overflow-auto rounded-lg border border-borderSoft bg-slate-100 p-4">
          {hasEmbeddedPdf ? (
            <div
              className="mx-auto overflow-hidden rounded border border-slate-300 bg-white shadow-sm"
              style={{ width: `${zoom}%`, minWidth: "320px" }}
            >
              <iframe
                title={doc.nama_dok || "PDF Preview"}
                src={doc.file_url || doc.dataUrl}
                className="h-[52vh] w-full"
              />
            </div>
          ) : hasEmbeddedImage ? (
            <div
              className="mx-auto overflow-hidden rounded border border-slate-300 bg-white p-3 shadow-sm"
              style={{ width: `${zoom}%`, minWidth: "240px" }}
            >
              <img
                src={doc.file_url || doc.dataUrl}
                alt={doc.nama_dok || "Image Preview"}
                className="mx-auto max-h-[52vh] w-auto object-contain"
              />
            </div>
          ) : (
            <div
              className="mx-auto rounded-lg border border-slate-300 bg-white p-8 shadow-sm transition-all"
              style={{
                width: `${Math.min(100, zoom)}%`,
                transform: zoom > 100 ? `scale(${zoom / 100})` : undefined,
                transformOrigin: "top center",
              }}
            >
              <div className="border-b border-borderSoft pb-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-royal">
                  ARSIP DOKUMEN — SIPEN UIKA BOGOR
                </p>
                <h4 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
                  {doc.nama_dok || "Dokumen Pendukung"}
                </h4>
                <p className="mt-1 text-xs text-slate-500">
                  Kategori: {doc.jenis_dokumen || "-"}
                </p>
              </div>

              <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700">
                <p>
                  Halaman ini menampilkan pratinjau metadata berkas arsip yang
                  tersimpan pada sistem pencatatan LPPM Universitas Ibn Khaldun
                  Bogor.
                </p>
                <div className="rounded-xl border border-borderSoft bg-iceCanvas p-4 text-xs">
                  <p className="font-semibold text-slate-800">
                    Keterangan Dokumen:
                  </p>
                  <p className="mt-1 text-slate-600">
                    {doc.keterangan || "Tidak ada keterangan tambahan."}
                  </p>
                  {isExternalLink && doc.external_url && (
                    <p className="mt-2 font-mono text-royal break-all">
                      Tautan: {doc.external_url}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
