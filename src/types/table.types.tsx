export interface ColumnDef<T> {
  key: string;
  header: string;
  align?: "left" | "center" | "right";
  className?: string;
  headerClassName?: string;
  // Custom render function for complex cells (e.g. badges, buttons, multiple lines)
  render?: (item: T) => React.ReactNode;
  // Direct object property key accessor for simple text cells
  accessorKey?: keyof T;
}

export type HeaderConfigMap<K extends string> = Record<
  K,
  {
    header: string;
    align?: "left" | "center" | "right";
    hidden?: boolean;
    className?: string;
  }
>;
