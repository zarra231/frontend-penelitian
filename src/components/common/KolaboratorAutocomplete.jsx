import { useEffect, useMemo, useRef, useState } from "react";
import { Plus, Search } from "lucide-react";
import { searchKolaboratorExternal } from "../../services/masterService";
import ModalKolaboratorExternal from "./ModalKolaboratorExternal";

export default function KolaboratorAutocomplete({
  value,
  selectedItem,
  onSelect,
  disabled = false,
  excludeIds = [],
  placeholder = "Cari kolaborator eksternal (nama / instansi / negara)...",
}) {
  const containerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [refreshTick, setRefreshTick] = useState(0);

  const results = useMemo(() => {
    const found = searchKolaboratorExternal(query);
    return found.filter(
      (item) =>
        !excludeIds.includes(item.id) || String(item.id) === String(value || "")
    );
  }, [query, excludeIds, value, refreshTick]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const displayLabel = selectedItem
    ? `${selectedItem.nama} — ${selectedItem.instansi} (${
        selectedItem.negara || "Indonesia"
      })`
    : "";

  const handleChoose = (item) => {
    onSelect?.(item);
    setQuery("");
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          strokeWidth={1.75}
        />
        <input
          type="text"
          disabled={disabled}
          value={open ? query : displayLabel || query}
          onFocus={() => !disabled && setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!open) setOpen(true);
          }}
          placeholder={placeholder}
          className="uika-input pl-9 text-sm"
        />
      </div>

      {open && !disabled && (
        <div className="absolute left-0 right-0 z-30 mt-1.5 overflow-hidden rounded-xl border border-borderSoft bg-white shadow-lg">
          {results.length === 0 ? (
            <div className="space-y-3 px-4 py-4 text-center">
              <p className="text-xs font-medium text-slate-600">
                Data tidak ditemukan
              </p>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-royal px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-royal-dark"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                + Tambah Data External Baru
              </button>
            </div>
          ) : (
            <ul className="max-h-72 divide-y divide-borderMuted overflow-y-auto py-1">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleChoose(item)}
                    className="flex w-full flex-col px-3.5 py-2.5 text-left transition-colors hover:bg-rowHover"
                  >
                    <span className="text-sm font-medium text-slate-900">
                      {item.nama} — {item.instansi} ({item.negara || "Indonesia"})
                    </span>
                    <span className="mt-0.5 font-mono text-[11px] text-slate-500">
                      NIK: {item.nik}
                    </span>
                  </button>
                </li>
              ))}
              <li className="bg-iceCanvas/70 p-2 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-royal hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Tambah Data External Baru
                </button>
              </li>
            </ul>
          )}
        </div>
      )}

      <ModalKolaboratorExternal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialName={query}
        onSuccess={(created) => {
          setRefreshTick((t) => t + 1);
          handleChoose(created);
        }}
      />
    </div>
  );
}
