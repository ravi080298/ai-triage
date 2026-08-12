import React, { useMemo, useState } from "react";
import type { DetailsTabProps } from "./detailstab.types";
import {
  PRIORITY_FILTER_CONFIG,
  STATUS_FILTER_CONFIG,
  type PriorityFilterValue,
  type StatusFilterValue,
} from "../../config/inboxfilter.config";
import { Dropdown } from "../common/dropdown/dropdown";
import type { MessageItem } from "../../schema/inbox.schema";

export const DetailsTab: React.FC<DetailsTabProps> = ({
  item,
  onUpdateStatus,
  onUpdatePriority,
  onUpdateNotes,
}) => {
  const [status, setStatus] = useState(item.status);
  const [priority, setPriority] = useState(item.priority);
  const [notes, setNotes] = useState(item.notes || "");

  // Reuse STATUS_FILTER_CONFIG without the "All" option for item editing
  const statusDetailConfig = useMemo(
    () => ({
      ...STATUS_FILTER_CONFIG,
      id: "detail-status-select",
      label: undefined, // Hide floating label for tight inline layout
      options: STATUS_FILTER_CONFIG.options.filter(
        (opt) => opt.value !== "All",
      ),
    }),
    [],
  );

  // Reuse PRIORITY_FILTER_CONFIG without the "All" option for item editing
  const priorityDetailConfig = useMemo(
    () => ({
      ...PRIORITY_FILTER_CONFIG,
      id: "detail-priority-select",
      label: undefined, // Hide floating label for tight inline layout
      options: PRIORITY_FILTER_CONFIG.options.filter(
        (opt) => opt.value !== "All",
      ),
    }),
    [],
  );

  const handleUpdateStaus = (id: string, value: MessageItem["status"]) => {
    setStatus(value);
    onUpdateStatus(id, value);
  };
  const handleUpdatePriority = (id: string, val: MessageItem["priority"]) => {
    onUpdatePriority(id, val);
    setPriority(val);
  };
  const handleUpdateNotes = (id: string, val: string) => {
    setNotes(val);
    onUpdateNotes(id, val);
  };
  return (
    <div className="space-y-6">
      {/* Quick Controls Header: Status & Priority Dropdowns */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="flex flex-wrap items-center gap-6">
          {/* Status Selection using existing STATUS_FILTER_CONFIG */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase">
              Status:
            </span>
            <div className="w-36">
              <Dropdown<StatusFilterValue>
                config={statusDetailConfig}
                value={status}
                onChange={(val) => {
                  if (val !== "All") handleUpdateStaus(item.id, val);
                }}
              />
            </div>
          </div>

          {/* Priority Selection using existing PRIORITY_FILTER_CONFIG */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase">
              Priority:
            </span>
            <div className="w-36">
              <Dropdown<PriorityFilterValue>
                config={priorityDetailConfig}
                value={priority}
                onChange={(val) => {
                  if (val !== "All") handleUpdatePriority(item.id, val);
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full Message Content */}
      <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
          Full Message Content
        </div>
        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap font-sans">
          {item.body}
        </p>

        {/* Tags */}
        {item.tags.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Tags:</span>
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 text-xs font-medium bg-slate-100 text-slate-600 rounded-md border border-slate-200"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Editable Operator Notes */}
      <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="operator-notes"
            className="text-xs font-bold uppercase tracking-wider text-slate-400"
          >
            Operator Notes (Human Context)
          </label>
        </div>
        <textarea
          id="operator-notes"
          value={notes}
          onChange={(e) => handleUpdateNotes(item.id, e.target.value)}
          placeholder="Add internal notes, phone call logs, or verification details here..."
          className="w-full h-28 p-3 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-slate-800 placeholder-slate-400"
        />
      </div>
    </div>
  );
};
