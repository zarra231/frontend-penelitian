import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Inbox,
  Search,
} from "lucide-react";

export default function DataTable({
  columns = [],
  data = [],
  rowKey = "id",
  searchable = false,
  searchPlaceholder = "Cari data...",
  emptyTitle = "Belum ada data tersedia",
  emptyDescription = "Data akan tampil di sini setelah ditambahkan.",
  toolbarRight,
  filterSlot,
  pageSize = 10,
  paginated = true,
}) {
  const [query, setQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageInput, setPageInput] = useState("1");

  const filteredData = useMemo(() => {
    if (!searchable || !query.trim()) return data;
    const q = query.trim().toLowerCase();
    return data.filter((row) =>
      columns.some((col) => {
        if (col.searchable === false) return false;
        const val = col.sortValue
          ? col.sortValue(row)
          : col.accessor
          ? row[col.accessor]
          : null;
        return (
          val !== null &&
          val !== undefined &&
          String(val).toLowerCase().includes(q)
        );
      })
    );
  }, [columns, data, query, searchable]);

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;
    const targetCol = columns.find(
      (col) => (col.key || col.accessor) === sortConfig.key
    );
    if (!targetCol) return filteredData;

    return [...filteredData].sort((a, b) => {
      const valA = targetCol.sortValue
        ? targetCol.sortValue(a)
        : a[targetCol.accessor];
      const valB = targetCol.sortValue
        ? targetCol.sortValue(b)
        : b[targetCol.accessor];

      if (valA === valB) return 0;
      if (valA === null || valA === undefined) return 1;
      if (valB === null || valB === undefined) return -1;

      if (typeof valA === "number" && typeof valB === "number") {
        return sortConfig.direction === "asc" ? valA - valB : valB - valA;
      }

      const cmp = String(valA).localeCompare(String(valB), "id", {
        numeric: true,
        sensitivity: "base",
      });
      return sortConfig.direction === "asc" ? cmp : -cmp;
    });
  }, [filteredData, sortConfig, columns]);

  useEffect(() => {
    setCurrentPage(1);
  }, [query, data.length, pageSize]);

  const totalItems = sortedData.length;
  const totalPages = paginated ? Math.max(1, Math.ceil(totalItems / pageSize)) : 1;
  const safePage = Math.min(currentPage, totalPages);

  useEffect(() => {
    setPageInput(String(safePage));
  }, [safePage]);

  const goToPage = (next) => {
    const clamped = Math.max(1, Math.min(totalPages, next));
    setCurrentPage(clamped);
    setPageInput(String(clamped));
  };

  const handlePageInputChange = (e) => {
    const raw = e.target.value.replace(/\D/g, "");
    setPageInput(raw);
    const num = Number(raw);
    if (raw && num >= 1 && num <= totalPages) {
      setCurrentPage(num);
    }
  };

  const handlePageInputCommit = () => {
    const num = Number(pageInput);
    if (!pageInput || Number.isNaN(num) || num < 1) {
      goToPage(1);
      return;
    }
    goToPage(num);
  };

  const startIndex = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIndex = Math.min(safePage * pageSize, totalItems);

  const displayedData = useMemo(() => {
    if (!paginated) return sortedData;
    const start = (safePage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [paginated, sortedData, safePage, pageSize]);

  const handleToggleSort = (col) => {
    if (!col.sortable) return;
    const colKey = col.key || col.accessor;
    setSortConfig((prev) => {
      if (prev.key !== colKey) {
        return { key: colKey, direction: "asc" };
      }
      if (prev.direction === "asc") {
        return { key: colKey, direction: "desc" };
      }
      return { key: null, direction: "asc" };
    });
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-borderSoft bg-white shadow-card">
      {(searchable || filterSlot || toolbarRight) && (
        <div className="flex flex-col gap-3 border-b border-borderSoft px-4 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-2.5">
            {searchable && (
              <div className="relative w-full min-w-[210px] sm:max-w-xs">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  strokeWidth={1.75}
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="uika-input py-1.5 pl-9 text-sm"
                />
              </div>
            )}
            {filterSlot && (
              <div className="flex flex-wrap items-center gap-2">{filterSlot}</div>
            )}
          </div>
          {toolbarRight && (
            <div className="flex flex-wrap items-center gap-2">{toolbarRight}</div>
          )}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-tableHeader text-xs font-bold uppercase tracking-wider text-slate-800">
            <tr className="border-b border-borderSoft">
              {columns.map((col) => {
                const colKey = col.key || col.accessor || col.header;
                const isSorted = sortConfig.key === colKey;
                return (
                  <th
                    key={colKey}
                    className={`whitespace-nowrap px-4 py-3 font-bold ${col.headerClassName || ""}`}
                  >
                    {col.sortable ? (
                      <button
                        type="button"
                        onClick={() => handleToggleSort(col)}
                        className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-800 hover:text-royal"
                      >
                        <span>{col.header}</span>
                        {isSorted ? (
                          sortConfig.direction === "asc" ? (
                            <ArrowUp className="h-3.5 w-3.5 text-royal" strokeWidth={1.75} />
                          ) : (
                            <ArrowDown className="h-3.5 w-3.5 text-royal" strokeWidth={1.75} />
                          )
                        ) : (
                          <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} />
                        )}
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-borderMuted bg-white">
            {displayedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center">
                  <div className="mx-auto flex max-w-sm flex-col items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-borderSoft bg-iceCanvas text-slate-400">
                      <Inbox className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-slate-800">
                      {emptyTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                      {emptyDescription}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              displayedData.map((row, index) => (
                <tr
                  key={
                    typeof rowKey === "function"
                      ? rowKey(row)
                      : row[rowKey] || index
                  }
                  className="transition-colors hover:bg-rowHover"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key || col.accessor || col.header}
                      className={`px-4 py-3.5 align-middle text-slate-700 ${col.cellClassName || ""}`}
                    >
                      {col.render
                        ? col.render(row, (safePage - 1) * pageSize + index)
                        : row[col.accessor] ?? "-"}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {paginated && totalItems > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-borderSoft bg-iceCanvas/60 px-4 py-3 text-xs text-slate-600">
          <span>
            Menampilkan{" "}
            <span className="font-mono font-semibold text-slate-900">
              {startIndex}–{endIndex}
            </span>{" "}
            dari{" "}
            <span className="font-mono font-semibold text-slate-900">
              {totalItems}
            </span>{" "}
            data
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => goToPage(safePage - 1)}
              aria-label="Halaman sebelumnya"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-borderSoft bg-white text-slate-700 transition-colors hover:bg-softBlue disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <input
              type="text"
              inputMode="numeric"
              aria-label="Nomor halaman"
              value={pageInput}
              onChange={handlePageInputChange}
              onBlur={handlePageInputCommit}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handlePageInputCommit();
                }
              }}
              className="h-8 w-12 rounded-lg border border-inputBorder bg-white px-2 text-center font-mono text-xs font-semibold text-slate-800 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/15"
            />
            <span className="px-1 font-mono text-xs font-semibold text-slate-500">
              / {totalPages}
            </span>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => goToPage(safePage + 1)}
              aria-label="Halaman berikutnya"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-borderSoft bg-white text-slate-700 transition-colors hover:bg-softBlue disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
