import React, { useState, useMemo, useEffect } from "react";
import type { MessageItem } from "../schema/inbox.schema";
import { getItems, updateItem } from "../services/inbox.service";
import TableControls from "../components/inbox/tablecontroller";
import InboxTable from "../components/inbox/inboxtable";
import ItemModal from "../components/itemmodal/itemmodal";
import { ErrorPage } from "../components/errorpage/errorpage";
import { ERROR_MAP } from "../config/error.config";

export const InboxPage: React.FC = () => {
  const [items, setItems] = useState<MessageItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<{
    statusCode: number;
    message: string;
  } | null>(null);
  // Parse and validate local dataset with Zod

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "All" | MessageItem["status"]
  >("All");
  const [priorityFilter, setPriorityFilter] = useState<
    "All" | MessageItem["priority"]
  >("All");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeItem, setActiveItem] = useState<MessageItem | null>(null);
  const errorDetails = ERROR_MAP;

  // Fetch Items from Service
  const fetchInboxData = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await getItems();
      setItems(response);
    } catch (err: any) {
      console.log("Error fetching inbox data:", err);
      if (err.name !== "AbortError") {
        setError(err.message || "Failed to fetch inbox messages.");
      } else {
        setError({
          message: err?.message || "Failed to load inbox",
          statusCode: err.statusCode || 500,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInboxData();
  }, []);

  // Client-side filtering logic
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        item.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.body.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sender.name.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchesPriority =
        priorityFilter === "All" || item.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [items, searchQuery, statusFilter, priorityFilter]);

  // Bulk Actions
  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleSelectAll = () => {
    if (selectedIds.length === filteredItems.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredItems.map((i) => i.id));
    }
  };

  const handleBulkMarkDone = () => {
    setItems((prev) =>
      prev.map((item) =>
        selectedIds.includes(item.id) ? { ...item, status: "Done" } : item,
      ),
    );
    setSelectedIds([]);
  };

  // Handle Updates via API Service
  const handleUpdateStatus = async (
    id: string,
    status: MessageItem["status"],
  ) => {
    // Optimistic UI update
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item)),
    );
    if (activeItem?.id === id) {
      setActiveItem((prev) => (prev ? { ...prev, status } : null));
    }

    try {
      await updateItem(id, { status });
    } catch (err) {
      // Revert on error
      fetchInboxData();
    }
  };

  const handleUpdateNotes = async (id: string, notes: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, notes } : item)),
    );
    if (activeItem?.id === id) {
      setActiveItem((prev) => (prev ? { ...prev, notes } : null));
    }

    await updateItem(id, { notes });
  };

  const handleUpdatePriority = async (
    id: string,
    priority: MessageItem["priority"],
  ) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, priority } : item)),
    );
    if (activeItem?.id === id) {
      setActiveItem((prev) => (prev ? { ...prev, priority } : null));
    }

    await updateItem(id, { priority });
  };
  if (error) {
    return (
      <ErrorPage
        statusCode={error.statusCode || 404}
        errorDetails={errorDetails[error.statusCode] || errorDetails["default"]}
        onGoHome={() => (window.location.href = "/")}
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">AI Triage Inbox</h1>
        <p className="text-sm text-slate-700">
          Review, filter, and triage incoming operations and customer messages.
        </p>
      </header>

      {/* Table Filters & Bulk Bar */}
      {/* <Suspense fallback={null}> */}
      <TableControls
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        priorityFilter={priorityFilter}
        onPriorityChange={setPriorityFilter}
        selectedCount={selectedIds.length}
        onBulkMarkDone={handleBulkMarkDone}
      />

      {/* Main Inbox Table */}
      <InboxTable
        items={filteredItems}
        selectedIds={selectedIds}
        isLoading={isLoading}
        onToggleSelect={handleToggleSelect}
        onToggleSelectAll={handleToggleSelectAll}
        onOpenModal={(item) => setActiveItem(item)}
        onMarkDone={(id) => handleUpdateStatus(id, "Done")}
      />

      {/* Modal Container */}
      {!!activeItem && (
        <ItemModal
          item={activeItem}
          isOpen={!!activeItem}
          onClose={() => setActiveItem(null)}
          onUpdateStatus={handleUpdateStatus}
          onUpdatePriority={handleUpdatePriority}
          onUpdateNotes={handleUpdateNotes}
        />
      )}
    </div>
  );
};

export default InboxPage;
