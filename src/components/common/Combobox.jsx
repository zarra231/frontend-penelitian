import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, Search, X } from "lucide-react";

export default function Combobox({
  id,
  "aria-label": ariaLabel,
  options = [],
  value,
  onChange,
  placeholder = "Pilih atau cari opsi...",
  searchPlaceholder = "Ketik untuk mencari...",
  emptyText = "Opsi tidak ditemukan",
  filterNone = true,
  disabled = false,
  allowClear = false,
  inlineSearch = true,
  searchable = true,
  compact = false,
  className = "",
}) {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const inputRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [menuStyle, setMenuStyle] = useState(null);

  const normalizedOptions = useMemo(() => {
    return options
      .map((opt) => {
        if (typeof opt === "string") {
          return { value: opt, label: opt };
        }
        return {
          value: opt.value ?? opt.id ?? opt.nama,
          label: opt.label ?? opt.nama ?? opt.nama_lengkap ?? String(opt.value),
          sublabel: opt.sublabel || "",
          disabled: Boolean(opt.disabled),
        };
      })
      .filter((opt) => {
        if (!filterNone) return true;
        const labelNorm = String(opt.label || "").trim().toLowerCase();
        const valNorm = String(opt.value || "").trim().toLowerCase();
        return labelNorm !== "(none)" && valNorm !== "(none)";
      });
  }, [options, filterNone]);

  const selectedOption = useMemo(
    () =>
      normalizedOptions.find(
        (opt) => String(opt.value) === String(value ?? "")
      ) || null,
    [normalizedOptions, value]
  );

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return normalizedOptions;
    return normalizedOptions.filter(
      (opt) =>
        String(opt.label).toLowerCase().includes(q) ||
        String(opt.sublabel || "").toLowerCase().includes(q)
    );
  }, [normalizedOptions, query]);

  const updateMenuPosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const openUpwards = spaceBelow < 220 && spaceAbove > spaceBelow;

    setMenuStyle({
      position: "fixed",
      left: rect.left,
      width: Math.max(rect.width, 160),
      ...(openUpwards
        ? { bottom: window.innerHeight - rect.top + 6 }
        : { top: rect.bottom + 6 }),
      zIndex: 70,
    });
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      const inContainer = containerRef.current?.contains(e.target);
      const inMenu = menuRef.current?.contains(e.target);
      if (!inContainer && !inMenu) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    if (open) {
      updateMenuPosition();
      window.addEventListener("scroll", updateMenuPosition, true);
      window.addEventListener("resize", updateMenuPosition);
      if (searchable) {
        window.setTimeout(() => inputRef.current?.focus(), 20);
      }
      return () => {
        window.removeEventListener("scroll", updateMenuPosition, true);
        window.removeEventListener("resize", updateMenuPosition);
      };
    }
    setQuery("");
    return undefined;
  }, [open, searchable, updateMenuPosition]);

  const handleSelect = (opt) => {
    if (opt.disabled) return;
    onChange?.(opt.value, opt);
    setOpen(false);
    setQuery("");
  };

  if (inlineSearch) {
    const portalMenu =
      open &&
      menuStyle &&
      createPortal(
        <div
          ref={menuRef}
          style={menuStyle}
          className="overflow-hidden rounded-xl border border-borderSoft bg-white shadow-lg"
        >
          <ul className="max-h-56 divide-y divide-borderMuted/60 overflow-y-auto py-1">
            {filteredOptions.length === 0 ? (
              <li className="px-3.5 py-3 text-center text-xs text-slate-500">
                {emptyText}
              </li>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = String(opt.value) === String(value ?? "");
                return (
                  <li key={String(opt.value)}>
                    <button
                      type="button"
                      disabled={opt.disabled}
                      onClick={() => handleSelect(opt)}
                      className={`flex w-full items-center justify-between gap-2 px-3.5 py-2 text-left transition-colors ${
                        compact ? "text-xs" : "text-sm"
                      } ${
                        opt.disabled
                          ? "cursor-not-allowed bg-slate-50 text-slate-400"
                          : isSelected
                          ? "bg-softBlue font-semibold text-royal"
                          : "text-slate-700 hover:bg-softBlue/70 hover:text-royal"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate">{opt.label}</p>
                        {opt.sublabel && (
                          <p className="truncate font-mono text-[11px] text-slate-500">
                            {opt.sublabel}
                          </p>
                        )}
                      </div>
                      {isSelected && (
                        <Check
                          className="h-4 w-4 shrink-0 text-royal"
                          strokeWidth={1.75}
                        />
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>,
        document.body
      );

    return (
      <div ref={containerRef} className={`relative ${className}`}>
        <div
          ref={triggerRef}
          className={`flex w-full items-center rounded-xl border border-inputBorder bg-white transition-colors focus-within:border-royal focus-within:ring-2 focus-within:ring-royal/15 ${
            disabled ? "cursor-not-allowed bg-slate-50 text-slate-500" : ""
          } ${open ? "border-royal ring-2 ring-royal/15" : ""}`}
        >
          {searchable ? (
            <input
              ref={inputRef}
              id={id}
              aria-label={ariaLabel}
              type="text"
              disabled={disabled}
              value={open ? query : selectedOption ? selectedOption.label : ""}
              placeholder={
                open && selectedOption ? selectedOption.label : placeholder
              }
              onFocus={() => !disabled && setOpen(true)}
              onClick={() => !disabled && setOpen(true)}
              onChange={(e) => {
                if (!open) setOpen(true);
                setQuery(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape" && open) {
                  e.preventDefault();
                  e.stopPropagation();
                  setOpen(false);
                } else if (e.key === "Enter" && open) {
                  e.preventDefault();
                  const firstEnabled = filteredOptions.find((o) => !o.disabled);
                  if (firstEnabled) handleSelect(firstEnabled);
                }
              }}
              className={`w-full min-w-0 bg-transparent focus:outline-none disabled:cursor-not-allowed ${
                compact ? "px-3 py-1.5 text-xs" : "px-3.5 py-2 text-sm"
              } ${
                open && selectedOption && !query
                  ? "text-slate-900 placeholder:font-medium placeholder:text-slate-900"
                  : selectedOption
                  ? "font-medium text-slate-900 placeholder:text-slate-400"
                  : "text-slate-900 placeholder:text-slate-400"
              }`}
            />
          ) : (
            <button
              id={id}
              aria-label={ariaLabel}
              type="button"
              disabled={disabled}
              onClick={() => !disabled && setOpen((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === "Escape" && open) {
                  e.preventDefault();
                  e.stopPropagation();
                  setOpen(false);
                }
              }}
              className={`w-full min-w-0 truncate bg-transparent text-left focus:outline-none disabled:cursor-not-allowed ${
                compact ? "px-3 py-1.5 text-xs" : "px-3.5 py-2 text-sm"
              } ${
                selectedOption
                  ? "font-medium text-slate-900"
                  : "text-slate-400"
              }`}
            >
              {selectedOption ? selectedOption.label : placeholder}
            </button>
          )}

          <div className="flex shrink-0 items-center gap-1.5 pr-2.5">
            {allowClear && selectedOption && !disabled && (
              <button
                type="button"
                tabIndex={-1}
                aria-label="Hapus pilihan"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange?.("", null);
                  setQuery("");
                }}
                className="rounded p-0.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            )}
            <span
              className={`${compact ? "h-4" : "h-5"} w-px bg-borderSoft`}
              aria-hidden="true"
            />
            <button
              type="button"
              disabled={disabled}
              aria-label="Toggle pilihan"
              onClick={() => !disabled && setOpen((prev) => !prev)}
              className="rounded p-0.5 text-slate-500 transition-colors hover:text-royal disabled:cursor-not-allowed"
            >
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  open ? "rotate-180 text-royal" : ""
                }`}
                strokeWidth={1.75}
              />
            </button>
          </div>
        </div>

        {portalMenu}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        ref={triggerRef}
        id={id}
        aria-label={ariaLabel}
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border border-inputBorder bg-white px-3.5 py-2 text-left text-sm transition-colors focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/15 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 ${
          open ? "border-royal ring-2 ring-royal/15" : ""
        }`}
      >
        <span
          className={`truncate ${
            selectedOption ? "font-medium text-slate-900" : "text-slate-400"
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span className="flex shrink-0 items-center gap-1">
          {allowClear && selectedOption && !disabled && (
            <span
              role="button"
              tabIndex={-1}
              aria-label="Hapus pilihan"
              onClick={(e) => {
                e.stopPropagation();
                onChange?.("", null);
              }}
              className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
            </span>
          )}
          <ChevronDown
            className={`h-4 w-4 text-slate-500 transition-transform ${
              open ? "rotate-180 text-royal" : ""
            }`}
            strokeWidth={1.75}
          />
        </span>
      </button>

      {open && (
        <div
          ref={menuRef}
          className="absolute left-0 right-0 z-30 mt-1.5 overflow-hidden rounded-xl border border-borderSoft bg-white shadow-lg"
        >
          <div className="border-b border-borderSoft bg-iceCanvas/80 p-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                strokeWidth={1.75}
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full rounded-lg border border-borderSoft bg-white py-1.5 pl-8 pr-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-royal focus:outline-none"
              />
            </div>
          </div>

          <ul className="max-h-[340px] divide-y divide-borderMuted/60 overflow-y-auto py-1">
            {filteredOptions.length === 0 ? (
              <li className="px-3.5 py-4 text-center text-xs text-slate-500">
                {emptyText}
              </li>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = String(opt.value) === String(value ?? "");
                return (
                  <li key={String(opt.value)}>
                    <button
                      type="button"
                      disabled={opt.disabled}
                      onClick={() => handleSelect(opt)}
                      className={`flex w-full items-center justify-between gap-2 px-3.5 py-2 text-left text-sm transition-colors ${
                        opt.disabled
                          ? "cursor-not-allowed bg-slate-50 text-slate-400"
                          : isSelected
                          ? "bg-softBlue font-semibold text-royal"
                          : "text-slate-700 hover:bg-rowHover"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate">{opt.label}</p>
                        {opt.sublabel && (
                          <p className="truncate font-mono text-[11px] text-slate-500">
                            {opt.sublabel}
                          </p>
                        )}
                      </div>
                      {isSelected && (
                        <Check
                          className="h-4 w-4 shrink-0 text-royal"
                          strokeWidth={1.75}
                        />
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
