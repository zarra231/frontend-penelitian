import { useState } from "react";
import { CheckCircle2, ClipboardCheck, XCircle } from "lucide-react";
import Card from "../common/Card";
import Button from "../common/Button";
import ConfirmModal from "../common/ConfirmModal";
import StatusBadge from "../common/StatusBadge";
import { FormField, TextareaInput } from "../common/FormControls";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { approveRecord, rejectRecord } from "../../services/reviewService";
import { STATUS_PENGAJUAN } from "../../config/constants";

export default function ReviewDecisionPanel({ modul, record, onDecisionComplete }) {
  const { user } = useAuth();
  const toast = useToast();

  const [catatan, setCatatan] = useState("");
  const [confirmMode, setConfirmMode] = useState(null); // 'approve' | 'reject' | null

  if (!record) return null;

  const statusCode = Number(record.status);

  const handleOpenReject = () => {
    if (!catatan.trim()) {
      toast.error(
        "Catatan Reviewer wajib diisi sebelum menolak atau meminta revisi pengajuan."
      );
      return;
    }
    setConfirmMode("reject");
  };

  const handleConfirmDecision = () => {
    try {
      if (confirmMode === "approve") {
        approveRecord(modul, record.id, user, catatan);
        toast.success("Pengajuan berhasil disetujui (Status: Diterima).");
      } else if (confirmMode === "reject") {
        rejectRecord(modul, record.id, user, catatan);
        toast.info(
          "Pengajuan ditolak dan dikembalikan kepada pengusul untuk revisi."
        );
      }
      setCatatan("");
      setConfirmMode(null);
      onDecisionComplete?.();
    } catch (err) {
      toast.error(err.message || "Gagal menyimpan keputusan verifikasi.");
      setConfirmMode(null);
    }
  };

  return (
    <>
      <Card
        title="Keputusan Verifikasi Reviewer"
        subtitle={
          statusCode === STATUS_PENGAJUAN.PROSES
            ? "Berikan keputusan persetujuan atau permintaan revisi beserta catatan evaluasi"
            : "Ringkasan keputusan verifikasi yang telah ditetapkan"
        }
        action={<StatusBadge status={record.status} />}
      >
        {statusCode === STATUS_PENGAJUAN.PROSES ? (
          <div className="space-y-4">
            <FormField
              label="Catatan Evaluasi Reviewer"
              htmlFor="reviewerNote"
              hint="Opsional untuk persetujuan (Approve), namun wajib diisi apabila menolak / meminta revisi (Reject)."
            >
              <TextareaInput
                id="reviewerNote"
                rows={3}
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Tuliskan hasil peninjauan substansi, kelengkapan berkas, atau poin perbaikan yang diperlukan..."
              />
            </FormField>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-borderMuted pt-4">
              <Button
                type="button"
                variant="danger"
                icon={XCircle}
                onClick={handleOpenReject}
              >
                Tolak
              </Button>
              <Button
                type="button"
                variant="approve"
                icon={CheckCircle2}
                onClick={() => setConfirmMode("approve")}
              >
                Setujui
              </Button>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-borderSoft bg-iceCanvas/80 p-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <ClipboardCheck
                  className="h-4 w-4 text-royal"
                  strokeWidth={1.75}
                />
                <span>
                  {statusCode === STATUS_PENGAJUAN.DITERIMA
                    ? "Pengajuan telah disetujui oleh Reviewer."
                    : "Pengajuan dikembalikan kepada pengusul untuk revisi."}
                </span>
              </div>
              {record.reviewed_at && (
                <span className="font-mono text-xs text-slate-500">
                  {record.reviewed_at}
                </span>
              )}
            </div>

            {record.reviewed_by && (
              <p className="mt-1.5 text-xs text-slate-600">
                Penilai: <strong className="text-slate-900">{record.reviewed_by}</strong>
              </p>
            )}

            {statusCode === STATUS_PENGAJUAN.DITOLAK && record.catatan_revisi && (
              <p className="mt-2 rounded-lg border border-danger-border bg-danger-soft px-3 py-2 text-xs text-danger-dark">
                Catatan Revisi: {record.catatan_revisi}
              </p>
            )}
          </div>
        )}
      </Card>

      <ConfirmModal
        open={Boolean(confirmMode)}
        onClose={() => setConfirmMode(null)}
        onConfirm={handleConfirmDecision}
        tone={confirmMode === "approve" ? "approve" : "reject"}
        title={
          confirmMode === "approve"
            ? "Konfirmasi Persetujuan (Approve)"
            : "Konfirmasi Penolakan / Minta Revisi"
        }
        confirmLabel={
          confirmMode === "approve" ? "Ya, Setujui" : "Ya, Tolak & Minta Revisi"
        }
        message={
          confirmMode === "approve"
            ? "Status pengajuan akan ditetapkan menjadi Diterima (1) dan dikunci dari perubahan pengusul. Lanjutkan?"
            : "Status pengajuan akan diubah menjadi Ditolak (2) dan catatan revisi Anda akan ditampilkan kepada pengusul. Lanjutkan?"
        }
      />
    </>
  );
}
