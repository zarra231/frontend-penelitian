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
import { getById } from "../../../services/hkiService";
import { getHkiFieldGroup } from "./HkiForm";
import { RevisiBanner, RiwayatRevisiPanel } from "../SharedPanels";

const HKI_PERAN_OPTIONS = ["Penulis", "Editor", "Penerjemah", "Penemu"];

export default function HkiDetailView({ role, mode = "user" }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const [refreshTick, setRefreshTick] = useState(0);

  const record = getById(id);
  const perm = getRecordPermissions(record, user);
  const isUserMode = mode === "user" || mode === "admin";
  const base = `/${role}/pelaksanaan-penelitian/hki`;

  useEffect(() => {
    if (!record || !perm.canView) {
      navigate("/403", { replace: true });
    }
  }, [record, perm.canView, navigate, refreshTick]);

  if (!record || !perm.canView) return null;

  const fieldGroup = getHkiFieldGroup(record.jenis_hki);

  const metaFields = [
    { label: "Jenis", value: record.jenis_hki },
    { label: "Kategori Capaian", value: record.kategori_capaian || "-" },
    {
      label: "Aktivitas Litabmas",
      value: record.penelitian_terkait_judul || "-",
    },
    { label: "Judul Karya/Kegiatan", value: record.judul_hki },
    { label: "Tanggal", value: record.tanggal_terbit, mono: true },
    ...(fieldGroup === "paten"
      ? [
          {
            label: "Nomor Paten",
            value: record.nomor_paten || record.nomor_permohonan,
            mono: true,
          },
          { label: "Pemberi Paten", value: record.pemberi_paten },
        ]
      : fieldGroup === "naskah"
      ? [
          { label: "Penerbit", value: record.penerbit },
          { label: "ISBN", value: record.isbn, mono: true },
          {
            label: "Jumlah Halaman",
            value: record.jumlah_halaman,
            mono: true,
          },
        ]
      : [
          { label: "Penyelenggara", value: record.penerbit },
          ...(record.nomor_permohonan
            ? [
                {
                  label: "Nomor Permohonan / Pencatatan",
                  value: record.nomor_permohonan,
                  mono: true,
                },
              ]
            : []),
        ]),
    { label: "Tautan Eksternal", value: record.tautan_eksternal, mono: true },
    { label: "Keterangan/Petunjuk Akses", value: record.keterangan },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Detail Hak Kekayaan Intelektual"
        subtitle={record.judul_hki}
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
        title="HKI"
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

          {record.tautan_eksternal && (
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={record.tautan_eksternal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-borderSoft bg-softBlue px-3 py-1.5 font-mono text-xs text-royal hover:bg-blue-100"
              >
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                Buka Tautan Eksternal
              </a>
            </div>
          )}
        </div>
      </Card>

      <Accordion
        title="Dokumen HKI"
        subtitle="Klik Pratinjau untuk melihat atau mengunduh dokumen pendukung"
        badge={`${(record.dokumen || []).length} Berkas`}
        show={true}
      >
        <UploadDokumenModal documents={record.dokumen || []} readOnly={true} />
      </Accordion>

      <Card
        title="Daftar Penulis / Inventor & Kolaborator"
        subtitle="Tampilan baca daftar penulis karya kekayaan intelektual"
      >
        <AnggotaTable
          mode="author"
          peranOptions={HKI_PERAN_OPTIONS}
          value={record.anggota || {}}
          readOnly={true}
        />
      </Card>

      {mode === "reviewer" && (
        <>
          <ReviewDecisionPanel
            modul="hki"
            record={record}
            onDecisionComplete={() => setRefreshTick((t) => t + 1)}
          />
          <RiwayatRevisiPanel riwayat={record.riwayat_revisi || []} />
        </>
      )}
    </div>
  );
}
