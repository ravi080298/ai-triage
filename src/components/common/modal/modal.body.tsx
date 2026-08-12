import type { ModalBodyProps } from "./modal.types";

export const ModalBody: React.FC<ModalBodyProps> = ({
  children,
  className = "",
}) => {
  return (
    <div className={`flex-1 overflow-y-auto p-6 bg-slate-50/50 ${className}`}>
      {children}
    </div>
  );
};
