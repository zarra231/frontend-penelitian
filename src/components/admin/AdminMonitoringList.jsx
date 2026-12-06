import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import PageHeader from "../layout/PageHeader";
import DataTable from "../common/DataTable";
import Button from "../common/Button";
import StatusBadge from "../common/StatusBadge";
import ConfirmModal from "../common/ConfirmModal";
import { UploadDokumenDialog } from "../common/UploadDokumenModal";
import { SelectInput } from "../common/FormControls";
import {
  exportMonitoringCsv,
  getMonitoringByModul,
} from "../../services/adminService";
import {
  remove as removePenelitian,
  updateDokumen as updateDokumenPenelitian,
} from "../../services/penelitianService";
import {
  remove as removePublikasi,
  updateDokumen as updateDokumenPublikasi,
} from "../../services/publikasiService";
import {
  remove as removeHki,
  updateDokumen as updateDokumenHki,
} from "../../services/hkiService";
import { getRecordPermissions } from "../../config/permissions";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import {
  formatRupiah,
  RecordActionButtons,
} from "../pelaksanaan-penelitian/SharedPanels";

const MODUL_META = {
  penelitian: {
    title: "Monitoring Penelitian LPPM",
    subtitle:
      "Pantau dan kelola seluruh usulan serta laporan penelitian sivitas UIKA Bogor lintas status.",
    searchPlaceholder: "Cari judul kegiatan, pengirim, atau skim...",
  },
  "publikasi-karya": {
    title: "Monitoring Publikasi Karya LPPM",
    subtitle:
      "Pantau dan kelola seluruh publikasi jurnal, prosiding, dan buku referensi lintas status.",
    searchPlaceholder: "Cari judul artikel, pengirim, atau DOI/ISBN...",
  },
  hki: {
    title: "Monitoring HKI LPPM",
    subtitle:
      "Pantau dan kelola seluruh pencatatan Hak Kekayaan Intelektual sivitas UIKA Bogor lintas status.",
    searchPlaceholder: "Cari judul HKI, pengirim...",
  },
};

function getRecordYear(row, modul) {
  if (modul === "penelitian") {
    return String(row.tahun_pelaksanaan || row.tahun_kegiatan || "");
  }
  return String(row.tanggal_terbit || row.created_at || "").slice(0, 4);
}

export default function AdminMonitoringList({ modul = "penelitian" }) {
  const { user } = useAuth();
  const toast = useToast();

  const [refreshTick, setRefreshTick] = useState(0);
  const [statusFilter, setStatusFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [uploadTarget, setUploadTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const meta = MODUL_META[modul] || MODUL_META.penelitian;
  const base = `/admin/pelaksanaan-penelitian/${modul}`;

  const rows = useMemo(
    () => getMonitoringByModul(modul),
    [modul, refreshTick]
  );

  const yearOptions = useMemo(() => {
    const years = Array.from(
      new Set(rows.map((r) => getRecordYear(r, modul)).filter(Boolean))
    ).sort((a, b) => b.localeCompare(a));
    return [
      { value: "all", label: "Semua Tahun" },
      ...years.map((y) => ({ value: y, label: `Tahun ${y}` })),
    ];
  }, [rows, modul]);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      if (statusFilter !== "all" && String(row.status) !== statusFilter) {
        return false;
      }
      if (yearFilter !== "all" && getRecordYear(row, modul) !== yearFilter) {
        return false;
      }
      return true;
    });
  }, [rows, statusFilter, yearFilter, modul]);

  const handleExport = () => {
    exportMonitoringCsv(modul, filteredRows);
    toast.success(`Rekap ${filteredRows.length} data berhasil diekspor ke CSV.`);
  };

  const handleAddDokumenFromList = (newDoc) => {
    if (!uploadTarget) return;
    try {
      const nextDocs = [...(uploadTarget.dokumen || []), newDoc];
      if (modul === "penelitian") {
        updateDokumenPenelitian(uploadTarget.id, nextDocs, user);
      } else if (modul === "publikasi-karya") {
        updateDokumenPublikasi(uploadTarget.id, nextDocs, user);
      } else {
        updateDokumenHki(uploadTarget.id, nextDocs, user);
      }
      if (Number(uploadTarget.status) === 2) {
        toast.info("Status pengajuan diperbarui kembali menjadi Proses.");
      }
      setRefreshTick((t) => t + 1);
    } catch (err) {
      toast.error(err.message || "Gagal menambahkan dokumen.");
    } finally {
      setUploadTarget(null);
    }
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    try {
      if (modul === "penelitian") {
        removePenelitian(deleteTarget.id, user);
      } else if (modul === "publikasi-karya") {
        removePublikasi(deleteTarget.id, user);
      } else {
        removeHki(deleteTarget.id, user);
      }
      toast.success("Data berhasil dihapus.");
      setRefreshTick((t) => t + 1);
    } catch (err) {
      toast.error(err.message || "Gagal menghapus data.");
    } finally {
      setDeleteTarget(null);
    }
  };

  const columns = useMemo(() => {
    const baseCols = [
      {
        header:
          modul === "penelitian"
            ? "Judul Penelitian"
            : modul === "hki"
              ? "Judul HKI"
              : "Judul Artikel / Karya",
        key: "judul",
        sortValue: (r) =>
          r.judul_kegiatan || r.judul_artikel || r.judul_hki || "",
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
          header: "Jenis Skim",
          accessor: "jenis_skim",
          cellClassName: "text-xs",
        },
        {
          header: "Tahun",
          accessor: "tahun_pelaksanaan",
          sortable: true,
          cellClassName: "font-mono text-xs font-semibold",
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
          header: "Jenis Publikasi",
          accessor: "jenis_publikasi",
          cellClassName: "text-xs",
        },
        {
          header: "Media / Penerbit",
          key: "media",
          sortValue: (r) => r.nama_jurnal || r.penerbit || "",
          render: (row) => (
            <span className="text-xs text-slate-700">
              {row.nama_jurnal || row.penerbit || "-"}
            </span>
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
          cellClassName: "text-xs",
        },
        {
          header: "Tanggal Terbit",
          accessor: "tanggal_terbit",
          sortable: true,
          cellClassName: "font-mono text-xs whitespace-nowrap",
        }
      );
    }

    baseCols.push(
      {
        header: "Status",
        accessor: "status",
        sortable: true,
        render: (row) => <StatusBadge status={row.status} />,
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
      }
    );

    return baseCols;
  }, [modul, base, user]);

  return (
    <div className="space-y-6">
      <PageHeader
        title={meta.title}
        subtitle={meta.subtitle}
        actions={
          <>
            <Button
              variant="primary"
              icon={Download}
              onClick={handleExport}
              disabled={filteredRows.length === 0}
            >
              Ekspor CSV
            </Button>
          </>
        }
      />

      <DataTable
        columns={columns}
        data={filteredRows}
        searchable
        searchPlaceholder={meta.searchPlaceholder}
        emptyTitle="Tidak ada data yang cocok dengan filter"
        emptyDescription="Ubah filter status, tahun, atau kata kunci pencarian."
        filterSlot={
          <>
            <SelectInput
              aria-label="Filter Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-44 py-1.5 text-xs"
              options={[
                { value: "all", label: "Semua Status" },
                { value: "0", label: "Proses" },
                { value: "1", label: "Diterima" },
                { value: "2", label: "Ditolak" },
              ]}
            />
            <SelectInput
              aria-label="Filter Tahun"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="w-40 py-1.5 text-xs"
              options={yearOptions}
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
        title="Hapus Data"
        confirmLabel="Hapus"
        message={`Apakah Anda yakin ingin menghapus data "${deleteTarget?.judul_kegiatan ||
          deleteTarget?.judul_artikel ||
          deleteTarget?.judul_hki ||
          ""
          }"? Tindakan ini tidak dapat dibatalkan.`}
      />
    </div>
  );
}
