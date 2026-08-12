import { useId } from "react";
import type { DataTableProps } from "./table.types";

export function Table<T extends { id: string }>({
  columns,
  data,
  selectedIds = [],
  onToggleSelect,
  onToggleSelectAll,
  focusedIndex,
  onRowClick,
  emptyMessage = "No records found.",
  isLoading = false,
  skeletonRowCount = 5,
  caption = "Triage Messages Table",
  tableName,
  getItemAriaLabel,
}: DataTableProps<T>) {
  const tableId = useId();
  const captionId = `${tableId}-caption`;
  const showCheckbox = Boolean(onToggleSelect && onToggleSelectAll);
  const allSelected =
    data.length > 0 && data.every((item) => selectedIds.includes(item.id));

  const alignClass = (align?: "left" | "center" | "right") => {
    switch (align) {
      case "center":
        return "text-center";
      case "right":
        return "text-right";
      default:
        return "text-left";
    }
  };

  return (
    <div
      className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
      tabIndex={0}
      role="region"
      aria-label={tableName || caption}
    >
      <div className="overflow-x-auto">
        <table
          className="w-full text-left border-collapse"
          aria-busy={isLoading}
          aria-describedby={captionId}
        >
          {/* Screen reader caption (visually hidden or visible) */}
          <caption id={captionId} className="sr-only">
            {caption}
          </caption>
          {/* Config-Driven Table Header */}
          <thead>
            <tr
              className="bg-slate-50 border-b border-slate-200 text-xs uppercase font-semibold text-slate-500"
              role="row"
            >
              {showCheckbox && (
                <th className="p-4 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={onToggleSelectAll}
                    aria-label="Select all inbox items"
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300 cursor-pointer"
                  />
                </th>
              )}
              {columns.map((col) => {
                const alignClass =
                  col.align === "right"
                    ? "text-right"
                    : col.align === "center"
                      ? "text-center"
                      : "text-left";

                return (
                  <th
                    key={col.key}
                    className={`p-4 ${alignClass} ${col.headerClassName || ""}`}
                  >
                    {col.header}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {/* 1. Loading Shimmer Skeleton State */}
            {isLoading ? (
              Array.from({ length: skeletonRowCount }).map((_, rowIndex) => (
                <tr
                  key={`skeleton-${rowIndex}`}
                  className="animate-pulse"
                  role="row"
                >
                  {columns.map((col) => (
                    <td
                      key={`skeleton-col-${col.key}`}
                      className={`px-4 py-4 ${alignClass(col.align)}`}
                    >
                      <div className="h-4 bg-slate-200 rounded-md w-3/4 inline-block"></div>
                    </td>
                  ))}
                </tr>
              ))
            ) : data.length === 0 ? (
              /* 2. Empty Data State (Response successful, but 0 items) */
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-12 text-center text-slate-400 font-medium"
                  role="status"
                  aria-live="polite"
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    <span className="text-2xl" aria-hidden="true">
                      📥
                    </span>
                    <span>{emptyMessage}</span>
                  </div>
                </td>
              </tr>
            ) : (
              /* 3. Data Loaded State */
              data.map((item, index) => {
                const isSelected = selectedIds.includes(item.id);
                const isFocused = index === focusedIndex;
                return (
                  <tr
                    tabIndex={onRowClick ? 0 : -1}
                    role="row"
                    aria-selected={isSelected}
                    aria-current={isFocused ? "true" : undefined}
                    key={item.id}
                    onClick={() => onRowClick && onRowClick(item)}
                    className={`cursor-pointer transition-colors border-b border-slate-200 hover:bg-slate-50 ${
                      isFocused
                        ? "bg-blue-50/80 ring-2 ring-inset ring-blue-500"
                        : ""
                    } ${isSelected ? "bg-slate-100/70" : ""}`}
                  >
                    {showCheckbox && (
                      <td
                        className="p-4 w-12 text-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => onToggleSelect?.(item.id)}
                          aria-label={
                            getItemAriaLabel
                              ? getItemAriaLabel(item)
                              : `Select row ${index + 1}`
                          }
                          className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300 cursor-pointer"
                        />
                      </td>
                    )}
                    {columns.map((col) => {
                      const alignClass =
                        col.align === "right"
                          ? "text-right"
                          : col.align === "center"
                            ? "text-center"
                            : "text-left";

                      return (
                        <td
                          key={col.key}
                          className={`p-4 ${alignClass} ${col.className || ""}`}
                        >
                          {col.render
                            ? col.render(item)
                            : col.accessorKey
                              ? String(item[col.accessorKey] ?? "")
                              : null}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
