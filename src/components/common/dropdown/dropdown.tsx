import { useId } from "react";
import type { DropdownProps } from "./dropdown.types";

export function Dropdown<T extends string = string>({
  config,
  value,
  onChange,
  disabled = false,
}: DropdownProps<T>) {
  const generatedId = useId();
  const labelId = `${generatedId}-label`;
  return (
    <div
      className={`flex flex-col cursor-pointer gap-1 ${config.className || ""}`}
    >
      <div className="relative">
        <select
          id={config.id}
          value={value}
          disabled={disabled}
          aria-label={config.label || config.placeholder || "Filter options"}
          aria-labelledby={labelId}
          aria-invalid={config.error ? "true" : undefined}
          aria-required={config.required || undefined}
          onChange={(e) => onChange(e.target.value as T)}
          className="w-full cursor-pointer appearance-none px-3 py-2 pr-8 text-sm bg-white border border-slate-300 rounded-lg shadow-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-slate-100 disabled:cursor-not-allowed transition-colors"
        >
          {config.placeholder && (
            <option value="" disabled>
              {config.placeholder}
            </option>
          )}
          {config.options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              disabled={opt.disabled}
              className="cursor-pointer"
            >
              {opt.label}
            </option>
          ))}
        </select>

        {/* Custom Chevron Arrow */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400"
          aria-hidden="true"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
