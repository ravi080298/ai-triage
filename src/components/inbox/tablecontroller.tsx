import React from "react";
import {
  STATUS_FILTER_CONFIG,
  PRIORITY_FILTER_CONFIG,
  type StatusFilterValue,
  type PriorityFilterValue,
} from "../../config/inboxfilter.config";
import { Dropdown } from "../common/dropdown/dropdown";
import { SearchInput } from "../common/searchinput/searchinput";

interface TableControlsProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: StatusFilterValue;
  onStatusChange: (status: StatusFilterValue) => void;
  priorityFilter: PriorityFilterValue;
  onPriorityChange: (priority: PriorityFilterValue) => void;
  selectedCount: number;
  onBulkMarkDone: () => void;
}

const TableControls: React.FC<TableControlsProps> = ({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  selectedCount,
  onBulkMarkDone,
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-4">
      {/* Left side: Search & Filters */}
      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
        <SearchInput
          value={searchQuery}
          onChange={onSearchChange}
          debounceMs={300}
          placeholder="Search by sender, subject, or content..."
          className="w-full sm:w-72"
        />

        {/* Configurable Status Dropdown */}
        <Dropdown<StatusFilterValue>
          config={STATUS_FILTER_CONFIG}
          value={statusFilter}
          onChange={onStatusChange}
        />

        {/* Configurable Priority Dropdown */}
        <Dropdown<PriorityFilterValue>
          config={PRIORITY_FILTER_CONFIG}
          value={priorityFilter}
          onChange={onPriorityChange}
        />
      </div>

      {/* Right side: Bulk Actions */}
      {selectedCount > 0 && (
        <div className="flex items-center gap-3 w-full md:w-auto justify-end bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200">
          <span className="text-xs font-medium text-blue-800">
            {selectedCount} item{selectedCount > 1 ? "s" : ""} selected
          </span>
          <button
            onClick={onBulkMarkDone}
            className="px-3 py-1 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-sm transition-colors"
          >
            Mark Done
          </button>
        </div>
      )}
    </div>
  );
};

export default TableControls;
