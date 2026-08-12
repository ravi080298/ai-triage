import React from "react";

export interface TabItem<T extends string = string> {
  id: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  disabled?: boolean;
  ariaLabel?: string; // 👈 Add this optional pro
}

export interface TabsConfig<T extends string = string> {
  tabs: TabItem<T>[];
  className?: string;
}

export interface TabsProps<T extends string = string> {
  config: TabsConfig<T>;
  activeTab: T;
  onChange: (tabId: T) => void;
  ariaLabel?: string; // 👈 Add this optional prop
}
