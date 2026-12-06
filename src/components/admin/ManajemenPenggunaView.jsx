import { useMemo, useState } from "react";
import { Pencil, Plus, Save, Trash2 } from "lucide-react";
import PageHeader from "../layout/PageHeader";
import DataTable from "../common/DataTable";
import Button from "../common/Button";
import Modal from "../common/Modal";
import ConfirmModal from "../common/ConfirmModal";
import { FormField, SelectInput, TextInput } from "../common/FormControls";
import {
  createUser,
  deleteUser,
  listUsers,
  updateUser,
} from "../../services/adminService";
import { getRoleLabel, ROLES } from "../../config/roles";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function ManajemenPenggunaView() {
  const { user: currentAdmin, refreshUser } = useAuth();
  const toast = useToast();

  const [refreshTick, setRefreshTick] = useState(0);
  const [roleFilter, setRoleFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [form, setForm] = useState({
    nama_lengkap: "",
    email: "",
    role: ROLES.DOSEN,
    nidn_nim: "",
    prodi_unit: "",
    password: "uika2026",
    is_active: true,
  });

  const allUsers = useMemo(() => listUsers(), [refreshTick]);

  const filteredUsers = useMemo(() => {
    if (roleFilter === "all") return allUsers;
    return allUsers.filter((u) => u.role === roleFilter);
  }, [allUsers, roleFilter]);

  const openCreate = () => {
    setEditingUser(null);
    setForm({
      nama_lengkap: "",
      email: "",
      role: ROLES.DOSEN,
      nidn_nim: "",
      prodi_unit: "",
      password: "uika2026",
      is_active: true,
    });
    setModalOpen(true);
  };

  const openEdit = (target) => {
    setEditingUser(target);
    setForm({
      nama_lengkap: target.nama_lengkap || "",
      email: target.email || "",
      role: target.role || ROLES.DOSEN,
      nidn_nim: target.nidn_nim || "",
      prodi_unit: target.prodi_unit || "",
      password: "",
      is_active: target.is_active !== false,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        updateUser(editingUser.user_id, form);
        if (editingUser.user_id === currentAdmin?.user_id) {
          refreshUser();
        }
        toast.success(`Data pengguna "${form.nama_lengkap}" berhasil diperbarui.`);
      } else {
        createUser(form);
        toast.success(`Pengguna "${form.nama_lengkap}" berhasil ditambahkan.`);
      }
      setModalOpen(false);
      setRefreshTick((t) => t + 1);
    } catch (err) {
      toast.error(err.message || "Gagal menyimpan data pengguna.");
    }
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    try {
      deleteUser(deleteTarget.user_id, currentAdmin?.user_id);
      toast.success(`Pengguna "${deleteTarget.nama_lengkap}" berhasil dihapus.`);
      setRefreshTick((t) => t + 1);
    } catch (err) {
      toast.error(err.message || "Gagal menghapus pengguna.");
    } finally {
      setDeleteTarget(null);
    }
  };

  const columns = [
    {
      header: "Nama Lengkap",
      accessor: "nama_lengkap",
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.nama_lengkap}</p>
          <p className="font-mono text-xs text-slate-500">{row.email}</p>
        </div>
      ),
    },
    {
      header: "NIDN / NPM / NIP",
      accessor: "nidn_nim",
      cellClassName: "font-mono text-xs font-semibold text-slate-800",
    },
    {
      header: "Peran",
      accessor: "role",
      render: (row) => (
        <span className="inline-flex rounded-md border border-borderSoft bg-softBlue px-2.5 py-0.5 text-xs font-semibold text-royal">
          {getRoleLabel(row.role)}
        </span>
      ),
    },
    {
      header: "Unit Kerja / Prodi",
      accessor: "prodi_unit",
      cellClassName: "text-xs text-slate-700",
    },
    {
      header: "Status",
      accessor: "is_active",
      render: (row) => (
        <span
          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${row.is_active
              ? "border-success-border bg-success-soft text-success-dark"
              : "border-danger-border bg-danger-soft text-danger-dark"
            }`}
        >
          {row.is_active ? "Aktif" : "Nonaktif"}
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
            disabled={row.user_id === currentAdmin?.user_id}
            onClick={() => setDeleteTarget(row)}
            title={
              row.user_id === currentAdmin?.user_id
                ? "Akun aktif tidak dapat dihapus"
                : "Hapus"
            }
            aria-label="Hapus"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-danger-border bg-danger-soft text-danger-dark transition-colors hover:bg-red-200/70 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-300"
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
        title="Manajemen Pengguna"
        subtitle="Kelola akun Admin LPPM, Reviewer, Dosen, dan Mahasiswa yang terhubung dengan referensi tim"
        actions={
          <Button variant="primary" icon={Plus} onClick={openCreate}>
            Tambah Pengguna
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={filteredUsers}
        rowKey="user_id"
        searchable
        searchPlaceholder="Cari nama, email, atau NIDN/NPM/NIP..."
        filterSlot={
          <SelectInput
            aria-label="Filter Role Pengguna"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="w-44 py-1.5 text-xs"
            options={[
              { value: "all", label: "Semua Peran" },
              { value: ROLES.ADMIN, label: "Admin LPPM" },
              { value: ROLES.REVIEWER, label: "Reviewer" },
              { value: ROLES.DOSEN, label: "Dosen" },
              { value: ROLES.MAHASISWA, label: "Mahasiswa" },
            ]}
          />
        }
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingUser ? "Edit Data Pengguna" : "Tambah Pengguna Baru"}
        subtitle="Akun Dosen dan Mahasiswa otomatis tersinkron ke daftar autocomplete anggota"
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
            <Button type="submit" form="userForm" variant="softPrimary" icon={Save}>
              {editingUser ? "Simpan Perubahan" : "Simpan Pengguna"}
            </Button>
          </>
        }
      >
        <form id="userForm" onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Nama Lengkap & Gelar" htmlFor="uNama" required>
            <TextInput
              id="uNama"
              value={form.nama_lengkap}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, nama_lengkap: e.target.value }))
              }
              required
            />
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Email" htmlFor="uEmail" required>
              <TextInput
                id="uEmail"
                type="email"
                mono
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="nama@gmail.com"
                required
              />
            </FormField>

            <FormField label="Peran Sistem" htmlFor="uRole" required>
              <SelectInput
                id="uRole"
                value={form.role}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, role: e.target.value }))
                }
                options={[
                  { value: ROLES.ADMIN, label: "Admin LPPM" },
                  { value: ROLES.REVIEWER, label: "Reviewer" },
                  { value: ROLES.DOSEN, label: "Dosen" },
                  { value: ROLES.MAHASISWA, label: "Mahasiswa" },
                ]}
              />
            </FormField>

            <FormField label="NIDN / NPM / NIP" htmlFor="uId" required>
              <TextInput
                id="uId"
                mono
                value={form.nidn_nim}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, nidn_nim: e.target.value }))
                }
                required
              />
            </FormField>

            <FormField label="Prodi / Unit Kerja" htmlFor="uUnit" required>
              <TextInput
                id="uUnit"
                value={form.prodi_unit}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, prodi_unit: e.target.value }))
                }
                placeholder="Prodi Teknik Informatika"
                required
              />
            </FormField>
          </div>

          {!editingUser && (
            <FormField
              label="Kata Sandi Awal"
              htmlFor="uPass"
              hint="Default kata sandi demo adalah uika2026."
            >
              <TextInput
                id="uPass"
                type="text"
                mono
                value={form.password}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, password: e.target.value }))
                }
              />
            </FormField>
          )}

          <label className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, is_active: e.target.checked }))
              }
              className="h-4 w-4 rounded border-inputBorder text-royal focus:ring-royal"
            />
            Status Akun Aktif (dapat login ke sistem)
          </label>
        </form>
      </Modal>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title="Hapus Pengguna"
        confirmLabel="Hapus Akun"
        message={`Apakah Anda yakin ingin menghapus akun "${deleteTarget?.nama_lengkap}"?`}
      />
    </div>
  );
}
