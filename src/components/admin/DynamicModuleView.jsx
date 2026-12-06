import { ArrowLeft, Layers } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import PageHeader from "../layout/PageHeader";
import Card from "../common/Card";
import Button from "../common/Button";
import { getModuleBySlug } from "../../services/adminService";
import { useAuth } from "../../context/AuthContext";
import { getRoleDashboardPath, getRoleLabel } from "../../config/roles";

export default function DynamicModuleView() {
  const { slug } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const mod = getModuleBySlug(slug);

  if (!mod) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Modul Tidak Ditemukan"
          subtitle="Konfigurasi modul belum terdaftar atau telah dihapus oleh Admin LPPM."
        />
        <Card>
          <Button
            variant="outline"
            icon={ArrowLeft}
            onClick={() => navigate(getRoleDashboardPath(user?.role))}
          >
            Kembali ke Dashboard
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={mod.nama}
        subtitle={
          mod.deskripsi ||
          `Halaman modul dinamis SIPEN UIKA untuk peran ${getRoleLabel(
            user?.role
          )}.`
        }
        actions={
          <Button
            variant="outline"
            icon={ArrowLeft}
            onClick={() => navigate(getRoleDashboardPath(user?.role))}
          >
            Kembali ke Dashboard
          </Button>
        }
      />

      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-borderSoft bg-softBlue text-royal">
              <Layers className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-md border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                    mod.aktif
                      ? "border-success-border bg-success-soft text-success-dark"
                      : "border-danger-border bg-danger-soft text-danger-dark"
                  }`}
                >
                  {mod.aktif ? "Modul Aktif" : "Modul Nonaktif"}
                </span>
                <span className="font-mono text-xs text-slate-500">
                  Slug: /{user?.role}/pelaksanaan-penelitian/{mod.slug}
                </span>
              </div>
              <h3 className="mt-2 text-base font-semibold text-slate-900">
                {mod.nama} ({getRoleLabel(user?.role)})
              </h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
                Modul dinamis ini dikonfigurasi melalui Panel Manajemen Modul
                Admin LPPM dan telah terdaftar aktif di navigasi sistem tanpa
                error 404.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
