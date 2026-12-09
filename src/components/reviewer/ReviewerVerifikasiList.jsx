import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Eye, XCircle } from "lucide-react";
import PageHeader from "../layout/PageHeader";
import DataTable from "../common/DataTable";
import StatusBadge from "../common/StatusBadge";
import ConfirmModal from "../common/ConfirmModal";
import { FormField, SelectInput, TextareaInput } from "../common/FormControls";
import {
  approveRecord,
  getQueueByModul,
  rejectRecord,
} from "../../services/reviewService";
import { STATUS_PENGAJUAN } from "../../config/constants";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { formatRupiah } from "../pelaksanaan-penelitian/SharedPanels";

const MODUL_META = {
  penelitian: {
    title: "Verifikasi Pengajuan Penelitian",
    subtitle: "Tinjau kelayakan proposal, pendanaan, SK, dan tim peneliti dosen UIKA Bogor.",
    searchPlaceholder: "Cari judul kegiatan, pengirim, atau skim...",
    emptyTitle: "Tidak ada antrean verifikasi penelitian",
  },
  "publikasi-karya": {
    title: "Verifikasi Publikasi Karya Ilmiah",
    subtitle: "Periksa validitas metadata jurnal/buku, DOI/ISBN, dan berkas artikel terbit.",
    searchPlaceholder: "Cari judul artikel, pengirim, atau jurnal/penerbit...",
    emptyTitle: "Tidak ada antrean verifikasi publikasi karya",
  },
  hki: {
    title: "Verifikasi Hak Kekayaan Intelektual",
    subtitle: "Validasi permohonan dan sertifikat Hak Cipta, Paten, Merek, maupun Desain Industri.",
    searchPlaceholder: "Cari judul HKI, pengirim, atau nomor permohonan...",
    emptyTitle: "Tidak ada antrean verifikasi HKI",
  },
};

export default function ReviewerVerifikasiList({ modul = "penelitian" }) {
  const { user } = useAuth();
  const toast = useToast();

  const [refreshTick, setRefreshTick] = useState(0);
  const [statusFilter, setStatusFilter] = useState("0");
  const [decisionModal, setDecisionModal] = useState(null); // { mode: 'approve' | 'reject', row }
  const [decisionNote, setDecisionNote] = useState("");

  const meta = MODUL_META[modul] || MODUL_META.penelitian;
  const detailBase = `/reviewer/pelaksanaan-penelitian/${modul}/detail`;

  const rows = useMemo(() => getQueueByModul(modul), [modul, refreshTick]);

  const openDecisionModal = (mode, row) => {
    setDecisionNote("");
    setDecisionModal({ mode, row });
  };

  const handleConfirmDecision = () => {
    if (!decisionModal?.row) return;
    const { mode, row } = decisionModal;

    if (mode === "reject" && !decisionNote.trim()) {
      toast.error(
        "Catatan Reviewer wajib diisi sebelum menolak atau meminta revisi pengajuan."
      );
      return;
    }

    try {
      if (mode === "approve") {
        approveRecord(modul, row.id, user, decisionNote);
        toast.success("Pengajuan berhasil disetujui (Status: Diterima).");
      } else {
        rejectRecord(modul, row.id, user, decisionNote);
        toast.info(
          "Pengajuan ditolak dan dikembalikan kepada pengusul untuk revisi."
        );
      }
      setDecisionModal(null);
      setDecisionNote("");
      setRefreshTick((t) => t + 1);
    } catch (err) {
      toast.error(err.message || "Gagal menyimpan keputusan verifikasi.");
    }
  };

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      if (statusFilter !== "all" && String(row.status) !== statusFilter) {
        return false;
      }
      return true;
    });
  }, [rows, statusFilter]);

  const columns = useMemo(() => {
    const baseCols = [
      {
        header: modul === "penelitian" ? "Judul Penelitian" : modul === "hki" ? "Judul HKI" : "Judul Artikel / Karya",
        key: "judul",
        render: (row) => {
          const title = row.judul_kegiatan || row.judul_artikel || row.judul_hki;
          return (
            <div className="max-w-md">
              <p className="font-semibold text-slate-900">{title}</p>
              <p className="mt-0.5 text-xs text-slate-500">
                Pengaju: {row.pengirim_nama}
              </p>
            </div>
          );
        },
      },
      {
        header: "Pengirim",
        accessor: "pengirim_nama",
        cellClassName: "text-xs font-medium text-slate-700",
      },
    ];

    if (modul === "penelitian") {
      baseCols.push(
        {
          header: "Skim / Tahun",
          key: "skim_tahun",
          sortValue: (r) => `${r.jenis_skim} ${r.tahun_pelaksanaan}`,
          render: (row) => (
            <div>
              <p className="text-xs font-medium text-slate-800">{row.jenis_skim}</p>
              <p className="font-mono text-[11px] text-slate-500">
                Tahun {row.tahun_pelaksanaan}
              </p>
            </div>
          ),
        },
        {
          header: "Total Dana",
          key: "total_dana",
          cellClassName: "font-mono text-xs font-semibold whitespace-nowrap",
          render: (row) =>
            formatRupiah(
              Number(row.dana_dikti || 0) +
              Number(row.dana_pt || 0) +
              Number(row.dana_institusi_lain || 0)
            ),
        }
      );
    } else if (modul === "publikasi-karya") {
      baseCols.push(
        {
          header: "Jenis & Media",
          key: "jenis_media",
          sortValue: (r) => r.nama_jurnal || r.penerbit || r.jenis_publikasi || "",
          render: (row) => (
            <div className="max-w-[220px]">
              <p className="text-xs font-medium text-slate-800">
                {row.jenis_publikasi}
              </p>
              <p className="truncate text-[11px] text-slate-500">
                {row.nama_jurnal || row.penerbit || "-"}
              </p>
            </div>
          ),
        },
        {
          header: "Tanggal Terbit",
          accessor: "tanggal_terbit",
          sortable: true,
          cellClassName: "font-mono text-xs whitespace-nowrap",
        }
      );
    } else {
      baseCols.push(
        {
          header: "Jenis HKI",
          accessor: "jenis_hki",
          cellClassName: "text-xs font-medium text-slate-700",
        },
        {
          header: "Nomor Permohonan",
          accessor: "nomor_permohonan",
          cellClassName: "font-mono text-xs font-semibold text-slate-800",
        }
      );
    }

    baseCols.push(
      {
        header: "Status",
        accessor: "status",
        render: (row) => <StatusBadge status={row.status} />,
      },
      {
        header: "Aksi",
        key: "actions",
        searchable: false,
        headerClassName: "text-left",
        cellClassName: "text-left whitespace-nowrap",
        render: (row) => {
          const isPending = Number(row.status) === STATUS_PENGAJUAN.PROSES;
          return (
            <div className="inline-flex items-center justify-start gap-1.5">
              <Link
                to={`${detailBase}/${row.id}`}
                title="Tinjau Detail"
                aria-label="Tinjau Detail"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-borderSoft bg-white text-slate-700 transition-colors hover:border-royal/40 hover:bg-softBlue hover:text-royal"
              >
                <Eye className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              <button
                type="button"
                disabled={!isPending}
                onClick={() => openDecisionModal("approve", row)}
                title={
                  isPending
                    ? "Setujui pengajuan"
                    : "Hanya pengajuan berstatus Proses yang dapat disetujui"
                }
                className="inline-flex items-center gap-1 rounded-lg border border-success-border bg-success-soft px-2.5 py-1.5 text-xs font-semibold text-success-dark transition-colors hover:bg-emerald-100 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-300"
              >
                <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                Disetujui
              </button>
              <button
                type="button"
                disabled={!isPending}
                onClick={() => openDecisionModal("reject", row)}
                title={
                  isPending
                    ? "Tolak / minta revisi pengajuan"
                    : "Hanya pengajuan berstatus Proses yang dapat ditolak"
                }
                className="inline-flex items-center gap-1 rounded-lg border border-danger-border bg-danger-soft px-2.5 py-1.5 text-xs font-semibold text-danger-dark transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-300"
              >
                <XCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
                Ditolak
              </button>
            </div>
          );
        },
      }
    );

    return baseCols;
  }, [modul, detailBase]);

  const modalTitleText =
    decisionModal?.row?.judul_kegiatan ||
    decisionModal?.row?.judul_artikel ||
    decisionModal?.row?.judul_hki ||
    "";

  return (
    <div className="space-y-6">
      <PageHeader title={meta.title} subtitle={meta.subtitle} />

      <DataTable
        columns={columns}
        data={filteredRows}
        searchable
        searchPlaceholder={meta.searchPlaceholder}
        emptyTitle={meta.emptyTitle}
        emptyDescription="Ubah filter status untuk meninjau pengajuan yang sudah diproses atau ditolak."
        filterSlot={
          <SelectInput
            aria-label="Filter Status Verifikasi"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-52 py-1.5 text-xs"
            options={[
              { value: "0", label: "Proses" },
              { value: "1", label: "Diterima" },
              { value: "2", label: "Ditolak" },
              { value: "all", label: "Semua Status" },
            ]}
          />
        }
      />

      <ConfirmModal
        open={Boolean(decisionModal)}
        onClose={() => {
          setDecisionModal(null);
          setDecisionNote("");
        }}
        onConfirm={handleConfirmDecision}
        tone={decisionModal?.mode === "approve" ? "approve" : "reject"}
        title={
          decisionModal?.mode === "approve"
            ? "Konfirmasi Disetujui"
            : "Konfirmasi Ditolak / Minta Revisi"
        }
        confirmLabel={
          decisionModal?.mode === "approve" ? "Ya, Disetujui" : "Ya, Ditolak"
        }
        message={
          decisionModal?.mode === "approve"
            ? `Setujui pengajuan "${modalTitleText}"? Status akan berubah menjadi Diterima.`
            : `Tolak pengajuan "${modalTitleText}"? Status akan berubah menjadi Ditolak agar pengusul dapat merevisi.`
        }
      >
        <FormField
          label={
            decisionModal?.mode === "approve"
              ? "Catatan Evaluasi Reviewer (Opsional)"
              : "Catatan Revisi / Alasan Penolakan"
          }
          htmlFor="listReviewerNote"
          required={decisionModal?.mode === "reject"}
        >
          <TextareaInput
            id="listReviewerNote"
            rows={3}
            value={decisionNote}
            onChange={(e) => setDecisionNote(e.target.value)}
            placeholder={
              decisionModal?.mode === "approve"
                ? "Tambahkan catatan persetujuan jika diperlukan..."
                : "Tuliskan alasan penolakan atau poin revisi untuk pengusul..."
            }
          />
        </FormField>
      </ConfirmModal>
    </div>
  );
}
