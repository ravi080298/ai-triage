import type { DropdownConfig } from "../components/common/dropdown/dropdown.types";
import type { MessageItem } from "../schema/inbox.schema";

export type StatusFilterValue = "All" | MessageItem["status"];
export type PriorityFilterValue = "All" | MessageItem["priority"];

// Status Filter Config
export const STATUS_FILTER_CONFIG: DropdownConfig<StatusFilterValue> = {
  id: "status-filter",
  label: "Status",
  options: [
    { value: "All", label: "All Statuses" },
    { value: "New", label: "New" },
    { value: "In Progress", label: "In Progress" },
    { value: "Done", label: "Done" },
  ],
};

// Priority Filter Config
export const PRIORITY_FILTER_CONFIG: DropdownConfig<PriorityFilterValue> = {
  id: "priority-filter",
  label: "Priority",
  options: [
    { value: "All", label: "All Priorities" },
    { value: "P1", label: "P1 (Urgent)" },
    { value: "P2", label: "P2 (Medium)" },
    { value: "P3", label: "P3 (Low)" },
  ],
};
