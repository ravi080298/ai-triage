import React from "react";

export type StatusType = "New" | "In Progress" | "Done" | string;

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  className = "",
}) => {
  const getStatusStyle = (s: StatusType) => {
    switch (s) {
      case "New":
        // Updated text to text-blue-950 for high contrast (> 7:1 ratio)
        return {
          classes: "bg-blue-100 text-blue-950 border-blue-300",
          dot: "bg-blue-700",
          accessibleText: "Status: New",
        };
      case "In Progress":
        // Updated text to text-amber-950 for high contrast
        return {
          classes: "bg-amber-100 text-amber-950 border-amber-300",
          dot: "bg-amber-700",
          accessibleText: "Status: In Progress",
        };
      case "Done":
        // Updated text to text-emerald-950 for high contrast
        return {
          classes: "bg-emerald-100 text-emerald-950 border-emerald-300",
          dot: "bg-emerald-700",
          accessibleText: "Status: Done",
        };
      default:
        return {
          classes: "bg-slate-100 text-slate-900 border-slate-300",
          dot: "bg-slate-600",
          accessibleText: `Status: ${status}`,
        };
    }
  };

  const style = getStatusStyle(status);

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border ${style.classes} ${className}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${style.dot}`}
        aria-hidden="true"
      />
      <span>{status}</span>
      <span className="sr-only"> ({style.accessibleText})</span>
    </span>
  );
};
