import { ArrowLeft, ShieldAlert } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import { useAuth } from "../context/AuthContext";
import { getRoleDashboardPath, getRoleLabel } from "../config/roles";

export default function ForbiddenPage() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const targetPath = isAuthenticated
    ? getRoleDashboardPath(user?.role)
    : "/login";

  return (
    <div className="flex min-h-screen items-center justify-center bg-iceCanvas px-4 py-12">
      <div className="uika-card w-full max-w-md p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-danger-border bg-danger-soft text-danger">
          <ShieldAlert className="h-7 w-7" strokeWidth={1.75} />
        </div>

        <p className="mt-4 font-mono text-xs font-bold uppercase tracking-widest text-danger-dark">
          Kode Status 403
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          Akses Halaman Ditolak
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          {isAuthenticated
            ? `Akun Anda (${getRoleLabel(
                user?.role
              )}) tidak memiliki otorisasi untuk membuka halaman yang diminta.`
            : "Anda belum memiliki otorisasi untuk membuka halaman ini."}
        </p>

        <div className="mt-6 flex justify-center">
          <Button
            variant="primary"
            icon={ArrowLeft}
            onClick={() => navigate(targetPath, { replace: true })}
          >
            {isAuthenticated ? "Kembali ke Dashboard" : "Menuju Halaman Login"}
          </Button>
        </div>
      </div>
    </div>
  );
}
