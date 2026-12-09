import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Eye,
  FileText,
  FlaskConical,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../common/Card";
import Button from "../common/Button";
import StatusBadge from "../common/StatusBadge";
import { useAuth } from "../../context/AuthContext";
import { getRoleLabel, ROLES } from "../../config/roles";
import { STATUS_PENGAJUAN } from "../../config/constants";
import { getProfileCompletion } from "../../services/profilService";
import { getAllForUser as getPenelitianForUser } from "../../services/penelitianService";
import { getAllForUser as getPublikasiForUser } from "../../services/publikasiService";
import { getAllForUser as getHkiForUser } from "../../services/hkiService";
import { getAllReviewQueues } from "../../services/reviewService";
import { listUsers } from "../../services/adminService";

const KPI_TONE_CLASSES = {
  blue: {
    iconBox: "bg-softBlue text-royal border-borderSoft",
    leftBar: "bg-royal",
  },
  navy: {
    iconBox: "bg-softBlue text-navy border-borderSoft",
    leftBar: "bg-navy",
  },
  green: {
    iconBox: "bg-success-soft text-success border-success-border",
    leftBar: "bg-success",
  },
  orange: {
    iconBox: "bg-warning-soft text-warning border-warning-border",
    leftBar: "bg-warning",
  },
  red: {
    iconBox: "bg-danger-soft text-danger border-danger-border",
    leftBar: "bg-danger",
  },
};

function getDashboardSummary(role, user) {
  const penelitianList = getPenelitianForUser(user);
  const publikasiList = getPublikasiForUser(user);
  const hkiList = getHkiForUser(user);
  const allRecords = [...penelitianList, ...publikasiList, ...hkiList];

  const approvedCount = allRecords.filter(
    (item) => Number(item.status) === STATUS_PENGAJUAN.DITERIMA
  ).length;
  const needRevisionCount = allRecords.filter(
    (item) => Number(item.status) === STATUS_PENGAJUAN.DITOLAK
  ).length;
  const pendingCount = allRecords.filter(
    (item) => Number(item.status) === STATUS_PENGAJUAN.PROSES
  ).length;

  let kpis = [];
  if (role === ROLES.ADMIN) {
    const totalUsers = listUsers().length;
    kpis = [
      {
        label: "Total Lintas Modul",
        value: String(allRecords.length),
        sub: `${penelitianList.length} Pnl • ${publikasiList.length} Pub • ${hkiList.length} HKI`,
        icon: FlaskConical,
        tone: "blue",
      },
      {
        label: "Diterima",
        value: String(approvedCount),
        sub: "Luaran tervalidasi LPPM",
        icon: CheckCircle2,
        tone: "green",
      },
      {
        label: "Proses Verifikasi",
        value: String(pendingCount),
        sub: "Menunggu peninjauan",
        icon: Clock,
        tone: "orange",
      },
      {
        label: "Total Pengguna Sistem",
        value: String(totalUsers),
        sub: `${needRevisionCount} pengajuan berstatus revisi`,
        icon: Users,
        tone: "red",
      },
    ];
  } else if (role === ROLES.REVIEWER) {
    kpis = [
      {
        label: "Menunggu Verifikasi",
        value: String(pendingCount),
        sub: `${penelitianList.filter((i) => Number(i.status) === 0).length} Pnl • ${publikasiList.filter((i) => Number(i.status) === 0).length} Pub • ${hkiList.filter((i) => Number(i.status) === 0).length} HKI`,
        icon: Clock,
        tone: "orange",
      },
      {
        label: "Disetujui",
        value: String(approvedCount),
        sub: `${penelitianList.filter((i) => Number(i.status) === 1).length} Pnl • ${publikasiList.filter((i) => Number(i.status) === 1).length} Pub • ${hkiList.filter((i) => Number(i.status) === 1).length} HKI`,
        icon: CheckCircle2,
        tone: "green",
      },
      {
        label: "Ditolak",
        value: String(needRevisionCount),
        sub: `${penelitianList.filter((i) => Number(i.status) === 2).length} Pnl • ${publikasiList.filter((i) => Number(i.status) === 2).length} Pub • ${hkiList.filter((i) => Number(i.status) === 2).length} HKI`,
        icon: ClipboardCheck,
        tone: "red",
      },
      {
        label: "Total Pengajuan Masuk",
        value: String(allRecords.length),
        sub: "Seluruh modul luaran",
        icon: BookOpen,
        tone: "blue",
      },
    ];
  } else {
    kpis = [
      {
        label: "Total Penelitian",
        value: String(penelitianList.length),
        sub: role === ROLES.MAHASISWA ? "Keterlibatan tim riset" : "Usulan & pelaksanaan",
        icon: FlaskConical,
        tone: "blue",
      },
      {
        label: "Total Publikasi Karya",
        value: String(publikasiList.length),
        sub: "Jurnal, prosiding & buku",
        icon: BookOpen,
        tone: "green",
      },
      {
        label: "Total HKI",
        value: String(hkiList.length),
        sub: "Hak cipta, paten & merek",
        icon: Award,
        tone: "navy",
      },
      {
        label: "Dalam Proses",
        value: String(pendingCount),
        sub: `${needRevisionCount} ditolak`,
        icon: Clock,
        tone: "orange",
      },
    ];
  }

  return {
    kpis,
    penelitianCount: penelitianList.length,
    publikasiCount: publikasiList.length,
    hkiCount: hkiList.length,
    approvedCount,
    pendingCount,
    needRevisionCount,
    totalCount: allRecords.length,
    allRecords,
  };
}

function AdminChartsSection({ summary }) {
  const {
    penelitianCount,
    publikasiCount,
    hkiCount,
    approvedCount,
    pendingCount,
    needRevisionCount,
    totalCount,
    allRecords,
  } = summary;

  const monthLabels = [
    { key: "01", label: "Jan" },
    { key: "02", label: "Feb" },
    { key: "03", label: "Mar" },
    { key: "04", label: "Apr" },
    { key: "05", label: "Mei" },
    { key: "06", label: "Jun" },
  ];

  const monthlySeries = monthLabels.map((m) => {
    const count = allRecords.filter((rec) => {
      const dateStr = String(rec.created_at || rec.updated_at || "");
      return dateStr.slice(5, 7) === m.key;
    }).length;
    return { ...m, count };
  });

  const maxMonthly = Math.max(1, ...monthlySeries.map((m) => m.count));

  const statusDistribution = [
    {
      label: "Diterima",
      count: approvedCount,
      barClass: "bg-success",
      badgeClass: "bg-success-soft text-success-dark",
    },
    {
      label: "Proses",
      count: pendingCount,
      barClass: "bg-warning",
      badgeClass: "bg-warning-soft text-warning-dark",
    },
    {
      label: "Ditolak",
      count: needRevisionCount,
      barClass: "bg-danger",
      badgeClass: "bg-danger-soft text-danger-dark",
    },
  ];

  const moduleDistribution = [
    { label: "Penelitian", count: penelitianCount, barClass: "bg-royal" },
    { label: "Publikasi Karya", count: publikasiCount, barClass: "bg-ocean" },
    { label: "HKI", count: hkiCount, barClass: "bg-navy" },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Grafik Batang Tren Pengajuan Bulanan */}
      <Card
        title="Tren Pengajuan Bulanan (2026)"
        subtitle="Distribusi jumlah pengajuan masuk lintas modul per bulan"
        className="lg:col-span-7"
        action={
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-borderSoft bg-softBlue px-2.5 py-1 font-mono text-[11px] font-semibold text-royal">
            <BarChart3 className="h-3.5 w-3.5" strokeWidth={1.75} />
            Khusus Admin LPPM
          </span>
        }
      >
        <div className="flex h-52 items-end justify-between gap-3 rounded-xl border border-borderSoft bg-iceCanvas/60 px-5 pb-4 pt-6">
          {monthlySeries.map((item) => {
            const heightPct = Math.max(12, Math.round((item.count / maxMonthly) * 100));
            return (
              <div
                key={item.key}
                className="flex flex-1 flex-col items-center gap-2"
              >
                <span className="font-mono text-xs font-bold text-slate-700">
                  {item.count}
                </span>
                <div className="flex h-32 w-full max-w-[44px] items-end rounded-lg bg-softBlue/90 p-1">
                  <div
                    className="w-full rounded-md bg-gradient-to-t from-royal to-ocean-light transition-all duration-300"
                    style={{ height: `${item.count === 0 ? 8 : heightPct}%` }}
                  />
                </div>
                <span className="font-mono text-xs font-medium text-slate-600">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Distribusi Status & Proporsi Kategori */}
      <Card
        title="Distribusi Status & Kategori"
        subtitle="Proporsi pengajuan berdasarkan status verifikasi dan jenis luaran"
        className="lg:col-span-5"
      >
        <div className="space-y-5">
          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Status Verifikasi
            </p>
            {statusDistribution.map((item) => {
              const pct =
                totalCount > 0 ? Math.round((item.count / totalCount) * 100) : 0;
              return (
                <div key={item.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">
                      {item.label}
                    </span>
                    <span className="font-mono text-slate-600">
                      {item.count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-softBlue">
                    <div
                      className={`h-full rounded-full ${item.barClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-2.5 border-t border-borderMuted pt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Proporsi Modul Luaran
            </p>
            {moduleDistribution.map((item) => {
              const pct =
                totalCount > 0 ? Math.round((item.count / totalCount) * 100) : 0;
              return (
                <div key={item.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">
                      {item.label}
                    </span>
                    <span className="font-mono text-slate-600">
                      {item.count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-softBlue">
                    <div
                      className={`h-full rounded-full ${item.barClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
}

export default function DashboardView() {
  const { user } = useAuth();
  const role = user?.role || ROLES.DOSEN;
  const base = `/${role}`;

  const summary = getDashboardSummary(role, user);
  const completion = getProfileCompletion(user);
  const recentQueue =
    role === ROLES.REVIEWER || role === ROLES.ADMIN
      ? getAllReviewQueues().slice(0, 5)
      : [];

  const shortcuts = [
    {
      title: "Penelitian",
      description:
        role === ROLES.MAHASISWA
          ? "Lihat daftar penelitian yang melibatkan Anda sebagai anggota tim."
          : role === ROLES.REVIEWER
            ? "Verifikasi dan tinjau usulan serta luaran penelitian dosen."
            : role === ROLES.ADMIN
              ? "Pantau seluruh catatan penelitian di lingkungan UIKA Bogor."
              : "Kelola usulan dan pelaksanaan penelitian beserta tim kolaborator.",
      to: `${base}/pelaksanaan-penelitian/penelitian`,
      icon: FlaskConical,
      badge: role === ROLES.MAHASISWA ? "Anggota Tim" : "Modul Inti",
    },
    {
      title: "Publikasi Karya",
      description:
        role === ROLES.REVIEWER
          ? "Evaluasi artikel jurnal, prosiding, dan buku karya sivitas akademika."
          : "Catat dan kelola publikasi jurnal nasional, internasional, maupun prosiding.",
      to: `${base}/pelaksanaan-penelitian/publikasi-karya`,
      icon: BookOpen,
      badge: "Jurnal & Buku",
    },
    {
      title: "Hak Kekayaan Intelektual (HKI)",
      description:
        role === ROLES.REVIEWER
          ? "Verifikasi dokumen hak cipta, paten, dan sertifikat HKI."
          : "Daftarkan luaran hak cipta, paten, dan produk kekayaan intelektual lainnya.",
      to: `${base}/pelaksanaan-penelitian/hki`,
      icon: Award,
      badge: "Hak Cipta & Paten",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner Gradasi Biru Cerah Akademik dengan Outline Gold + Foto Gedung Seamless di Kanan */}
      <section className="relative overflow-hidden rounded-2xl border border-[#D4A24C]/80 bg-[#163F8C] shadow-card ring-1 ring-[#D4A24C]/25">
        {/* Foto Gedung UIKA di sisi kanan dengan alpha fade mask mulus */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[55%] lg:w-[48%]">
          <img
            src="/images/gedung.jpg"
            alt="Gedung Universitas Ibn Khaldun Bogor"
            className="h-full w-full object-cover object-center [mask-image:linear-gradient(to_top,rgba(0,0,0,0.72)_0%,transparent_88%)] md:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.7)_35%,rgba(0,0,0,1)_85%)]"
          />
        </div>

        {/* Overlay Gradasi Biru Menyeluruh (teks kiri tetap kontras, gedung kanan tampak jelas) */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#163F8C] from-25% via-[#2563EB]/75 via-55% to-[#3B82F6]/10" />

        <div className="relative z-10 px-6 py-6 text-white sm:px-8 sm:py-7">
          <div className="max-w-2xl space-y-3 md:pr-24">
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-7 rounded-full bg-[#D4A24C]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5E6C4]">
                Portal {getRoleLabel(role)} • SIPEN UIKA
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Selamat Datang, {user?.nama}
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-blue-100/90">
                {user?.identifierLabel}:{" "}
                <span className="font-mono font-semibold text-white">
                  {user?.identifier}
                </span>{" "}
                • {user?.unit} — Sistem terpadu pencatatan usulan Penelitian,
                Publikasi Karya Ilmiah, dan Hak Kekayaan Intelektual (HKI) LPPM
                Universitas Ibn Khaldun Bogor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Kartu KPI Modern Academic SaaS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.kpis.map((item) => {
          const Icon = item.icon;
          const toneStyle = KPI_TONE_CLASSES[item.tone] || KPI_TONE_CLASSES.blue;
          return (
            <div
              key={item.label}
              className="uika-card relative flex items-center justify-between overflow-hidden p-5 pl-6 transition-colors hover:border-royal/40"
            >
              <span
                className={`absolute inset-y-0 left-0 w-1.5 ${toneStyle.leftBar}`}
              />
              <div className="min-w-0 pr-3">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-800">
                  {item.label}
                </p>
                <p className="mt-2 font-mono text-3xl font-bold text-slate-900">
                  {item.value}
                </p>
                <p className="mt-1 truncate text-[11px] font-medium text-slate-500">
                  {item.sub}
                </p>
              </div>
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${toneStyle.iconBox}`}
              >
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Grafik Statistik — KHUSUS ADMIN LPPM */}
      {role === ROLES.ADMIN && <AdminChartsSection summary={summary} />}

      {/* Status Kelengkapan Profil & Identitas Pengguna (Selain Admin) */}
      {role !== ROLES.ADMIN && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card
            title="Status Kelengkapan Profil"
            subtitle="Sinkronisasi data identitas akademik"
            className="lg:col-span-2"
            action={
              <Link to={`${base}/profil`}>
                <Button size="sm" variant="outline" icon={ArrowRight}>
                  Buka Profil
                </Button>
              </Link>
            }
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-slate-700">
                  Terisi{" "}
                  <span className="font-mono font-bold text-royal">
                    {completion.completedCount}/{completion.totalCount}
                  </span>{" "}
                  bagian profil wajib
                </p>
                <span className="rounded-full border border-borderSoft bg-softBlue px-3 py-0.5 font-mono text-xs font-semibold text-royal">
                  {completion.percentage}% Lengkap
                </span>
              </div>

              <div className="h-2.5 w-full overflow-hidden rounded-full bg-softBlue">
                <div
                  className="h-full rounded-full bg-royal transition-all duration-300"
                  style={{ width: `${completion.percentage}%` }}
                />
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                {completion.sections.map((sec) => (
                  <div
                    key={sec.key}
                    className="flex items-center justify-between rounded-xl border border-borderSoft bg-iceCanvas/60 px-3.5 py-2.5"
                  >
                    <span className="text-xs font-medium text-slate-800">
                      {sec.label}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${sec.complete
                        ? "bg-success-soft text-success-dark"
                        : "bg-warning-soft text-warning-dark"
                        }`}
                    >
                      {sec.complete ? "Lengkap" : "Perlu Dilengkapi"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card
            title="Identitas Pengguna Aktif"
            subtitle="Informasi otorisasi sesi saat ini"
          >
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-borderMuted pb-2.5">
                <dt className="text-xs font-medium text-slate-500">Peran Sistem</dt>
                <dd className="inline-flex items-center gap-1.5 font-semibold text-royal">
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
                  {getRoleLabel(role)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-b border-borderMuted pb-2.5">
                <dt className="text-xs font-medium text-slate-500">
                  {user?.identifierLabel || "Identitas"}
                </dt>
                <dd className="font-mono text-xs font-semibold text-slate-900">
                  {user?.identifier}
                </dd>
              </div>
              <div className="flex items-center justify-between border-b border-borderMuted pb-2.5">
                <dt className="text-xs font-medium text-slate-500">Unit / Prodi</dt>
                <dd className="text-right text-xs font-medium text-slate-800">
                  {user?.unit}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-xs font-medium text-slate-500">Email</dt>
                <dd className="max-w-[190px] truncate font-mono text-xs text-slate-700">
                  {user?.email}
                </dd>
              </div>
            </dl>
          </Card>
        </div>
      )}

      {/* Daftar Aktivitas / Antrean Terbaru untuk Reviewer & Admin */}
      {(role === ROLES.REVIEWER || role === ROLES.ADMIN) && (
        <Card
          title={
            role === ROLES.REVIEWER
              ? "Antrean & Aktivitas Verifikasi Terbaru"
              : "Aktivitas Pengajuan Terbaru Lintas Modul"
          }
          subtitle="5 pengajuan terakhir yang diperbarui pada sistem SIPEN UIKA"
          action={
            <Link to={`${base}/pelaksanaan-penelitian/penelitian`}>
              <Button size="sm" variant="outline" icon={ArrowRight}>
                {role === ROLES.ADMIN ? "Lihat Monitoring" : "Lihat Antrean"}
              </Button>
            </Link>
          }
        >
          {recentQueue.length === 0 ? (
            <div className="rounded-xl border border-dashed border-borderSoft bg-iceCanvas/60 px-4 py-8 text-center text-xs text-slate-500">
              Belum ada aktivitas pengajuan terbaru.
            </div>
          ) : (
            <div className="-mx-5 -mb-5 overflow-x-auto border-t border-borderMuted">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-tableHeader text-xs font-bold uppercase tracking-wider text-slate-800">
                  <tr className="border-b border-borderSoft">
                    <th className="w-36 whitespace-nowrap px-5 py-3 font-bold">Modul</th>
                    <th className="px-4 py-3 font-bold">Judul &amp; Pengaju</th>
                    <th className="w-32 whitespace-nowrap px-4 py-3 font-bold">Diperbarui</th>
                    <th className="w-28 whitespace-nowrap px-4 py-3 font-bold">Status</th>
                    <th className="w-20 whitespace-nowrap px-5 py-3 text-left font-bold">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderMuted bg-white">
                  {recentQueue.map((row) => {
                    const modulBadgeClass =
                      row.modul === "penelitian"
                        ? "border-royal/25 bg-softBlue text-royal"
                        : row.modul === "publikasi-karya"
                          ? "border-amber-200 bg-amber-50 text-amber-800"
                          : "border-emerald-200 bg-emerald-50 text-emerald-800";

                    return (
                      <tr
                        key={row.id}
                        className="transition-colors hover:bg-rowHover"
                      >
                        <td className="whitespace-nowrap px-5 py-3 align-middle">
                          <span
                            className={`inline-flex rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${modulBadgeClass}`}
                          >
                            {row.modul_label}
                          </span>
                        </td>
                        <td className="min-w-[260px] max-w-md px-4 py-3 align-middle">
                          <p className="line-clamp-1 font-semibold text-slate-900">
                            {row.judul_tampil}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-slate-500">
                            Pengaju: {row.pengirim_nama}
                          </p>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 align-middle font-mono text-xs text-slate-600">
                          {row.updated_at || "-"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 align-middle">
                          <StatusBadge status={row.status} />
                        </td>
                        <td className="whitespace-nowrap px-5 py-3 align-middle">
                          <Link
                            to={`${base}/pelaksanaan-penelitian/${row.modul}/detail/${row.id}`}
                            title="Detail"
                            aria-label="Detail"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-borderSoft bg-white text-slate-700 transition-colors hover:border-royal/40 hover:bg-softBlue hover:text-royal"
                          >
                            <Eye className="h-4 w-4" strokeWidth={1.75} />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}

      {/* Kartu Pintasan Pelaksanaan Penelitian */}
      <Card
        title="Pintasan Modul Pelaksanaan Penelitian"
        subtitle="Akses cepat ke Penelitian, Publikasi Karya, dan HKI"
        action={
          (role === ROLES.ADMIN || role === ROLES.REVIEWER) && (
            <div className="flex items-center gap-2">
              <Link to={`${base}/master-penelitian/kelompok-bidang`}>
                <Button size="sm" variant="outline" icon={FileText}>
                  Master Penelitian
                </Button>
              </Link>
              {role === ROLES.ADMIN && (
                <Link to="/admin/manajemen-sistem/manajemen-pengguna">
                  <Button size="sm" variant="outline" icon={Users}>
                    Manajemen Pengguna
                  </Button>
                </Link>
              )}
            </div>
          )
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {shortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="group flex flex-col justify-between rounded-2xl border border-borderSoft bg-iceCanvas/60 p-5 transition-all hover:border-royal/45 hover:bg-softBlue/70"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-borderSoft bg-white text-royal">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <span className="rounded-md border border-borderSoft bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900 group-hover:text-royal">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-royal">
                  <span>Buka Modul</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
