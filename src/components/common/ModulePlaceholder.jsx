import { ArrowLeft, Layers } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../layout/PageHeader";
import Card from "./Card";
import Button from "./Button";
import { useAuth } from "../../context/AuthContext";
import { getRoleDashboardPath, getRoleLabel } from "../../config/roles";

export default function ModulePlaceholder({
  title,
  subtitle = "Modul ini dijadwalkan untuk tahap pengembangan berikutnya sesuai roadmap SIPEN UIKA.",
  phaseLabel = "Tahap Pengembangan Berikutnya",
  notes = [],
}) {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="space-y-5">
      <PageHeader title={title} subtitle={subtitle} />

      <Card>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-borderSoft bg-softBlue text-royal">
              <Layers className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <div>
              <span className="inline-block rounded-md border border-warning-border bg-warning-soft px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-warning-dark">
                {phaseLabel}
              </span>
              <h3 className="mt-2 text-base font-semibold text-slate-900">
                Rute {title} ({getRoleLabel(user?.role)}) Sudah Terdaftar
              </h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
                Struktur navigasi sidebar dropdown dan proteksi akses role untuk halaman ini telah siap.
              </p>
              {notes.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-600">
                  {notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <Button
            variant="outline"
            icon={ArrowLeft}
            onClick={() => navigate(getRoleDashboardPath(user?.role))}
          >
            Kembali ke Dashboard
          </Button>
        </div>
      </Card>
    </div>
  );
}
