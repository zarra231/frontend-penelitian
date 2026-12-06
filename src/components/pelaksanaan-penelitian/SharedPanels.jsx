import { AlertCircle, Eye, FilePlus2, History, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../common/Card";
import StatusBadge from "../common/StatusBadge";

export function formatRupiah(nominal) {
  const num = Number(nominal || 0);
  return `Rp ${num.toLocaleString("id-ID")}`;
}

export function getMemberRoleLabel(record, user, fallback = "Anggota") {
  if (!record || !user?.user_id) return fallback;
  const members = [
    ...(Array.isArray(record.anggota?.dosen) ? record.anggota.dosen : []),
    ...(Array.isArray(record.anggota?.mahasiswa)
      ? record.anggota.mahasiswa
      : []),
  ];
  const matched = members.find((m) => m?.user_id === user.user_id);
  const raw = matched?.peran;
  if (!raw) return fallback;
  if (raw === "Pendamping") return "Anggota";
  if (raw === "Penemu/Inventor") return "Penemu";
  return raw;
}

export function RevisiBanner({ catatan }) {
  if (!catatan) return null;
  return (
    <div className="rounded-2xl border border-danger-border bg-danger-soft p-4 text-danger-dark">
      <div className="flex items-start gap-3">
        <AlertCircle
          className="mt-0.5 h-5 w-5 shrink-0 text-danger"
          strokeWidth={1.75}
        />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-danger-dark">
            Catatan Revisi Reviewer
          </p>
          <p className="mt-1 text-sm leading-relaxed text-danger-dark">{catatan}</p>
        </div>
      </div>
    </div>
  );
}

export function RecordActionButtons({
  base,
  row,
  perm,
  onAddDokumen,
  onDelete,
}) {
  return (
    <div className="inline-flex items-center justify-start gap-1.5">
      <Link
        to={`${base}/detail/${row.id}`}
        title="Detail"
        aria-label="Detail"
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-borderSoft bg-white text-slate-700 transition-colors hover:border-royal/40 hover:bg-softBlue hover:text-royal"
      >
        <Eye className="h-4 w-4" strokeWidth={1.75} />
      </Link>

      {perm.canEdit ? (
        onAddDokumen ? (
          <button
            type="button"
            onClick={() => onAddDokumen(row)}
            title="Tambah Dokumen"
            aria-label="Tambah Dokumen"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-borderSoft bg-softBlue text-royal transition-colors hover:bg-blue-100"
          >
            <FilePlus2 className="h-4 w-4" strokeWidth={1.75} />
          </button>
        ) : (
          <Link
            to={`${base}/dokumen/${row.id}/edit?add=1`}
            title="Tambah Dokumen"
            aria-label="Tambah Dokumen"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-borderSoft bg-softBlue text-royal transition-colors hover:bg-blue-100"
          >
            <FilePlus2 className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        )
      ) : (
        <button
          type="button"
          disabled
          title="Tambah Dokumen hanya tersedia saat status Proses atau Ditolak"
          aria-label="Tambah Dokumen"
          className="inline-flex h-8 w-8 cursor-not-allowed items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-300"
        >
          <FilePlus2 className="h-4 w-4" strokeWidth={1.75} />
        </button>
      )}

      {perm.canEdit ? (
        <Link
          to={`${base}/edit/${row.id}`}
          title="Edit"
          aria-label="Edit"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-warning-border bg-warning-soft text-warning-dark transition-colors hover:bg-orange-200/70"
        >
          <Pencil className="h-4 w-4" strokeWidth={1.75} />
        </Link>
      ) : (
        <button
          type="button"
          disabled
          title="Edit hanya tersedia saat status Proses atau Ditolak"
          aria-label="Edit"
          className="inline-flex h-8 w-8 cursor-not-allowed items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-300"
        >
          <Pencil className="h-4 w-4" strokeWidth={1.75} />
        </button>
      )}

      <button
        type="button"
        disabled={!perm.canDelete}
        onClick={() => perm.canDelete && onDelete?.(row)}
        title={
          perm.canDelete
            ? "Hapus"
            : "Hapus hanya tersedia bagi Pengaju saat status Proses atau Ditolak"
        }
        aria-label="Hapus"
        className={
          perm.canDelete
            ? "inline-flex h-8 w-8 items-center justify-center rounded-lg border border-danger-border bg-danger-soft text-danger-dark transition-colors hover:bg-red-200/70"
            : "inline-flex h-8 w-8 cursor-not-allowed items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-300"
        }
      >
        <Trash2 className="h-4 w-4" strokeWidth={1.75} />
      </button>
    </div>
  );
}

export function RiwayatRevisiPanel({ riwayat = [] }) {
  return (
    <Card
      title="Riwayat Verifikasi & Revisi"
      subtitle="Jejak kronologis pengajuan, catatan reviewer, dan perbaikan pengusul"
    >
      {riwayat.length === 0 ? (
        <p className="text-xs text-slate-500">Belum ada catatan riwayat.</p>
      ) : (
        <ol className="space-y-3">
          {riwayat.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-1.5 rounded-xl border border-borderSoft bg-iceCanvas/70 p-3.5 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="flex items-start gap-2.5">
                <History
                  className="mt-0.5 h-4 w-4 shrink-0 text-royal"
                  strokeWidth={1.75}
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-900">
                      {item.aktor}
                    </span>
                    <StatusBadge status={item.status_ke} />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {item.catatan}
                  </p>
                </div>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-slate-500">
                {item.tanggal}
              </span>
            </li>
          ))}
        </ol>
      )}
    </Card>
  );
}
