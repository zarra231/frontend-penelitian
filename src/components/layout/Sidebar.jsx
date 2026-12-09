import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Award,
  BookmarkCheck,
  BookOpen,
  BookOpenCheck,
  Boxes,
  ChevronDown,
  Database,
  FileText,
  FlaskConical,
  Layers,
  LayoutDashboard,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Tags,
  UserCircle,
  Users,
  X,
} from "lucide-react";
import { APP_IDENTITY } from "../../config/constants";
import { getNavigationByRole } from "../../config/navigation";
import { MODULES_UPDATED_EVENT } from "../../services/adminService";

const ICON_MAP = {
  LayoutDashboard,
  BookOpenCheck,
  Database,
  SlidersHorizontal,
  UserCircle,
  Settings,
  FlaskConical,
  BookOpen,
  Award,
  Layers,
  Tags,
  FileText,
  BookmarkCheck,
  ShieldCheck,
  Users,
  Boxes,
};

export default function Sidebar({
  user,
  collapsed,
  mobileOpen,
  onCloseMobile,
  onExpandSidebar,
  onToggleCollapse,
  onLogout,
}) {
  const location = useLocation();
  const [moduleVersion, setModuleVersion] = useState(0);

  useEffect(() => {
    const syncModules = () => setModuleVersion((v) => v + 1);
    window.addEventListener(MODULES_UPDATED_EVENT, syncModules);
    window.addEventListener("storage", syncModules);
    return () => {
      window.removeEventListener(MODULES_UPDATED_EVENT, syncModules);
      window.removeEventListener("storage", syncModules);
    };
  }, []);

  const menuItems = getNavigationByRole(user?.role);

  const [openMenus, setOpenMenus] = useState({});

  useEffect(() => {
    const nextOpen = {};
    menuItems.forEach((item) => {
      if (item.children?.length) {
        const hasActiveChild = item.children.some((child) =>
          location.pathname.startsWith(child.path)
        );
        if (hasActiveChild) {
          nextOpen[item.id] = true;
        }
      }
    });
    setOpenMenus((prev) => ({ ...prev, ...nextOpen }));
  }, [location.pathname, user?.role, moduleVersion]);

  const toggleGroup = (item) => {
    if (collapsed) {
      onExpandSidebar?.();
      setOpenMenus((prev) => ({ ...prev, [item.id]: true }));
      return;
    }
    setOpenMenus((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
  };

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col bg-gradient-to-b from-[#1D4ED8] via-[#173E96] to-[#112F73] text-white shadow-sidebar transition-all duration-200 ${collapsed ? "lg:w-20" : "lg:w-72"
          } ${mobileOpen ? "w-72 translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
      >
        {/* Header Logo Kampus + Toggle Buka/Tutup Sidebar */}
        <div
          className={`flex h-16 shrink-0 items-center border-b border-white/10 ${
            collapsed ? "justify-center px-2" : "justify-between gap-2 px-4"
          }`}
        >
          {!collapsed && (
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4A24C]/85 bg-transparent p-1 ring-1 ring-[#D4A24C]/35">
                <img
                  src={APP_IDENTITY.logoPath}
                  alt="Logo UIKA Bogor"
                  className="h-full w-full object-contain drop-shadow"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-base font-extrabold tracking-tight text-white">
                  {APP_IDENTITY.name}
                </p>
                <p className="truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-200/80">
                  Sistem Pencatatan Penelitian
                </p>
              </div>
            </div>
          )}

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? "Buka sidebar" : "Tutup sidebar"}
              title={collapsed ? "Buka sidebar" : "Tutup sidebar"}
              className="hidden rounded-lg border border-white/15 bg-white/5 p-2 text-blue-100/90 transition-colors hover:bg-white/15 hover:text-white lg:inline-flex"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <PanelLeftClose className="h-4 w-4" strokeWidth={1.75} />
              )}
            </button>

            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Tutup menu"
              className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white lg:hidden"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Navigasi Utama */}
        <nav className="no-scrollbar flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {menuItems.map((item) => {
            const Icon = ICON_MAP[item.icon] || LayoutDashboard;

            if (item.children?.length) {
              const isChildActive = item.children.some((child) =>
                location.pathname.startsWith(child.path)
              );
              const isOpen = Boolean(openMenus[item.id]);

              return (
                <div key={item.id} className="space-y-1">
                  <button
                    type="button"
                    onClick={() => toggleGroup(item)}
                    title={collapsed ? item.label : undefined}
                    className={`group relative flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${isChildActive
                        ? "bg-white/15 font-semibold text-white"
                        : "text-blue-100/85 hover:bg-white/15 hover:text-white"
                      } ${collapsed ? "lg:justify-center lg:px-2" : ""}`}
                  >
                    {isChildActive && (
                      <span className="absolute inset-y-1.5 left-0 w-[3px] rounded-r bg-[#D4A24C]" />
                    )}
                    <div className="flex min-w-0 items-center gap-3">
                      <Icon
                        className={`h-[18px] w-[18px] shrink-0 ${isChildActive
                            ? "text-[#D4A24C]"
                            : "text-blue-200/75 group-hover:text-white"
                          }`}
                        strokeWidth={1.75}
                      />
                      {!collapsed && (
                        <span className="truncate">{item.label}</span>
                      )}
                    </div>
                    {!collapsed && (
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-blue-200/70 transition-transform duration-200 ${isOpen ? "rotate-180 text-white" : ""
                          }`}
                        strokeWidth={1.75}
                      />
                    )}
                  </button>

                  {!collapsed && isOpen && (
                    <div className="ml-4 space-y-0.5 border-l border-white/15 pl-3">
                      {item.children.map((child) => {
                        const ChildIcon = ICON_MAP[child.icon] || Layers;
                        return (
                          <NavLink
                            key={child.id}
                            to={child.path}
                            onClick={onCloseMobile}
                            className={({ isActive }) =>
                              `relative flex items-center rounded-xl px-3 py-2 text-[13px] transition-colors ${isActive
                                ? "bg-white/15 font-semibold text-white"
                                : "text-blue-100/80 hover:bg-white/15 hover:text-white"
                              }`
                            }
                          >
                            {({ isActive }) => (
                              <>
                                {isActive && (
                                  <span className="absolute inset-y-1.5 left-0 w-[3px] rounded-r bg-[#D4A24C]" />
                                )}
                                <ChildIcon
                                  className={`mr-2.5 h-4 w-4 shrink-0 ${
                                    isActive ? "text-[#D4A24C]" : "text-blue-200/75"
                                  }`}
                                  strokeWidth={1.75}
                                />
                                <span className="truncate">{child.label}</span>
                              </>
                            )}
                          </NavLink>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.id}
                to={item.path}
                onClick={onCloseMobile}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${isActive
                    ? "bg-white/15 font-semibold text-white"
                    : "text-blue-100/85 hover:bg-white/15 hover:text-white"
                  } ${collapsed ? "lg:justify-center lg:px-2" : ""}`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="absolute inset-y-1.5 left-0 w-[3px] rounded-r bg-[#D4A24C]" />
                    )}
                    <Icon
                      className={`h-[18px] w-[18px] shrink-0 ${isActive
                          ? "text-[#D4A24C]"
                          : "text-blue-200/75 group-hover:text-white"
                        }`}
                      strokeWidth={1.75}
                    />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Tombol Logout di bagian paling bawah */}
        <div className="shrink-0 border-t border-white/10 p-3">
          <button
            type="button"
            onClick={onLogout}
            title={collapsed ? "Logout" : undefined}
            className={`flex w-full items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm font-semibold text-white/90 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white ${collapsed ? "lg:justify-center lg:px-2" : ""
              }`}
          >
            <LogOut className="h-[18px] w-[18px] shrink-0 text-blue-200" strokeWidth={1.75} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
