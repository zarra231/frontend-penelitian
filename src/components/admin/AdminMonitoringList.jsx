import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Download, Eye } from "lucide-react";
import PageHeader from "../layout/PageHeader";
import DataTable from "../common/DataTable";
import Button from "../common/Button";
import StatusBadge from "../common/StatusBadge";
import { SelectInput } from "../common/FormControls";
import {
  exportMonitoringCsv,
  getMonitoringByModul,
} from "../../services/adminService";
import { useToast } from "../../context/ToastContext";
import { formatRupiah } from "../pelaksanaan-penelitian/SharedPanels";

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
  const toast = useToast();

  const [statusFilter, setStatusFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");

  const meta = MODUL_META[modul] || MODUL_META.penelitian;
  const base = `/admin/pelaksanaan-penelitian/${modul}`;

  const rows = useMemo(() => getMonitoringByModul(modul), [modul]);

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
        headerClassName: "w-24 text-left",
        cellClassName: "text-left whitespace-nowrap",
        render: (row) => (
          <Link
            to={`${base}/detail/${row.id}`}
            title="Detail"
            aria-label="Detail"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-borderSoft bg-white text-slate-700 transition-colors hover:border-royal/40 hover:bg-softBlue hover:text-royal"
          >
            <Eye className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        ),
      }
    );

    return baseCols;
  }, [modul, base]);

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
    </div>
  );
}
