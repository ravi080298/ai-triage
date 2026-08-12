import type { TabsConfig } from "../components/common/tabs/tabs.types";

export type ItemModalTabId = "details" | "ai";

export const ITEM_MODAL_TABS_CONFIG: TabsConfig<ItemModalTabId> = {
  tabs: [
    {
      id: "details",
      label: "Message Details",
      icon: "📋",
    },
    {
      id: "ai",
      label: "AI Assist Panel",
      icon: "✨",
    },
  ],
};
