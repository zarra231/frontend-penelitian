import { STATUS_META } from "../../config/constants";

export default function StatusBadge({ status }) {
  const code = Number(status);
  const meta = STATUS_META[code] || STATUS_META[0];

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
    >
      {meta.label}
    </span>
  );
}

const ACCESS_STYLE_MAP = {
  Ketua: "border-borderSoft bg-softBlue text-royal",
  "Corresponding Author": "border-warning-border bg-warning-soft text-warning-dark",
  Anggota: "border-slate-200 bg-slate-100 text-slate-700",
};

export function AccessBadge({ roleLabel = "Anggota" }) {
  const styleClass =
    ACCESS_STYLE_MAP[roleLabel] || ACCESS_STYLE_MAP.Anggota;

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${styleClass}`}
    >
      {roleLabel}
    </span>
  );
}
