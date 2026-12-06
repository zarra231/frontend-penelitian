import { Loader2 } from "lucide-react";

const VARIANT_CLASSES = {
  primary:
    "bg-royal text-white hover:bg-royal-dark focus:ring-royal/30 border border-transparent",
  softPrimary:
    "bg-softBlue text-royal border border-royal/25 hover:bg-blue-100/80 focus:ring-royal/20",
  approve:
    "bg-success text-white hover:bg-success-dark focus:ring-success/30 border border-transparent",
  softSuccess:
    "bg-success-soft text-success-dark border border-success-border hover:bg-emerald-100 focus:ring-success/20",
  cancel:
    "bg-warning text-white hover:bg-warning-dark focus:ring-warning/30 border border-transparent",
  softWarning:
    "bg-warning-soft text-warning-dark border border-warning-border hover:bg-orange-100 focus:ring-warning/20",
  softCancel:
    "bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 focus:ring-slate-200",
  outline:
    "bg-white text-slate-700 border border-borderSoft hover:border-royal/40 hover:bg-softBlue focus:ring-royal/20",
  danger:
    "bg-danger text-white hover:bg-danger-dark focus:ring-danger/30 border border-transparent",
  softDanger:
    "bg-danger-soft text-danger-dark border border-danger-border hover:bg-red-100 focus:ring-danger/20",
  ghost:
    "bg-transparent text-slate-700 hover:bg-softBlue border border-transparent focus:ring-royal/20",
};

const SIZE_CLASSES = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-2.5 text-sm",
};

export default function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  icon: Icon,
  className = "",
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60 ${
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
      } ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`}
      {...rest}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
      ) : (
        Icon && <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
      )}
      {children}
    </button>
  );
}
