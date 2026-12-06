import { useMemo, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import PageHeader from "../layout/PageHeader";
import DataTable from "../common/DataTable";
import Button from "../common/Button";
import Modal from "../common/Modal";
import ConfirmModal from "../common/ConfirmModal";
import { FormField, TextareaInput, TextInput } from "../common/FormControls";
import {
  createModule,
  deleteModule,
  listModules,
  toggleModuleStatus,
} from "../../services/adminService";
import { getRoleLabel, ROLE_LIST, ROLES } from "../../config/roles";
import { useToast } from "../../context/ToastContext";

export default function ManajemenModulView() {
  const toast = useToast();
  const [refreshTick, setRefreshTick] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [form, setForm] = useState({
    nama: "",
    slug: "",
    deskripsi: "",
    roles: [ROLES.ADMIN, ROLES.REVIEWER, ROLES.DOSEN],
  });

  const modules = useMemo(() => listModules(), [refreshTick]);

  const handleToggleRole = (role) => {
    setForm((prev) => {
      const exists = prev.roles.includes(role);
      const nextRoles = exists
        ? prev.roles.filter((r) => r !== role)
        : [...prev.roles, role];
      return { ...prev, roles: nextRoles };
    });
  };

  const handleNameChange = (e) => {
    const nama = e.target.value;
    const autoSlug = nama
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    setForm((prev) => ({
      ...prev,
      nama,
      slug: autoSlug,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.roles.length === 0) {
      toast.error("Pilih minimal 1 role yang diizinkan mengakses modul ini.");
      return;
    }

    try {
      const created = createModule(form);
      toast.success(
        `Modul "${created.nama}" berhasil ditambahkan dan disinkronkan ke Sidebar.`
      );
      setModalOpen(false);
      setForm({
        nama: "",
        slug: "",
        deskripsi: "",
        roles: [ROLES.ADMIN, ROLES.REVIEWER, ROLES.DOSEN],
      });
      setRefreshTick((t) => t + 1);
    } catch (err) {
      toast.error(err.message || "Gagal menambahkan modul.");
    }
  };

  const handleToggleStatus = (mod) => {
    const updated = toggleModuleStatus(mod.id);
    toast.info(
      `Modul "${updated.nama}" sekarang ${
        updated.aktif ? "Aktif" : "Nonaktif"
      }.`
    );
    setRefreshTick((t) => t + 1);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    try {
      deleteModule(deleteTarget.id);
      toast.success(`Modul "${deleteTarget.nama}" berhasil dihapus.`);
      setRefreshTick((t) => t + 1);
    } catch (err) {
      toast.error(err.message || "Gagal menghapus modul.");
    } finally {
      setDeleteTarget(null);
    }
  };

  const columns = [
    {
      header: "Nama Modul",
      accessor: "nama",
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.nama}</p>
          <p className="mt-0.5 text-xs text-slate-500">
            {row.deskripsi || "-"}
          </p>
        </div>
      ),
    },
    {
      header: "Slug URL",
      accessor: "slug",
      cellClassName: "font-mono text-xs text-slate-700",
      render: (row) => (
        <span className="font-mono text-xs">
          /pelaksanaan-penelitian/{row.slug}
        </span>
      ),
    },
    {
      header: "Hak Akses Role",
      key: "roles",
      searchable: false,
      render: (row) => (
        <div className="flex flex-wrap gap-1">
          {(row.roles || []).map((r) => (
            <span
              key={r}
              className="rounded-md border border-borderSoft bg-iceCanvas px-2 py-0.5 text-[11px] font-medium text-slate-700"
            >
              {getRoleLabel(r)}
            </span>
          ))}
        </div>
      ),
    },
    {
      header: "Status Modul",
      accessor: "aktif",
      render: (row) => (
        <button
          type="button"
          onClick={() => handleToggleStatus(row)}
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
            row.aktif
              ? "border-success-border bg-success-soft text-success-dark hover:bg-green-200/60"
              : "border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              row.aktif ? "bg-success" : "bg-slate-400"
            }`}
          />
          {row.aktif ? "Aktif" : "Nonaktif"}
        </button>
      ),
    },
    {
      header: "Aksi",
      key: "actions",
      searchable: false,
      headerClassName: "text-right",
      cellClassName: "text-right",
      render: (row) =>
        row.is_core ? (
          <span className="text-xs text-slate-400">Bawaan Sistem</span>
        ) : (
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            className="inline-flex items-center gap-1 rounded-md border border-danger-border bg-danger-soft px-2.5 py-1 text-xs font-medium text-danger-dark hover:bg-red-200/70"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            Hapus
          </button>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manajemen Modul Luaran"
        subtitle="Atur ketersediaan modul pada dropdown Pelaksanaan Penelitian untuk setiap role pengguna"
        actions={
          <Button
            variant="primary"
            icon={Plus}
            onClick={() => setModalOpen(true)}
          >
            Tambah Modul Baru
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={modules}
        searchable
        searchPlaceholder="Cari nama atau slug modul..."
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Tambah Modul Luaran Baru"
        subtitle="Modul aktif otomatis muncul di menu dropdown Pelaksanaan Penelitian pada role terpilih"
        size="md"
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
              form="addModuleForm"
              variant="softPrimary"
              icon={Save}
            >
              Simpan Modul
            </Button>
          </>
        }
      >
        <form id="addModuleForm" onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Nama Modul" htmlFor="modNama" required>
            <TextInput
              id="modNama"
              value={form.nama}
              onChange={handleNameChange}
              placeholder="Contoh: Pengabdian Masyarakat atau Buku Ajar"
              required
            />
          </FormField>

          <FormField
            label="Slug URL"
            htmlFor="modSlug"
            required
            hint="Digunakan sebagai rute /{role}/pelaksanaan-penelitian/{slug}"
          >
            <TextInput
              id="modSlug"
              mono
              value={form.slug}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, slug: e.target.value }))
              }
              placeholder="pengabdian-masyarakat"
              required
            />
          </FormField>

          <FormField label="Deskripsi Singkat" htmlFor="modDesc">
            <TextareaInput
              id="modDesc"
              rows={2}
              value={form.deskripsi}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, deskripsi: e.target.value }))
              }
              placeholder="Jelaskan cakupan luaran modul ini"
            />
          </FormField>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">
              Role yang Diizinkan Mengakses *
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {ROLE_LIST.map((r) => (
                <label
                  key={r}
                  className="flex items-center gap-2 rounded-xl border border-borderSoft bg-iceCanvas/70 px-3 py-2 text-xs font-medium text-slate-800"
                >
                  <input
                    type="checkbox"
                    checked={form.roles.includes(r)}
                    onChange={() => handleToggleRole(r)}
                    className="h-4 w-4 rounded border-inputBorder text-royal focus:ring-royal"
                  />
                  {getRoleLabel(r)}
                </label>
              ))}
            </div>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title="Hapus Modul Dinamis"
        confirmLabel="Hapus Modul"
        message={`Apakah Anda yakin ingin menghapus modul "${deleteTarget?.nama}"? Tautan sidebar untuk modul ini akan ikut dihapus.`}
      />
    </div>
  );
}
