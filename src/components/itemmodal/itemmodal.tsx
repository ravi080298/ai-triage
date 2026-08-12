import React, { useState, useEffect } from "react";
import type { ItemModalProps } from "./itemmodal.types";
import { Modal } from "../common/modal/modal";
import { ModalHeader } from "../common/modal/modal.header";
import { ModalBody } from "../common/modal/modal.body";
import { DetailsTab } from "../detailtab/detailstab";
import { AiPanelTab } from "../aipanel/aipanel";
import { ModalFooter } from "../common/modal/modal.footer";
import {
  ITEM_MODAL_TABS_CONFIG,
  type ItemModalTabId,
} from "../../config/itemmodaltab.config";
import { Tabs } from "../common/tabs/tabs";

const ItemModal: React.FC<ItemModalProps> = ({
  item,
  isOpen,
  onClose,
  onUpdateStatus,
  onUpdatePriority,
  onUpdateNotes,
}) => {
  // Always default to 1st tab (Details) when opening a modal
  const [activeTab, setActiveTab] = useState<"details" | "ai">("details");

  // Reset to Details tab whenever active item switches
  useEffect(() => {
    if (isOpen) {
      setActiveTab("details");
    }
  }, [item?.id, isOpen]);

  if (!item) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="3xl">
      {/* Modal Header */}
      <ModalHeader
        title={item.subject}
        subtitle={`From: ${item.sender.name} (${item.sender.email})`}
        onClose={onClose}
      />

      {/* Config-Based Reusable Tabs Component */}
      <Tabs<ItemModalTabId>
        config={ITEM_MODAL_TABS_CONFIG}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* Modal Body Container */}
      <ModalBody>
        {activeTab === "details" ? (
          <DetailsTab
            item={item}
            onUpdateStatus={onUpdateStatus}
            onUpdatePriority={onUpdatePriority}
            onUpdateNotes={onUpdateNotes}
          />
        ) : (
          <AiPanelTab item={item} />
        )}
      </ModalBody>

      {/* Modal Footer */}
      <ModalFooter align="right">
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="px-4 cursor-pointer py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => {
              onUpdateStatus(item.id, "Done");
              onClose();
            }}
            className="px-4 py-2 cursor-pointer text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-sm transition-colors"
          >
            Mark Done & Close
          </button>
        </div>
      </ModalFooter>
    </Modal>
  );
};

export default ItemModal;
