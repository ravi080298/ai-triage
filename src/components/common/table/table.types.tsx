import type { ColumnDef } from "../../../types/table.types";

export interface DataTableProps<T extends { id: string }> {
  columns: ColumnDef<T>[];
  data: T[];
  isLoading: boolean;
  skeletonRowCount: number;
  selectedIds?: string[];
  onToggleSelect?: (id: string) => void;
  onToggleSelectAll?: () => void;
  focusedIndex?: number;
  onRowClick?: (item: T) => void;
  emptyMessage?: string;
  caption?: string; // Essential for A11y
  tableName?: string;
  getItemAriaLabel?: (item: T) => string; // 👈 Add this optional prop
}
