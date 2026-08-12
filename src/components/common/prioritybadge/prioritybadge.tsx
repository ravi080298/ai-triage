import React from "react";
import type { PriorityBadgeProps, PriorityType } from "./prioritybadge.types";

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({
  priority,
  className = "",
}) => {
  const getPriorityStyle = (p: PriorityType) => {
    switch (p.toUpperCase()) {
      case "P1":
        // High contrast red for urgent items (text-rose-950)
        return {
          classes: "bg-rose-100 text-rose-950 border-rose-300",
          fullLabel: "Priority 1, Urgent",
        };
      case "P2":
        // High contrast orange/amber (text-amber-950)
        return {
          classes: "bg-orange-100 text-orange-950 border-orange-300",
          fullLabel: "Priority 2, Medium",
        };
      case "P3":
      default:
        // High contrast slate (text-slate-900)
        return {
          classes: "bg-slate-100 text-slate-900 border-slate-300",
          fullLabel: "Priority 3, Low",
        };
    }
  };

  const style = getPriorityStyle(priority);

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold border ${style.classes} ${className}`}
    >
      <span aria-hidden="true">{priority}</span>
      <span className="sr-only">{style.fullLabel}</span>
    </span>
  );
};
