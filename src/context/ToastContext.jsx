import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

const ToastContext = createContext(null);

const TONE_STYLES = {
  success: {
    wrapper: "border-success-border bg-white text-slate-900",
    bar: "bg-success",
    icon: CheckCircle2,
    iconColor: "text-success",
  },
  error: {
    wrapper: "border-danger-border bg-white text-slate-900",
    bar: "bg-danger",
    icon: AlertCircle,
    iconColor: "text-danger",
  },
  info: {
    wrapper: "border-borderSoft bg-white text-slate-900",
    bar: "bg-royal",
    icon: Info,
    iconColor: "text-royal",
  },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    ({ title, message, type = "info", duration = 3500 }) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, message, type }]);
      if (duration > 0) {
        window.setTimeout(() => {
          removeToast(id);
        }, duration);
      }
      return id;
    },
    [removeToast]
  );

  const toast = useMemo(
    () => ({
      success: (message, title = "Berhasil") =>
        showToast({ title, message, type: "success" }),
      error: (message, title = "Terjadi Kesalahan") =>
        showToast({ title, message, type: "error" }),
      info: (message, title = "Informasi") =>
        showToast({ title, message, type: "info" }),
    }),
    [showToast]
  );

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-5 right-5 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
      >
        {toasts.map((item) => {
          const tone = TONE_STYLES[item.type] || TONE_STYLES.info;
          const Icon = tone.icon;
          return (
            <div
              key={item.id}
              className={`pointer-events-auto relative overflow-hidden rounded-2xl border shadow-lg transition-all ${tone.wrapper}`}
            >
              <div className={`absolute inset-y-0 left-0 w-1 ${tone.bar}`} />
              <div className="flex items-start gap-3 py-3 pl-4 pr-3">
                <Icon
                  className={`mt-0.5 h-5 w-5 shrink-0 ${tone.iconColor}`}
                  strokeWidth={1.75}
                />
                <div className="min-w-0 flex-1">
                  {item.title && (
                    <p className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </p>
                  )}
                  {item.message && (
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      {item.message}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeToast(item.id)}
                  aria-label="Tutup notifikasi"
                  className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast harus digunakan di dalam ToastProvider.");
  }
  return ctx;
}
