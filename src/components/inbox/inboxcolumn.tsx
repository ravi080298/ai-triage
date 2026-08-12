import type { MessageItem } from "../../schema/inbox.schema";
import type { ColumnDef, HeaderConfigMap } from "../../types/table.types";
import { PriorityBadge } from "../common/prioritybadge/prioritybadge";
import { StatusBadge } from "../common/statusbadge/statusbadge";

// 1. Column Keys Type
export type InboxColumnKey =
  | "sender"
  | "subject_details"
  | "status"
  | "priority"
  | "received"
  | "action";

// 2. Default Header Configuration Object
export const DEFAULT_HEADER_CONFIG: HeaderConfigMap<InboxColumnKey> = {
  sender: { header: "Sender", align: "left" },
  subject_details: { header: "Subject & Details", align: "left" },
  status: { header: "Status", align: "left" },
  priority: { header: "Priority", align: "left" },
  received: { header: "Received", align: "left" },
  action: { header: "Action", align: "right" },
};

// 3. Dynamic Column Factory Function
export const getInboxColumns = (
  onOpenModal: (item: MessageItem) => void,
  customHeaderConfig?: Partial<HeaderConfigMap<InboxColumnKey>>,
): ColumnDef<MessageItem>[] => {
  // Merge default config with any parent overrides
  const config = { ...DEFAULT_HEADER_CONFIG, ...customHeaderConfig };

  const baseColumns: Record<InboxColumnKey, ColumnDef<MessageItem>> = {
    sender: {
      key: "sender",
      header: config.sender.header,
      align: config.sender.align,
      className: "whitespace-nowrap",
      render: (item) => (
        <div>
          <div className="font-semibold text-slate-900 text-sm">
            {item.sender.name}
          </div>
          <div className="text-xs text-slate-500">{item.sender.email}</div>
        </div>
      ),
    },
    subject_details: {
      key: "subject_details",
      header: config.subject_details.header,
      align: config.subject_details.align,
      className: "max-w-md",
      render: (item) => (
        <div>
          <div className="text-sm font-medium text-slate-900 truncate">
            {item.subject}
          </div>
          <div className="text-xs text-slate-500 truncate">{item.body}</div>
        </div>
      ),
    },
    status: {
      key: "status",
      header: config.status.header,
      align: config.status.align,
      className: "whitespace-nowrap",
      render: (item) => <StatusBadge status={item.status} />,
    },
    priority: {
      key: "priority",
      header: config.priority.header,
      align: config.priority.align,
      className: "whitespace-nowrap",
      render: (item) => <PriorityBadge priority={item.priority} />,
    },
    received: {
      key: "received",
      header: config.received.header,
      align: config.received.align,
      className: "text-xs text-slate-500 whitespace-nowrap",
      render: (item) =>
        new Date(item.received_at).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
    },
    action: {
      key: "action",
      header: config.action.header,
      align: config.action.align,
      className: "whitespace-nowrap",
      render: (item) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenModal(item);
          }}
          className="text-xs cursor-pointer font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md transition-colors"
        >
          View Triage
        </button>
      ),
    },
  };

  // Filter out any hidden columns and return array
  return (Object.keys(baseColumns) as InboxColumnKey[])
    .filter((key) => !config[key]?.hidden)
    .map((key) => baseColumns[key]);
};
