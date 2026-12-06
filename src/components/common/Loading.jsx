import { Loader2 } from "lucide-react";

export default function Loading({ label = "Memuat data sistem..." }) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center gap-2.5 rounded-2xl border border-borderSoft bg-white p-8 text-center">
      <Loader2
        className="h-6 w-6 animate-spin text-royal"
        strokeWidth={1.75}
      />
      <p className="text-sm font-medium text-slate-600">{label}</p>
    </div>
  );
}
