import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardCheck } from "lucide-react";
import PageHeader from "../layout/PageHeader";
import DataTable from "../common/DataTable";
import StatusBadge from "../common/StatusBadge";
import { SelectInput } from "../common/FormControls";
import { getQueueByModul } from "../../services/reviewService";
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
  const [statusFilter, setStatusFilter] = useState("0");
  const meta = MODUL_META[modul] || MODUL_META.penelitian;
  const detailBase = `/reviewer/pelaksanaan-penelitian/${modul}/detail`;

  const rows = useMemo(() => getQueueByModul(modul), [modul]);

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
              <Link
                to={`${detailBase}/${row.id}`}
                className="font-semibold text-slate-900 hover:text-royal hover:underline"
              >
                {title}
              </Link>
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
        render: (row) => (
          <Link
            to={`${detailBase}/${row.id}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-royal px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-royal-dark"
          >
            <ClipboardCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
            Tinjau Detail
          </Link>
        ),
      }
    );

    return baseCols;
  }, [modul, detailBase]);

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
    </div>
  );
}
