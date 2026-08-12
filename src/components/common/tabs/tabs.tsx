import { useId } from "react";
import type { TabsProps } from "./tabs.types";

export function Tabs<T extends string = string>({
  config,
  activeTab,
  onChange,
  ariaLabel = "Navigation Tabs",
}: TabsProps<T>) {
  const baseId = useId();
  return (
    <div
      className={`flex border-b border-slate-200 bg-white px-6 shrink-0 ${
        config.className || ""
      }`}
      role="tablist"
      aria-label={ariaLabel}
    >
      {config.tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const tabId = `${baseId}-tab-${tab.id}`;
        const panelId = `${baseId}-panel-${tab.id}`;

        return (
          <button
            key={tab.id}
            id={tabId}
            type="button"
            disabled={tab.disabled}
            role="tab"
            aria-selected={isActive}
            aria-controls={panelId}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={`py-3 px-4 text-sm font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              isActive
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            } ${tab.disabled ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {tab.icon && <span>{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.badge && <span className="ml-1">{tab.badge}</span>}
          </button>
        );
      })}
    </div>
  );
}
