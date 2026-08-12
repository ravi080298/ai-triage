import type { ModalFooterProps } from "./modal.types";

export const ModalFooter: React.FC<ModalFooterProps> = ({
  children,
  align = "right",
  className = "",
}) => {
  const alignmentClass = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
    between: "justify-between",
  }[align];

  return (
    <div
      className={`flex items-center gap-3 px-6 py-3.5 border-t border-slate-200 bg-white shrink-0 ${alignmentClass} ${className}`}
    >
      {children}
    </div>
  );
};
