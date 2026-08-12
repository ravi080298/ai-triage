import type { MessageItem } from "../../schema/inbox.schema";

export interface DetailsTabProps {
  item: MessageItem;
  onUpdateStatus: (id: string, status: MessageItem["status"]) => void;
  onUpdatePriority: (id: string, priority: MessageItem["priority"]) => void;
  onUpdateNotes: (id: string, notes: string) => void;
}
