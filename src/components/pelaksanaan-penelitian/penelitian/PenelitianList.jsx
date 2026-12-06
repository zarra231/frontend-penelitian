import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import PageHeader from "../../layout/PageHeader";
import DataTable from "../../common/DataTable";
import StatusBadge from "../../common/StatusBadge";
import Button from "../../common/Button";
import ConfirmModal from "../../common/ConfirmModal";
import { UploadDokumenDialog } from "../../common/UploadDokumenModal";
import { SelectInput } from "../../common/FormControls";
import { useAuth } from "../../../context/AuthContext";
import { useToast } from "../../../context/ToastContext";
import { getRecordPermissions } from "../../../config/permissions";
import {
  getAllForUser,
  remove,
  updateDokumen,
} from "../../../services/penelitianService";
import { getMemberRoleLabel, RecordActionButtons } from "../SharedPanels";

export default function PenelitianList({ role, allowCreate = true }) {
  const { user } = useAuth();
  const toast = useToast();

  const [refreshKey, setRefreshKey] = useState(0);
  const [ownershipFilter, setOwnershipFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [uploadTarget, setUploadTarget] = useState(null);

  const base = `/${role}/pelaksanaan-penelitian/penelitian`;

  const rawRows = useMemo(
    () => getAllForUser(user),
    [user, refreshKey]
  );

  const filteredRows = useMemo(() => {
    return rawRows.filter((row) => {
      const perm = getRecordPermissions(row, user);
      if (ownershipFilter === "mine" && !perm.isPengirim) return false;
      if (ownershipFilter === "member" && (perm.isPengirim || !perm.isMember)) {
        return false;
      }
      if (statusFilter !== "all" && String(row.status) !== statusFilter) {
        return false;
      }
      return true;
    });
  }, [rawRows, user, ownershipFilter, statusFilter]);

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    try {
      remove(deleteTarget.id, user);
      toast.success("Data penelitian berhasil dihapus.");
      setRefreshKey((k) => k + 1);
    } catch (err) {
      toast.error(err.message || "Gagal menghapus data.");
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleAddDokumenFromList = (newDoc) => {
    if (!uploadTarget) return;
    try {
      const nextDocs = [...(uploadTarget.dokumen || []), newDoc];
      updateDokumen(uploadTarget.id, nextDocs, user);
      if (Number(uploadTarget.status) === 2) {
        toast.info("Status penelitian diperbarui kembali menjadi Proses.");
      }
      setRefreshKey((k) => k + 1);
    } catch (err) {
      toast.error(err.message || "Gagal menambahkan dokumen penelitian.");
    } finally {
      setUploadTarget(null);
    }
  };

  const columns = [
    {
      header: "No",
      key: "no",
      searchable: false,
      headerClassName: "w-14 text-left",
      cellClassName: "text-left font-mono text-xs font-semibold text-slate-600",
      render: (_row, index) => index + 1,
    },
    {
      header: "Status",
      accessor: "status",
      headerClassName: "w-32 text-left",
      cellClassName: "text-left whitespace-nowrap",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: "Judul",
      accessor: "judul_kegiatan",
      headerClassName: "text-left",
      cellClassName: "text-left",
      render: (row) => {
        const perm = getRecordPermissions(row, user);
        const memberRole = getMemberRoleLabel(
          row,
          user,
          perm.isPengirim ? "Ketua" : "Anggota"
        );
        return (
          <div className="min-w-[240px] max-w-lg space-y-1.5">
            <p className="line-clamp-2 font-semibold leading-snug text-slate-900">
              {row.judul_kegiatan}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-md border border-borderSoft bg-softBlue px-2 py-0.5 text-[11px] font-semibold text-royal">
                {memberRole}
              </span>
              <span className="text-xs text-slate-500">
                Pengaju: {row.pengirim_nama}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      header: "Tahun Pelaksanaan",
      accessor: "tahun_pelaksanaan",
      sortable: true,
      headerClassName: "w-44 text-left",
      cellClassName:
        "text-left font-mono text-xs font-semibold text-slate-800 whitespace-nowrap",
    },
    {
      header: "Lama Kegiatan",
      accessor: "lama_kegiatan",
      sortable: true,
      headerClassName: "w-36 text-left",
      cellClassName:
        "text-left font-mono text-xs font-medium text-slate-700 whitespace-nowrap",
      render: (row) => `${row.lama_kegiatan || 1} Tahun`,
    },
    {
      header: "Aksi",
      key: "actions",
      searchable: false,
      headerClassName: "w-44 text-left",
      cellClassName: "text-left whitespace-nowrap",
      render: (row) => (
        <RecordActionButtons
          base={base}
          row={row}
          perm={getRecordPermissions(row, user)}
          onAddDokumen={setUploadTarget}
          onDelete={setDeleteTarget}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Pelaksanaan Penelitian"
        subtitle={
          allowCreate
            ? "Kelola pengajuan penelitian pribadi maupun keterlibatan Anda dalam tim penelitian."
            : "Daftar penelitian yang melibatkan Anda sebagai anggota tim."
        }
        actions={
          allowCreate && (
            <Link to={`${base}/create`}>
              <Button variant="primary" icon={Plus}>
                Tambah Penelitian
              </Button>
            </Link>
          )
        }
      />

      <DataTable
        columns={columns}
        data={filteredRows}
        searchable
        searchPlaceholder="Cari judul penelitian..."
        emptyTitle="Belum ada catatan penelitian"
        emptyDescription={
          allowCreate
            ? "Klik Tambah Penelitian untuk mengajukan usulan baru atau ubah filter pencarian."
            : "Anda belum tercatat sebagai anggota tim pada penelitian apa pun."
        }
        filterSlot={
          <>
            <SelectInput
              aria-label="Filter Kepemilikan"
              value={ownershipFilter}
              onChange={(e) => setOwnershipFilter(e.target.value)}
              className="w-44 py-1.5 text-xs"
              options={[
                { value: "all", label: "Semua Kepemilikan" },
                { value: "mine", label: "Pengajuan Saya" },
                { value: "member", label: "Sebagai Anggota" },
              ]}
            />
            <SelectInput
              aria-label="Filter Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-40 py-1.5 text-xs"
              options={[
                { value: "all", label: "Semua Status" },
                { value: "0", label: "Proses" },
                { value: "1", label: "Diterima" },
                { value: "2", label: "Ditolak" },
              ]}
            />
          </>
        }
      />

      <UploadDokumenDialog
        open={Boolean(uploadTarget)}
        onClose={() => setUploadTarget(null)}
        onAdd={handleAddDokumenFromList}
      />

      <ConfirmModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title="Hapus Data Penelitian"
        confirmLabel="Hapus Penelitian"
        message={`Apakah Anda yakin ingin menghapus data penelitian "${deleteTarget?.judul_kegiatan}"? Tindakan ini tidak dapat dibatalkan.`}
      />
    </div>
  );
}
