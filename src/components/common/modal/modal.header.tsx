import type { ModalHeaderProps } from "./modal.types";

export const ModalHeader: React.FC<ModalHeaderProps> = ({
  title,
  subtitle,
  onClose,
  children,
}) => {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50 shrink-0">
      <div className="flex-1 min-w-0">
        <h2 className="text-lg font-bold text-slate-800 truncate">{title}</h2>
        {subtitle && (
          <p className="text-xs text-slate-500 truncate mt-0.5">{subtitle}</p>
        )}
      </div>

      {children && <div className="mx-4">{children}</div>}

      {onClose && (
        <button
          onClick={onClose}
          className="text-slate-400 cursor-pointer hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-200/60 transition-colors ml-2"
          aria-label="Close dialog"
        >
          ✕
        </button>
      )}
    </div>
  );
};
