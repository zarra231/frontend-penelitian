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
} from "../../../services/publikasiService";
import { getMemberRoleLabel, RecordActionButtons } from "../SharedPanels";

export default function PublikasiList({ role }) {
  const { user } = useAuth();
  const toast = useToast();

  const [refreshKey, setRefreshKey] = useState(0);
  const [ownershipFilter, setOwnershipFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [uploadTarget, setUploadTarget] = useState(null);

  const base = `/${role}/pelaksanaan-penelitian/publikasi-karya`;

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
      toast.success("Data publikasi karya berhasil dihapus.");
      setRefreshKey((k) => k + 1);
    } catch (err) {
      toast.error(err.message || "Gagal menghapus publikasi karya.");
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
        toast.info("Status publikasi diperbarui kembali menjadi Proses.");
      }
      setRefreshKey((k) => k + 1);
    } catch (err) {
      toast.error(err.message || "Gagal menambahkan dokumen publikasi.");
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
      accessor: "judul_artikel",
      headerClassName: "text-left",
      cellClassName: "text-left",
      render: (row) => {
        const perm = getRecordPermissions(row, user);
        const memberRole = getMemberRoleLabel(
          row,
          user,
          perm.isPengirim ? "Penulis" : "Anggota"
        );
        return (
          <div className="min-w-[240px] max-w-lg space-y-1.5">
            <p className="line-clamp-2 font-semibold leading-snug text-slate-900">
              {row.judul_artikel}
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
      header: "Jenis Publikasi",
      accessor: "jenis_publikasi",
      headerClassName: "text-left",
      cellClassName:
        "text-left text-xs font-medium text-slate-700 whitespace-nowrap",
      render: (row) => row.jenis_publikasi || "-",
    },
    {
      header: "Tanggal Terbit",
      accessor: "tanggal_terbit",
      sortable: true,
      headerClassName: "w-40 text-left",
      cellClassName:
        "text-left font-mono text-xs font-medium text-slate-800 whitespace-nowrap",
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
        title="Publikasi Karya Ilmiah"
        subtitle="Kelola pencatatan artikel jurnal, prosiding, buku referensi, dan kolaborasi penulis."
        actions={
          <Link to={`${base}/create`}>
            <Button variant="primary" icon={Plus}>
              Tambah Publikasi
            </Button>
          </Link>
        }
      />

      <DataTable
        columns={columns}
        data={filteredRows}
        searchable
        searchPlaceholder="Cari judul artikel, jurnal, atau penerbit..."
        emptyTitle="Belum ada catatan publikasi karya"
        emptyDescription="Klik Tambah Publikasi untuk mencatat publikasi baru atau ubah filter."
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
        title="Hapus Publikasi Karya"
        confirmLabel="Hapus Publikasi"
        message={`Apakah Anda yakin ingin menghapus publikasi "${deleteTarget?.judul_artikel}"? Tindakan ini tidak dapat dibatalkan.`}
      />
    </div>
  );
}
