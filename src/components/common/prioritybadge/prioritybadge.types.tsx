export type PriorityType = "P1" | "P2" | "P3" | string;

export interface PriorityBadgeProps {
  priority: PriorityType;
  className?: string;
}
