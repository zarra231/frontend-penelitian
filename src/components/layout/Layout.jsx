import { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import Sidebar from "./Sidebar";
import Breadcrumbs from "./Breadcrumbs";
import ConfirmModal from "../common/ConfirmModal";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { APP_IDENTITY } from "../../config/constants";
import { getRoleDashboardPath, getRoleLabel } from "../../config/roles";
import { getProfile } from "../../services/profilService";

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "SU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default function Layout() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const profile = getProfile(user);
  const fotoUrl = profile?.pribadi?.foto_url || "";

  const handleConfirmLogout = () => {
    setLogoutModalOpen(false);
    logout();
    toast.info("Sesi Anda telah berakhir.", "Logout Berhasil");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-iceCanvas text-slate-900">
      <Sidebar
        user={user}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onExpandSidebar={() => setCollapsed(false)}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        onLogout={() => setLogoutModalOpen(true)}
      />

      <div
        className={`flex min-h-screen flex-col transition-all duration-200 ${collapsed ? "lg:pl-20" : "lg:pl-72"
          }`}
      >
        {/* Topbar Putih Bersih: Logo & Nama Web di kiri, Profil Akun di kanan */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-borderSoft bg-white px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka navigasi"
              className="rounded-xl border border-borderSoft p-2 text-slate-600 transition-colors hover:bg-softBlue hover:text-royal lg:hidden"
            >
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <Link
              to={getRoleDashboardPath(user?.role)}
              className="flex min-w-0 items-center gap-2.5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D4A24C]/80 bg-transparent p-1">
                <img
                  src={APP_IDENTITY.logoPath}
                  alt="Logo UIKA Bogor"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold tracking-tight text-navy sm:text-base">
                  {APP_IDENTITY.name}
                </p>
                <p className="hidden truncate text-[11px] font-medium text-slate-500 sm:block">
                  {APP_IDENTITY.institution}
                </p>
              </div>
            </Link>
          </div>

          {/* Info Akun Pengguna Aktif */}
          <Link
            to={`/${user?.role}/profil`}
            className="flex shrink-0 items-center gap-2.5 rounded-xl border border-borderSoft bg-softBlue/45 px-2.5 py-1.5 transition-colors hover:border-royal/40 hover:bg-softBlue"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-navy text-xs font-bold text-white">
              {fotoUrl ? (
                <img
                  src={fotoUrl}
                  alt={user?.nama}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span>{getInitials(user?.nama)}</span>
              )}
            </div>
            <div className="hidden text-left sm:block">
              <p className="max-w-[190px] truncate text-xs font-semibold text-slate-900">
                {user?.nama}
              </p>
              <p className="text-[11px] font-semibold text-royal">
                {getRoleLabel(user?.role)}
              </p>
            </div>
          </Link>
        </header>

        {/* Konten Utama */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
          <Breadcrumbs />
          <Outlet />
        </main>

        {/* Footer Institusi */}
        <footer className="border-t border-borderSoft bg-white px-6 py-3 text-xs text-slate-500">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
            <span>
              Sistem Pencatatan Penelitian - Universitas Ibn Khaldun Bogor
            </span>
          </div>
        </footer>
      </div>

      <ConfirmModal
        open={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
        onConfirm={handleConfirmLogout}
        tone="logout"
        title="Konfirmasi Logout"
        confirmLabel="Ya, Logout"
        cancelLabel="Batal"
        message="Apakah Anda yakin ingin keluar dari sesi akun ini?"
      />
    </div>
  );
}
