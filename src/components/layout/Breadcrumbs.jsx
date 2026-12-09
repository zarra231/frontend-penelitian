import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { BREADCRUMB_LABELS } from "../../config/navigation";
import { listModules } from "../../services/adminService";

function formatFallbackLabel(segment) {
  if (!segment) return "";
  return String(segment)
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getLabel(segment, dynamicModules = []) {
  if (BREADCRUMB_LABELS[segment]) {
    return BREADCRUMB_LABELS[segment];
  }
  const found = dynamicModules.find((mod) => mod.slug === segment);
  if (found?.nama) {
    return found.nama;
  }
  return formatFallbackLabel(segment);
}

function buildBreadcrumbItems(pathname) {
  const segments = String(pathname || "")
    .split("/")
    .filter(Boolean);

  if (segments.length === 0) {
    return [];
  }

  const [role, ...rest] = segments;
  const roleBase = `/${role}`;
  const dashboardPath = `${roleBase}/dashboard`;

  if (rest.length === 0 || rest[0] === "dashboard") {
    return [];
  }

  const dynamicModules = listModules();

  const items = [
    {
      label: "Beranda",
      to: dashboardPath,
      isHome: true,
    },
  ];

  const section = rest[0];

  if (section === "pelaksanaan-penelitian") {
    const modul = rest[1];
    if (modul) {
      const modulPath = `${roleBase}/pelaksanaan-penelitian/${modul}`;
      const action = rest[2];
      const recordId = rest[3];
      const subAction = rest[4];

      items.push({
        label: getLabel(modul, dynamicModules),
        to: action ? modulPath : undefined,
      });

      if (action === "create") {
        items.push({ label: "Tambah" });
      } else if (action === "detail") {
        items.push({ label: "Detail" });
      } else if (action === "edit") {
        if (recordId) {
          items.push({
            label: "Detail",
            to: `${modulPath}/detail/${recordId}`,
          });
        }
        items.push({ label: "Edit" });
      } else if (action === "dokumen" && subAction === "edit") {
        if (recordId) {
          items.push({
            label: "Detail",
            to: `${modulPath}/detail/${recordId}`,
          });
        }
        items.push({ label: "Edit Dokumen" });
      } else if (action) {
        items.push({ label: getLabel(action, dynamicModules) });
      }
    }
    return items;
  }

  if (section === "master-penelitian") {
    items.push({ label: getLabel(section, dynamicModules) });
    if (rest[1]) {
      items.push({ label: getLabel(rest[1], dynamicModules) });
    }
    return items;
  }

  if (section === "manajemen-sistem") {
    const target = rest[1] || section;
    items.push({ label: getLabel(target, dynamicModules) });
    return items;
  }

  if (section === "profil") {
    const sub = rest[1];
    const action = rest[2];
    const recordId = rest[3];

    if (!sub) {
      items.push({ label: "Profil" });
      return items;
    }

    items.push({ label: "Profil", to: `${roleBase}/profil` });

    if (sub === "edit") {
      items.push({ label: "Edit Profil" });
      return items;
    }

    const hashTabs = [
      "kependudukan",
      "alamat-dan-kontak",
      "keluarga",
      "wali",
      "lainya",
      "kepangkatan",
      "jabatan-fungsional",
    ];

    if (hashTabs.includes(sub)) {
      const tabPath = `${roleBase}/profil#${sub}`;
      items.push({
        label: getLabel(sub, dynamicModules),
        to: action ? tabPath : undefined,
      });

      if (action === "create") {
        items.push({ label: "Tambah" });
      } else if (action === "detail") {
        items.push({ label: "Detail" });
      } else if (action === "edit") {
        if (
          recordId &&
          (sub === "kepangkatan" || sub === "jabatan-fungsional")
        ) {
          items.push({
            label: "Detail",
            to: `${roleBase}/profil/${sub}/detail/${recordId}`,
          });
        }
        items.push({ label: "Edit" });
      } else if (action) {
        items.push({ label: getLabel(action, dynamicModules) });
      }
      return items;
    }

    items.push({ label: getLabel(sub, dynamicModules) });
    return items;
  }

  if (section === "setting") {
    items.push({ label: "Setting" });
    return items;
  }

  rest.forEach((seg, idx) => {
    items.push({
      label: getLabel(seg, dynamicModules),
      to: idx < rest.length - 1 ? `${roleBase}/${rest.slice(0, idx + 1).join("/")}` : undefined,
    });
  });

  return items;
}

export default function Breadcrumbs() {
  const { pathname } = useLocation();
  const items = buildBreadcrumbItems(pathname);

  if (items.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-3 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;

          return (
            <li
              key={`${item.label}-${idx}`}
              className="flex items-center gap-1.5"
            >
              {idx > 0 && (
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 text-slate-400"
                  strokeWidth={2}
                />
              )}

              {!isLast && item.to ? (
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-1 text-slate-500 transition-colors hover:text-royal"
                >
                  {item.isHome && (
                    <Home className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  )}
                  <span>{item.label}</span>
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={`inline-flex items-center gap-1 ${
                    isLast ? "font-semibold text-navy" : "text-slate-500"
                  }`}
                >
                  {item.isHome && (
                    <Home className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  )}
                  <span>{item.label}</span>
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
