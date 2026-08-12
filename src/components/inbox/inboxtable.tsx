import React, { useState, useEffect, useMemo } from "react";
import type { MessageItem } from "../../schema/inbox.schema";
import { getInboxColumns } from "./inboxcolumn";
import { Table } from "../common/table/table";

interface InboxTableProps {
  onOpenModal: (item: MessageItem) => void;
  items: MessageItem[];
  isLoading?: boolean;
  selectedIds?: string[];
  onToggleSelect?: (id: string) => void;
  onToggleSelectAll?: () => void;
  onMarkDone: (id: string) => void;
}

const InboxTable: React.FC<InboxTableProps> = ({
  items,
  isLoading = false,
  selectedIds = [],
  onToggleSelect,
  onToggleSelectAll,
  onOpenModal,
  onMarkDone,
}) => {
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);

  // Keyboard hotkeys navigation (j/k/Enter/d)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        ["INPUT", "TEXTAREA", "SELECT"].includes(
          (e.target as HTMLElement).tagName,
        )
      ) {
        return;
      }

      if (e.key === "j") {
        setFocusedIndex((prev) => Math.min(prev + 1, items.length - 1));
      } else if (e.key === "k") {
        setFocusedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "Enter" && items[focusedIndex]) {
        onOpenModal(items[focusedIndex]);
      } else if (e.key === "d" && items[focusedIndex]) {
        onMarkDone(items[focusedIndex].id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [items, focusedIndex, onOpenModal, onMarkDone]);

  // Memoize column config
  const columns = useMemo(() => getInboxColumns(onOpenModal), [onOpenModal]);
  return (
    <div className="space-y-2">
      <Table<MessageItem>
        columns={columns}
        data={items}
        isLoading={isLoading}
        selectedIds={selectedIds}
        skeletonRowCount={5}
        onToggleSelect={onToggleSelect}
        onToggleSelectAll={onToggleSelectAll}
        focusedIndex={focusedIndex}
        emptyMessage="No triage messages found matching your criteria."
        tableName="Inbox Triage Messages"
        getItemAriaLabel={(item) => `Select message from ${item.sender.name}`}
      />

      {/* Keyboard Shortcuts Hint Bar */}
      <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded shadow-xs font-mono font-semibold text-[11px] text-slate-900">
              j
            </kbd>
            <span>Next row</span>
          </span>

          <span className="flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded shadow-xs font-mono font-semibold text-[11px] text-slate-900">
              k
            </kbd>
            <span>Prev row</span>
          </span>

          <span className="flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded shadow-xs font-mono font-semibold text-[11px] text-slate-900">
              Enter
            </kbd>
            <span>Open Triage</span>
          </span>

          <span className="flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded shadow-xs font-mono font-semibold text-[11px] text-slate-700">
              d
            </kbd>
            <span>Mark Done</span>
          </span>
        </div>

        {items.length > 0 && (
          <span className="text-slate-700 font-mono text-[11px]">
            Focused: {focusedIndex + 1} of {items.length}
          </span>
        )}
      </div>
    </div>
  );
};

export default InboxTable;
