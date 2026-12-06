import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil } from "lucide-react";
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
import { getById } from "../../../services/penelitianService";
import {
  formatRupiah,
  RevisiBanner,
  RiwayatRevisiPanel,
} from "../SharedPanels";

export default function PenelitianDetailView({ role, mode = "user" }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const [refreshTick, setRefreshTick] = useState(0);

  const record = getById(id);
  const perm = getRecordPermissions(record, user);
  const isUserMode = mode === "user" || mode === "admin";
  const base = `/${role}/pelaksanaan-penelitian/penelitian`;

  // Route Guard Lapis 2
  useEffect(() => {
    if (!record || !perm.canView) {
      navigate("/403", { replace: true });
    }
  }, [record, perm.canView, navigate, refreshTick]);

  if (!record || !perm.canView) return null;

  const totalDana =
    Number(record.dana_dikti || 0) +
    Number(record.dana_pt || 0) +
    Number(record.dana_institusi_lain || 0);

  const mainFields = [
    { label: "Judul Kegiatan Penelitian", value: record.judul_kegiatan },
    { label: "Kelompok Bidang", value: record.kelompok_bidang },
    { label: "Jenis Skim Kegiatan", value: record.jenis_skim },
    { label: "Lokasi Kegiatan", value: record.lokasi_kegiatan },
    {
      label: "Tahun Pelaksanaan Ke-",
      value: record.tahun_pelaksanaan_ke,
      mono: true,
    },
    { label: "Tahun Usulan", value: record.tahun_usulan, mono: true },
    { label: "Tahun Kegiatan", value: record.tahun_kegiatan, mono: true },
    { label: "Tahun Pelaksanaan", value: record.tahun_pelaksanaan, mono: true },
    {
      label: "Lama Kegiatan (Tahun)",
      value: `${record.lama_kegiatan || 1} Tahun`,
      mono: true,
    },
  ];

  const skFields = [
    {
      label: "Nomor SK Penugasan",
      value: record.nomor_sk_penugasan,
      mono: true,
    },
    {
      label: "Tanggal SK Penugasan",
      value: record.tanggal_sk_penugasan,
      mono: true,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Detail Pelaksanaan Penelitian"
        subtitle={record.judul_kegiatan}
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
        title="Penelitian"
        subtitle={`Pengaju Utama: ${record.pengirim_nama}`}
        action={<StatusBadge status={record.status} />}
      >
        <div className="space-y-4">
          <dl className="space-y-3">
            {mainFields.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-borderSoft bg-iceCanvas/60 px-4 py-3"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {item.label}
                </dt>
                <dd
                  className={`mt-1 text-sm font-medium text-slate-900 ${
                    item.mono ? "font-mono text-[13px]" : ""
                  }`}
                >
                  {item.value || "-"}
                </dd>
              </div>
            ))}
          </dl>

          {/* Rekap Dana */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-borderSoft bg-tableHeader/40 p-4 sm:grid-cols-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Dana DIKTI
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-slate-900">
                {formatRupiah(record.dana_dikti)}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Dana Perguruan Tinggi
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-slate-900">
                {formatRupiah(record.dana_pt)}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Dana Institusi Lain
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-slate-900">
                {formatRupiah(record.dana_institusi_lain)}
              </p>
            </div>
            <div className="rounded-xl border border-borderSoft bg-softBlue px-3 py-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-royal">
                Total Pendanaan Penelitian
              </p>
              <p className="mt-0.5 font-mono text-base font-bold text-royal">
                {formatRupiah(totalDana)}
              </p>
            </div>
          </div>

          <dl className="space-y-3">
            {skFields.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-borderSoft bg-iceCanvas/60 px-4 py-3"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {item.label}
                </dt>
                <dd
                  className={`mt-1 text-sm font-medium text-slate-900 ${
                    item.mono ? "font-mono text-[13px]" : ""
                  }`}
                >
                  {item.value || "-"}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Card>

      <Accordion
        title="Dokumen Pendukung Penelitian"
        subtitle="Klik Pratinjau untuk membaca atau mengunduh dokumen"
        badge={`${(record.dokumen || []).length} Berkas`}
        show={true}
      >
        <UploadDokumenModal documents={record.dokumen || []} readOnly={true} />
      </Accordion>

      <Card
        title="Tim Peneliti & Kolaborator"
        subtitle="Tampilan baca struktur tim penelitian"
      >
        <AnggotaTable
          mode="research"
          value={record.anggota || {}}
          readOnly={true}
        />
      </Card>

      {mode === "reviewer" && (
        <>
          <ReviewDecisionPanel
            modul="penelitian"
            record={record}
            onDecisionComplete={() => setRefreshTick((t) => t + 1)}
          />
          <RiwayatRevisiPanel riwayat={record.riwayat_revisi || []} />
        </>
      )}
    </div>
  );
}
