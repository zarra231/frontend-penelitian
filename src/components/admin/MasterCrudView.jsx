import { useMemo, useState } from "react";
import { Pencil, Plus, Save, Trash2 } from "lucide-react";
import PageHeader from "../layout/PageHeader";
import DataTable from "../common/DataTable";
import Button from "../common/Button";
import Modal from "../common/Modal";
import ConfirmModal from "../common/ConfirmModal";
import { FormField, SelectInput, TextInput } from "../common/FormControls";
import {
  createMasterItem,
  deleteMasterItem,
  getMasterSection,
  updateMasterItem,
} from "../../services/adminService";
import { useToast } from "../../context/ToastContext";

const KATEGORI_PUBLIKASI_BADGE = {
  JURNAL: "border-royal/25 bg-softBlue text-royal",
  BUKU: "border-amber-200 bg-amber-50 text-amber-800",
  PROSIDING: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

function isHiddenPlaceholderItem(item) {
  const rawName = String(item?.nama || "").trim().toLowerCase();
  const rawCat = String(item?.nama_kategori || "").trim().toLowerCase();
  return (
    item?.id === "kp-none" ||
    rawName === "(none)" ||
    rawName === "none" ||
    rawCat === "(none)" ||
    rawCat === "none"
  );
}

export default function MasterCrudView({
  sectionKey,
  title,
  subtitle,
  itemLabel = "Nama Item",
  showCode = false,
}) {
  const toast = useToast();
  const isPublikasi = sectionKey === "kategoriPublikasi";

  const [refreshTick, setRefreshTick] = useState(0);
  const [kategoriFilter, setKategoriFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [form, setForm] = useState({
    kode: "",
    nama: "",
    nama_kategori: "JURNAL",
    tingkatan: "",
    point: "10",
    aktif: true,
  });

  const rows = useMemo(() => {
    const raw = getMasterSection(sectionKey);
    if (!isPublikasi) return raw;
    return raw.filter((item) => !isHiddenPlaceholderItem(item));
  }, [sectionKey, isPublikasi, refreshTick]);

  const kategoriFilterOptions = useMemo(() => {
    if (!isPublikasi) return [];
    const base = ["JURNAL", "BUKU", "PROSIDING"];
    const extras = rows
      .map((r) => String(r.nama_kategori || "").trim().toUpperCase())
      .filter((k) => k && !base.includes(k));
    const unique = Array.from(new Set([...base, ...extras]));
    return [
      { value: "all", label: "Semua Kategori" },
      ...unique.map((k) => ({ value: k, label: k })),
    ];
  }, [isPublikasi, rows]);

  const displayedRows = useMemo(() => {
    const list =
      !isPublikasi || kategoriFilter === "all"
        ? rows
        : rows.filter(
            (r) =>
              String(r.nama_kategori || "").trim().toUpperCase() ===
              kategoriFilter
          );
    return list.map((item, idx) => ({ ...item, _rowNo: idx + 1 }));
  }, [rows, isPublikasi, kategoriFilter]);

  const openCreate = () => {
    setEditingItem(null);
    setForm({
      kode: "",
      nama: "",
      nama_kategori: kategoriFilter !== "all" ? kategoriFilter : "JURNAL",
      tingkatan: "",
      point: "10",
      aktif: true,
    });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setForm({
      kode: item.kode || "",
      nama: item.nama || "",
      nama_kategori: item.nama_kategori || "JURNAL",
      tingkatan:
        item.tingkatan ||
        String(item.nama || "").replace(/^(JURNAL|BUKU|PROSIDING)\s*[—-]\s*/i, ""),
      point: item.point !== undefined ? String(item.point) : "0",
      aktif: item.aktif !== false,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const displayLabel = isPublikasi ? form.tingkatan : form.nama;
      if (editingItem) {
        updateMasterItem(sectionKey, editingItem.id, form);
        toast.success(`Data "${displayLabel}" berhasil diperbarui.`);
      } else {
        createMasterItem(sectionKey, form);
        toast.success(`Data "${displayLabel}" berhasil ditambahkan.`);
      }
      setModalOpen(false);
      setRefreshTick((t) => t + 1);
    } catch (err) {
      toast.error(err.message || "Gagal menyimpan data master.");
    }
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    deleteMasterItem(sectionKey, deleteTarget.id);
    toast.success(
      `Data "${deleteTarget.tingkatan || deleteTarget.nama}" berhasil dihapus.`
    );
    setDeleteTarget(null);
    setRefreshTick((t) => t + 1);
  };

  const columns = [
    ...(isPublikasi
      ? [
          {
            header: "No",
            accessor: "_rowNo",
            headerClassName: "w-14 text-center",
            cellClassName: "w-14 text-center font-mono text-xs text-slate-500",
            searchable: false,
          },
          {
            header: "Kategori",
            accessor: "nama_kategori",
            headerClassName: "w-32",
            cellClassName: "w-32 whitespace-nowrap",
            render: (row) => {
              const cat = String(row.nama_kategori || "LAINNYA")
                .trim()
                .toUpperCase();
              const cls =
                KATEGORI_PUBLIKASI_BADGE[cat] ||
                "border-slate-200 bg-slate-100 text-slate-700";
              return (
                <span
                  className={`inline-flex rounded-md border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${cls}`}
                >
                  {cat}
                </span>
              );
            },
          },
          {
            header: itemLabel,
            accessor: "tingkatan",
            sortValue: (row) => row.tingkatan || row.nama || "",
            render: (row) => (
              <span className="font-medium text-slate-900">
                {row.tingkatan ||
                  String(row.nama || "").replace(
                    /^(JURNAL|BUKU|PROSIDING)\s*[—-]\s*/i,
                    ""
                  )}
              </span>
            ),
          },
          {
            header: "Poin",
            accessor: "point",
            headerClassName: "w-24",
            cellClassName: "w-24 whitespace-nowrap",
            render: (row) => (
              <span className="inline-flex rounded-md border border-borderSoft bg-iceCanvas px-2 py-0.5 font-mono text-xs font-semibold text-navy">
                {Number(row.point ?? 0)} Poin
              </span>
            ),
          },
        ]
      : [
          ...(showCode
            ? [
                {
                  header: "Kode",
                  accessor: "kode",
                  cellClassName: "font-mono text-xs font-semibold text-royal w-28",
                },
              ]
            : []),
          {
            header: itemLabel,
            accessor: "nama",
            render: (row) => (
              <span className="font-medium text-slate-900">{row.nama}</span>
            ),
          },
        ]),
    {
      header: "Status",
      accessor: "aktif",
      render: (row) => (
        <span
          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${row.aktif !== false
              ? "border-success-border bg-success-soft text-success-dark"
              : "border-slate-200 bg-slate-100 text-slate-600"
            }`}
        >
          {row.aktif !== false ? "Aktif" : "Nonaktif"}
        </span>
      ),
    },
    {
      header: "Aksi",
      key: "actions",
      searchable: false,
      headerClassName: "w-28 text-left",
      cellClassName: "text-left whitespace-nowrap",
      render: (row) => (
        <div className="inline-flex items-center justify-start gap-1.5">
          <button
            type="button"
            onClick={() => openEdit(row)}
            title="Edit"
            aria-label="Edit"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-warning-border bg-warning-soft text-warning-dark transition-colors hover:bg-orange-200/70"
          >
            <Pencil className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            title="Hapus"
            aria-label="Hapus"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-danger-border bg-danger-soft text-danger-dark transition-colors hover:bg-red-200/70"
          >
            <Trash2 className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={
          <Button variant="primary" icon={Plus} onClick={openCreate}>
            Tambah Data
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={displayedRows}
        searchable
        searchPlaceholder={
          isPublikasi
            ? "Cari kategori, jenis publikasi, atau poin..."
            : `Cari ${itemLabel.toLowerCase()}...`
        }
        emptyTitle="Belum ada data master"
        emptyDescription="Klik Tambah Data untuk menambahkan referensi master baru."
        filterSlot={
          isPublikasi ? (
            <SelectInput
              aria-label="Filter Kategori Publikasi"
              value={kategoriFilter}
              onChange={(e) => setKategoriFilter(e.target.value)}
              className="w-44 py-1.5 text-xs"
              options={kategoriFilterOptions}
            />
          ) : null
        }
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? `Edit ${itemLabel}` : `Tambah ${itemLabel}`}
        subtitle="Perubahan langsung tersinkronisasi ke seluruh formulir pengguna"
        size="sm"
        footer={
          <>
            <Button
              type="button"
              variant="softCancel"
              onClick={() => setModalOpen(false)}
            >
              Batal
            </Button>
            <Button
              type="submit"
              form="masterCrudForm"
              variant="softPrimary"
              icon={Save}
            >
              {editingItem ? "Simpan Perubahan" : "Simpan"}
            </Button>
          </>
        }
      >
        <form id="masterCrudForm" onSubmit={handleSubmit} className="space-y-4">
          {isPublikasi ? (
            <>
              <FormField label="Kategori Publikasi" htmlFor="pubKategori" required>
                <SelectInput
                  id="pubKategori"
                  value={form.nama_kategori}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      nama_kategori: e.target.value,
                    }))
                  }
                  options={["JURNAL", "BUKU", "PROSIDING"]}
                  required
                />
              </FormField>

              <FormField
                label="Nama Jenis / Tingkatan Publikasi"
                htmlFor="pubTingkatan"
                required
              >
                <TextInput
                  id="pubTingkatan"
                  value={form.tingkatan}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, tingkatan: e.target.value }))
                  }
                  placeholder="Contoh: SINTA 2 / BER-ISBN / INTERNASIONAL"
                  required
                />
              </FormField>

              <FormField label="Poin Kinerja" htmlFor="pubPoint" required>
                <TextInput
                  id="pubPoint"
                  type="number"
                  min="0"
                  mono
                  value={form.point}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, point: e.target.value }))
                  }
                  required
                />
              </FormField>
            </>
          ) : (
            <>
              {showCode && (
                <FormField label="Kode" htmlFor="masterKode">
                  <TextInput
                    id="masterKode"
                    mono
                    value={form.kode}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, kode: e.target.value }))
                    }
                    placeholder="Contoh: TEK"
                  />
                </FormField>
              )}

              <FormField label={itemLabel} htmlFor="masterNama" required>
                <TextInput
                  id="masterNama"
                  value={form.nama}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, nama: e.target.value }))
                  }
                  required
                />
              </FormField>
            </>
          )}

          <label className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
            <input
              type="checkbox"
              checked={form.aktif}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, aktif: e.target.checked }))
              }
              className="h-4 w-4 rounded border-inputBorder text-royal focus:ring-royal"
            />
            Tampilkan pada dropdown formulir (Aktif)
          </label>
        </form>
      </Modal>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title="Hapus Data Master"
        confirmLabel="Hapus Data"
        message={`Apakah Anda yakin ingin menghapus "${deleteTarget?.tingkatan || deleteTarget?.nama}"?`}
      />
    </div>
  );
}
