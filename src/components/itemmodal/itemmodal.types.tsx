import type { MessageItem } from "../../schema/inbox.schema";

export interface ItemModalProps {
  item: MessageItem | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (id: string, status: MessageItem["status"]) => void;
  onUpdatePriority: (id: string, priority: MessageItem["priority"]) => void;
  onUpdateNotes: (id: string, notes: string) => void;
}
