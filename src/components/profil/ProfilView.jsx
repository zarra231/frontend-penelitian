import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Camera,
  Eye,
  Pencil,
  Plus,
  Trash2,
  UserRound,
} from "lucide-react";
import PageHeader from "../layout/PageHeader";
import Card from "../common/Card";
import Button from "../common/Button";
import DataTable from "../common/DataTable";
import StatusBadge from "../common/StatusBadge";
import ConfirmModal from "../common/ConfirmModal";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { getProfilTabsByRole } from "../../config/navigation";
import { getRoleLabel, ROLES } from "../../config/roles";
import {
  deleteJabfung,
  deleteKepangkatan,
  getProfile,
  updateProfilePhoto,
} from "../../services/profilService";

function InfoGrid({ items = [] }) {
  return (
    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className={`rounded-lg border border-borderSoft bg-iceCanvas/60 px-4 py-3 ${item.span2 ? "sm:col-span-2" : ""
            }`}
        >
          <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {item.label}
          </dt>
          <dd
            className={`mt-1 break-words text-sm font-medium text-slate-900 ${item.mono ? "font-mono text-[13px]" : ""
              }`}
          >
            {item.value ? String(item.value) : "-"}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function ProfilView() {
  const { user } = useAuth();
  const toast = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const role = user?.role;
  const base = `/${role}`;
  const tabs = getProfilTabsByRole(role);

  const [profile, setProfile] = useState(() => getProfile(user));
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    setProfile(getProfile(user));
  }, [user]);

  const validHashes = tabs.map((t) => t.hash);
  const activeHash = validHashes.includes(location.hash)
    ? location.hash
    : tabs[0]?.hash || "#kependudukan";

  useEffect(() => {
    if (!location.hash || !validHashes.includes(location.hash)) {
      navigate(`${location.pathname}${activeHash}`, { replace: true });
    }
  }, [location.hash, location.pathname, activeHash, navigate, validHashes]);

  const pribadi = profile?.pribadi || {};
  const kependudukan = profile?.kependudukan || {};
  const alamat = profile?.alamatKontak || {};
  const keluarga = profile?.keluarga || {};
  const wali = profile?.wali || {};
  const lainya = profile?.lainya || {};
  const kepangkatanList = profile?.kepangkatan || [];
  const jabfungList = profile?.jabatanFungsional || [];

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("File harus berupa gambar (JPG, PNG, atau WEBP).");
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      toast.error("Ukuran foto maksimal 1,5 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const next = updateProfilePhoto(user, String(reader.result || ""));
      setProfile(next);
      toast.success("Foto profil berhasil diperbarui.");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleRemovePhoto = () => {
    const next = updateProfilePhoto(user, "");
    setProfile(next);
    toast.info("Foto profil dikembalikan ke avatar default.");
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === "kepangkatan") {
      deleteKepangkatan(user, deleteTarget.item.id);
      toast.success("Riwayat kepangkatan berhasil dihapus.");
    } else if (deleteTarget.type === "jabfung") {
      deleteJabfung(user, deleteTarget.item.id);
      toast.success("Riwayat jabatan fungsional berhasil dihapus.");
    }
    setProfile(getProfile(user));
    setDeleteTarget(null);
  };

  const kepangkatanColumns = [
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
      key: "status",
      headerClassName: "w-32 text-left",
      cellClassName: "text-left whitespace-nowrap",
      render: (row) => <StatusBadge status={row.status ?? 1} />,
    },
    {
      header: "Golongan/Pangkat",
      accessor: "pangkat",
      headerClassName: "text-left",
      cellClassName: "text-left",
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900">
            {row.golongan_ruang ? `${row.golongan_ruang} — ` : ""}
            {row.pangkat}
          </p>
        </div>
      ),
    },
    {
      header: "No. SK",
      accessor: "nomor_sk",
      headerClassName: "text-left",
      cellClassName:
        "text-left font-mono text-xs text-slate-800 whitespace-nowrap",
    },
    {
      header: "Terhitung Mulai Tanggal",
      accessor: "tmt_pangkat",
      headerClassName: "text-left",
      cellClassName: "text-left font-mono text-xs whitespace-nowrap",
    },
    {
      header: "Tanggal SK",
      accessor: "tanggal_sk",
      headerClassName: "text-left",
      cellClassName: "text-left font-mono text-xs whitespace-nowrap",
    },
    {
      header: "Aksi",
      key: "actions",
      searchable: false,
      headerClassName: "w-36 text-left",
      cellClassName: "text-left whitespace-nowrap",
      render: (row) => (
        <div className="inline-flex items-center justify-start gap-1.5">
          <Link
            to={`/dosen/profil/kepangkatan/detail/${row.id}`}
            title="Detail"
            aria-label="Detail"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-borderSoft bg-white text-slate-700 transition-colors hover:border-royal/40 hover:bg-softBlue hover:text-royal"
          >
            <Eye className="h-4 w-4" strokeWidth={1.75} />
          </Link>
          <Link
            to={`/dosen/profil/kepangkatan/edit/${row.id}`}
            title="Edit"
            aria-label="Edit"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-warning-border bg-warning-soft text-warning-dark transition-colors hover:bg-orange-200/70"
          >
            <Pencil className="h-4 w-4" strokeWidth={1.75} />
          </Link>
          <button
            type="button"
            onClick={() =>
              setDeleteTarget({ type: "kepangkatan", item: row })
            }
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

  const jabfungColumns = [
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
      key: "status",
      headerClassName: "w-32 text-left",
      cellClassName: "text-left whitespace-nowrap",
      render: (row) => <StatusBadge status={row.status ?? 1} />,
    },
    {
      header: "Jabatan Fungsional",
      accessor: "jabatan_fungsional",
      headerClassName: "text-left",
      cellClassName: "text-left",
      render: (row) => (
        <span className="font-semibold text-slate-900">
          {row.jabatan_fungsional}
        </span>
      ),
    },
    {
      header: "Angka Kredit",
      accessor: "angka_kredit",
      headerClassName: "text-left",
      cellClassName:
        "text-left font-mono text-xs font-semibold text-royal whitespace-nowrap",
    },
    {
      header: "No. SK",
      accessor: "nomor_sk",
      headerClassName: "text-left",
      cellClassName:
        "text-left font-mono text-xs text-slate-800 whitespace-nowrap",
    },
    {
      header: "Terhitung Mulai Tanggal",
      accessor: "tmt_jabatan",
      headerClassName: "text-left",
      cellClassName: "text-left font-mono text-xs whitespace-nowrap",
    },
    {
      header: "Aksi",
      key: "actions",
      searchable: false,
      headerClassName: "w-36 text-left",
      cellClassName: "text-left whitespace-nowrap",
      render: (row) => (
        <div className="inline-flex items-center justify-start gap-1.5">
          <Link
            to={`/dosen/profil/jabatan-fungsional/detail/${row.id}`}
            title="Detail"
            aria-label="Detail"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-borderSoft bg-white text-slate-700 transition-colors hover:border-royal/40 hover:bg-softBlue hover:text-royal"
          >
            <Eye className="h-4 w-4" strokeWidth={1.75} />
          </Link>
          <Link
            to={`/dosen/profil/jabatan-fungsional/edit/${row.id}`}
            title="Edit"
            aria-label="Edit"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-warning-border bg-warning-soft text-warning-dark transition-colors hover:bg-orange-200/70"
          >
            <Pencil className="h-4 w-4" strokeWidth={1.75} />
          </Link>
          <button
            type="button"
            onClick={() => setDeleteTarget({ type: "jabfung", item: row })}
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
      {/* Kartu Ringkasan Data Pribadi */}
      <Card
        title="Data Pribadi"
        subtitle="Informasi utama identitas sivitas akademika Universitas Ibn Khaldun Bogor"
        action={
          <Link to={`${base}/profil/edit`}>
            <Button size="sm" variant="primary" icon={Pencil}>
              Edit Data Pribadi
            </Button>
          </Link>
        }
      >
        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Foto Profil */}
          <div className="flex flex-col items-center gap-3 lg:w-52 lg:shrink-0">
            <div className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-xl border border-borderSoft bg-softBlue">
              {pribadi.foto_url ? (
                <img
                  src={pribadi.foto_url}
                  alt={pribadi.nama_lengkap}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound
                  className="h-14 w-14 text-royal/70"
                  strokeWidth={1.5}
                />
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />
            <div className="flex flex-wrap justify-center gap-2">
              <Button
                size="sm"
                variant="outline"
                icon={Camera}
                onClick={() => fileInputRef.current?.click()}
              >
                Ubah Foto
              </Button>
              {pribadi.foto_url && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleRemovePhoto}
                  className="text-danger-dark hover:bg-danger-soft"
                >
                  Hapus
                </Button>
              )}
            </div>
          </div>

          {/* Detail Data Pribadi */}
          <div className="flex-1 space-y-4">
            <div className="border-b border-borderMuted pb-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  {pribadi.nama_lengkap || user?.nama}
                </h2>
                <span className="rounded-md border border-borderSoft bg-softBlue px-2.5 py-0.5 text-xs font-semibold text-royal">
                  {getRoleLabel(role)}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {pribadi.jabatan_akademik_ringkas || user?.unit} —{" "}
                {pribadi.fakultas || user?.fakultas}
              </p>
              {pribadi.bio_singkat && (
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {pribadi.bio_singkat}
                </p>
              )}
            </div>

            <InfoGrid
              items={[
                {
                  label: user?.identifierLabel || "Identitas",
                  value: user?.identifier,
                  mono: true,
                },
                { label: "Jenis Kelamin", value: pribadi.jenis_kelamin },
                {
                  label: "Tempat, Tanggal Lahir",
                  value: [pribadi.tempat_lahir, pribadi.tanggal_lahir]
                    .filter(Boolean)
                    .join(", "),
                },
                { label: "Agama", value: pribadi.agama },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Header Tab Dinamis per Role */}
      <PageHeader
        title="Kelengkapan Data Profil"
        subtitle="Pilih tab di bawah untuk meninjau atau memperbarui rincian profil Anda"
        tabs={tabs}
        activeTab={activeHash}
      />

      {/* Konten Tab Aktif */}
      {activeHash === "#kependudukan" && (
        <Card
          title="Data Kependudukan"
          subtitle="Catatan NIK, agama, dan kewarganegaraan"
          action={
            <Link to={`${base}/profil/kependudukan/edit`}>
              <Button size="sm" variant="primary" icon={Pencil}>
                Edit Kependudukan
              </Button>
            </Link>
          }
        >
          <InfoGrid
            items={[
              { label: "NIK", value: kependudukan.nik, mono: true },
              {
                label: "Agama",
                value: kependudukan.agama || pribadi.agama,
              },
              { label: "Kewarganegaraan", value: kependudukan.kewarganegaraan },
            ]}
          />
        </Card>
      )}

      {activeHash === "#alamat-dan-kontak" && (
        <Card
          title="Alamat & Kontak"
          subtitle="Alamat resmi KTP, domisili terkini, dan kontak komunikasi aktif"
          action={
            <Link to={`${base}/profil/alamat-dan-kontak/edit`}>
              <Button size="sm" variant="primary" icon={Pencil}>
                Edit Alamat & Kontak
              </Button>
            </Link>
          }
        >
          <InfoGrid
            items={[
              {
                label: "Alamat",
                value: alamat.alamat || alamat.alamat_ktp,
                span2: true,
              },
              { label: "RT / RW", value: alamat.rt_rw, mono: true },
              { label: "Kelurahan / Desa", value: alamat.kelurahan },
              { label: "Kecamatan", value: alamat.kecamatan },
              { label: "Kota / Kabupaten", value: alamat.kota_kabupaten },
              { label: "Provinsi", value: alamat.provinsi },
              { label: "Kode Pos", value: alamat.kode_pos, mono: true },
              { label: "Nomor HP", value: alamat.no_hp, mono: true },
              {
                label: "Email Pribadi",
                value: alamat.email_pribadi || user?.email,
                mono: true,
              },
            ]}
          />
        </Card>
      )}

      {activeHash === "#keluarga" && (
        <Card
          title="Data Keluarga & Kontak Darurat"
          subtitle="Informasi orang tua, pasangan, dan kontak darurat"
          action={
            <Link to={`${base}/profil/keluarga/edit`}>
              <Button size="sm" variant="primary" icon={Pencil}>
                Edit Keluarga
              </Button>
            </Link>
          }
        >
          <InfoGrid
            items={[
              {
                label: "Status Perkawinan",
                value: keluarga.status_perkawinan || keluarga.status_hubungan,
              },
              { label: "Nama Pasangan", value: keluarga.nama_pasangan },
              { label: "NIP Pasangan", value: keluarga.nip_pasangan, mono: true },
              { label: "Pekerjaan Pasangan", value: keluarga.pekerjaan_pasangan },
              {
                label: "Terhitung Mulai Tanggal PNS Pasangan",
                value: keluarga.terhitung_mulai_tgl_pns_pasangan,
              },
            ]}
          />
        </Card>
      )}

      {activeHash === "#wali" && role === ROLES.MAHASISWA && (
        <Card
          title="Data Wali Mahasiswa"
          subtitle="Informasi wali penanggung jawab mahasiswa"
          action={
            <Link to="/mahasiswa/profil/wali/edit">
              <Button size="sm" variant="primary" icon={Pencil}>
                Edit Data Wali
              </Button>
            </Link>
          }
        >
          <InfoGrid
            items={[
              { label: "Nama Wali", value: wali.nama_wali },
              {
                label: "No. Telp Wali",
                value: wali.no_telp_wali || wali.no_hp_wali,
                mono: true,
              },
              { label: "Alamat Wali", value: wali.alamat_wali, span2: true },
            ]}
          />
        </Card>
      )}

      {activeHash === "#lainya" &&
        (role === ROLES.DOSEN || role === ROLES.MAHASISWA) && (
          <Card
            title="Data Lainnya"
            subtitle={
              role === ROLES.MAHASISWA
                ? "Informasi pekerjaan, tanda tangan digital (TTD), dan foto sebagai narasumber"
                : "Tanda tangan digital (TTD) dan foto dokumentasi sebagai narasumber"
            }
            action={
              <Link to={`${base}/profil/lainya/edit`}>
                <Button size="sm" variant="primary" icon={Pencil}>
                  Edit Data Lainnya
                </Button>
              </Link>
            }
          >
            <div className="space-y-5">
              {role === ROLES.MAHASISWA && (
                <InfoGrid
                  items={[
                    { label: "Pekerjaan", value: lainya.pekerjaan },
                    {
                      label: "Alamat Pekerjaan",
                      value: lainya.alamat_pekerjaan,
                      span2: true,
                    },
                  ]}
                />
              )}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-borderSoft bg-iceCanvas/60 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  TTD
                </p>
                {lainya.ttd_url ? (
                  <div className="mt-3 space-y-2">
                    <div className="flex h-44 items-center justify-center overflow-hidden rounded-lg border border-borderSoft bg-white p-3">
                      <img
                        src={lainya.ttd_url}
                        alt="TTD"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    {lainya.ttd_nama && (
                      <p className="truncate font-mono text-[11px] text-slate-500">
                        {lainya.ttd_nama}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="mt-3 flex h-44 items-center justify-center rounded-lg border border-dashed border-borderSoft bg-white px-4 text-center text-xs text-slate-400">
                    Belum ada TTD yang diunggah.
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-borderSoft bg-iceCanvas/60 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Foto sebagai Narasumber
                </p>
                {lainya.foto_narasumber_url ? (
                  <div className="mt-3 space-y-2">
                    <div className="flex h-44 items-center justify-center overflow-hidden rounded-lg border border-borderSoft bg-white p-3">
                      <img
                        src={lainya.foto_narasumber_url}
                        alt="Foto sebagai Narasumber"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    {lainya.foto_narasumber_nama && (
                      <p className="truncate font-mono text-[11px] text-slate-500">
                        {lainya.foto_narasumber_nama}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="mt-3 flex h-44 items-center justify-center rounded-lg border border-dashed border-borderSoft bg-white px-4 text-center text-xs text-slate-400">
                    Belum ada foto sebagai narasumber yang diunggah.
                  </div>
                )}
              </div>
            </div>
            </div>
          </Card>
        )}

      {activeHash === "#kepangkatan" && role === ROLES.DOSEN && (
        <Card
          title="Riwayat Kepangkatan Dosen"
          subtitle="Daftar SK penetapan pangkat dan golongan ruang dosen tetap"
          action={
            <Link to="/dosen/profil/kepangkatan/create">
              <Button size="sm" variant="primary" icon={Plus}>
                Tambah Kepangkatan
              </Button>
            </Link>
          }
        >
          <DataTable
            columns={kepangkatanColumns}
            data={kepangkatanList}
            searchable={false}
            emptyTitle="Belum ada riwayat kepangkatan"
            emptyDescription="Klik Tambah Kepangkatan untuk mencatat riwayat SK pangkat Anda."
          />
        </Card>
      )}

      {activeHash === "#jabatan-fungsional" && role === ROLES.DOSEN && (
        <Card
          title="Riwayat Jabatan Fungsional Akademik"
          subtitle="Daftar SK pengangkatan jabatan fungsional dosen (Asisten Ahli, Lektor, Lektor Kepala, Guru Besar)"
          action={
            <Link to="/dosen/profil/jabatan-fungsional/create">
              <Button size="sm" variant="primary" icon={Plus}>
                Tambah Jabatan Fungsional
              </Button>
            </Link>
          }
        >
          <DataTable
            columns={jabfungColumns}
            data={jabfungList}
            searchable={false}
            emptyTitle="Belum ada riwayat jabatan fungsional"
            emptyDescription="Klik Tambah Jabatan Fungsional untuk mencatat riwayat SK jabatan akademik."
          />
        </Card>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title="Hapus Riwayat Profil"
        confirmLabel="Hapus Data"
        message={
          deleteTarget?.type === "kepangkatan"
            ? `Apakah Anda yakin ingin menghapus riwayat kepangkatan "${deleteTarget.item.pangkat} (${deleteTarget.item.golongan_ruang})"?`
            : `Apakah Anda yakin ingin menghapus riwayat jabatan fungsional "${deleteTarget?.item?.jabatan_fungsional}"?`
        }
      />
    </div>
  );
}
