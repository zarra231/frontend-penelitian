import {
  AlertTriangle,
  CheckCircle2,
  LogOut,
  Pencil,
  RefreshCw,
  Trash2,
  XCircle,
} from "lucide-react";
import Modal from "./Modal";
import Button from "./Button";

const TONE_CONFIG = {
  primary: {
    icon: AlertTriangle,
    boxClass: "border-warning-border bg-warning-soft text-warning",
    buttonVariant: "softPrimary",
  },
  edit: {
    icon: Pencil,
    boxClass: "border-royal/25 bg-softBlue text-royal",
    buttonVariant: "softPrimary",
  },
  approve: {
    icon: CheckCircle2,
    boxClass: "border-success-border bg-success-soft text-success",
    buttonVariant: "softSuccess",
  },
  revise: {
    icon: RefreshCw,
    boxClass: "border-royal/25 bg-softBlue text-royal",
    buttonVariant: "softPrimary",
  },
  reject: {
    icon: XCircle,
    boxClass: "border-danger-border bg-danger-soft text-danger",
    buttonVariant: "softDanger",
  },
  danger: {
    icon: Trash2,
    boxClass: "border-danger-border bg-danger-soft text-danger",
    buttonVariant: "softDanger",
  },
  logout: {
    icon: LogOut,
    boxClass: "border-warning-border bg-warning-soft text-warning",
    buttonVariant: "softDanger",
  },
};

export default function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title = "Konfirmasi Tindakan",
  message = "Apakah Anda yakin ingin melanjutkan tindakan ini?",
  confirmLabel = "Konfirmasi",
  cancelLabel = "Batal",
  tone = "primary",
  loading = false,
  children,
}) {
  const cfg = TONE_CONFIG[tone] || TONE_CONFIG.primary;
  const Icon = cfg.icon;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <Button variant="softCancel" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button
            variant={cfg.buttonVariant}
            onClick={onConfirm}
            loading={loading}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${cfg.boxClass}`}
          >
            <Icon className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <p className="pt-1 text-sm leading-relaxed text-slate-700">
            {message}
          </p>
        </div>
        {children}
      </div>
    </Modal>
  );
}
