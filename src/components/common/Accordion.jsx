import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Accordion({
  title,
  subtitle,
  badge,
  action,
  show = true,
  children,
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(show);

  return (
    <section className={`uika-card overflow-hidden ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-borderSoft bg-softBlue/65 px-5 py-3.5">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-royal transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            strokeWidth={1.75}
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
              {badge !== undefined && badge !== null && (
                <span className="rounded-md border border-borderSoft bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-royal">
                  {badge}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
            )}
          </div>
        </button>

        {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
      </div>

      {isOpen && <div className="p-5">{children}</div>}
    </section>
  );
}
