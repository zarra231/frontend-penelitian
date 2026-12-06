import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, Pencil } from "lucide-react";
import PageHeader from "../../layout/PageHeader";
import Card from "../../common/Card";
import Button from "../../common/Button";
import Accordion from "../../common/Accordion";
import UploadDokumenModal from "../../common/UploadDokumenModal";
import AnggotaTable from "../../common/AnggotaTable";
import StatusBadge from "../../common/StatusBadge";
import ReviewDecisionPanel from "../../reviewer/ReviewDecisionPanel";
import { useAuth } from "../../../context/AuthContext";
import { getRecordPermissions } from "../../../config/permissions";
import { getById } from "../../../services/publikasiService";
import { RevisiBanner, RiwayatRevisiPanel } from "../SharedPanels";

const BOOK_TYPES = ["Buku referensi", "Book chapter", "Buku Referensi", "Buku Monograf"];
const PUBLIKASI_PERAN_OPTIONS = ["Penulis", "Editor", "Penerjemah", "Penemu"];

export default function PublikasiDetailView({ role, mode = "user" }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const [refreshTick, setRefreshTick] = useState(0);

  const record = getById(id);
  const perm = getRecordPermissions(record, user);
  const isUserMode = mode === "user" || mode === "admin";
  const base = `/${role}/pelaksanaan-penelitian/publikasi-karya`;

  useEffect(() => {
    if (!record || !perm.canView) {
      navigate("/403", { replace: true });
    }
  }, [record, perm.canView, navigate, refreshTick]);

  if (!record || !perm.canView) return null;

  const katUpper = String(record.kategori_publikasi || "").toUpperCase();
  const isBookType =
    katUpper === "BUKU" ||
    BOOK_TYPES.some((t) =>
      String(record.jenis_publikasi || "")
        .toLowerCase()
        .includes(t.toLowerCase())
    );
  const isProsiding =
    katUpper === "PROSIDING" ||
    String(record.jenis_publikasi || "").toLowerCase().includes("prosiding");

  const metaFields = [
    { label: "Kategori Publikasi", value: record.kategori_publikasi },
    { label: "Jenis Publikasi", value: record.jenis_publikasi },
    {
      label: "Penelitian Terkait / Aktivitas Litabmas",
      value: record.penelitian_terkait_judul || "-",
    },
    { label: "Judul Artikel", value: record.judul_artikel },
    { label: "Kategori Capaian", value: record.kategori_capaian },
    {
      label: isBookType
        ? "Nama Jurnal / Seri Buku"
        : isProsiding
        ? "Nama Jurnal / Prosiding"
        : "Nama Jurnal",
      value: record.nama_jurnal,
    },
    { label: "Tautan Jurnal", value: record.tautan_jurnal, mono: true },
    { label: "Tanggal Terbit", value: record.tanggal_terbit, mono: true },
    { label: "Volume", value: record.volume, mono: true },
    {
      label: isBookType ? "Nomor / Edisi" : "Nomor",
      value: record.nomor,
      mono: true,
    },
    { label: "Halaman", value: record.halaman, mono: true },
    { label: "Jumlah Halaman", value: record.jumlah_halaman, mono: true },
    { label: "Penerbit / Penyelenggara", value: record.penerbit },
    { label: "DOI", value: record.doi, mono: true },
    { label: "ISSN", value: record.issn, mono: true },
    { label: "E-ISSN", value: record.e_issn, mono: true },
    { label: "ISBN", value: record.isbn, mono: true },
    {
      label: "Tautan Eksternal",
      value: record.tautan_eksternal,
      mono: true,
    },
    { label: "Keterangan", value: record.keterangan },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Detail Publikasi Karya"
        subtitle={record.judul_artikel}
        actions={
          <>
            <Button
              variant="outline"
              icon={ArrowLeft}
              onClick={() => navigate(base)}
            >
              Kembali
            </Button>
            {isUserMode && perm.canEdit && (
              <Link to={`${base}/edit/${record.id}`}>
                <Button variant="primary" icon={Pencil}>
                  Edit
                </Button>
              </Link>
            )}
          </>
        }
      />

      {Number(record.status) === 2 && (
        <RevisiBanner catatan={record.catatan_revisi} />
      )}

      <Card
        title="Publikasi Karya"
        subtitle={`Pengaju Utama: ${record.pengirim_nama}`}
        action={<StatusBadge status={record.status} />}
      >
        <div className="space-y-4">
          <dl className="space-y-3">
            {metaFields.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-borderSoft bg-iceCanvas/60 px-4 py-3"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {item.label}
                </dt>
                <dd
                  className={`mt-1 break-words text-sm font-medium text-slate-900 ${
                    item.mono ? "font-mono text-[13px]" : ""
                  }`}
                >
                  {item.value || "-"}
                </dd>
              </div>
            ))}
          </dl>

          {(record.tautan_jurnal || record.tautan_eksternal) && (
            <div className="flex flex-wrap gap-3 pt-1">
              {record.tautan_jurnal && (
                <a
                  href={record.tautan_jurnal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-borderSoft bg-softBlue px-3 py-1.5 font-mono text-xs text-royal hover:bg-blue-100"
                >
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Buka Tautan Jurnal
                </a>
              )}
              {record.tautan_eksternal && (
                <a
                  href={record.tautan_eksternal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-borderSoft bg-softBlue px-3 py-1.5 font-mono text-xs text-royal hover:bg-blue-100"
                >
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Buka Tautan Eksternal / DOI
                </a>
              )}
            </div>
          )}
        </div>
      </Card>

      <Accordion
        title="Dokumen Publikasi Karya"
        subtitle="Klik Pratinjau untuk melihat atau mengunduh dokumen pendukung"
        badge={`${(record.dokumen || []).length} Berkas`}
        show={true}
      >
        <UploadDokumenModal documents={record.dokumen || []} readOnly={true} />
      </Accordion>

      <Card
        title="Daftar Penulis & Kolaborator"
        subtitle="Tampilan baca daftar penulis karya ilmiah"
      >
        <AnggotaTable
          mode="author"
          peranOptions={PUBLIKASI_PERAN_OPTIONS}
          value={record.anggota || {}}
          readOnly={true}
        />
      </Card>

      {mode === "reviewer" && (
        <>
          <ReviewDecisionPanel
            modul="publikasi-karya"
            record={record}
            onDecisionComplete={() => setRefreshTick((t) => t + 1)}
          />
          <RiwayatRevisiPanel riwayat={record.riwayat_revisi || []} />
        </>
      )}
    </div>
  );
}
