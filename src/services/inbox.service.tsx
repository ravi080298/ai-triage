import rawData from "../data/inbox.json";
import { MessageItemSchema, type MessageItem } from "../schema/inbox.schema";

// In-memory Database initialized from data.json
let inboxDb: MessageItem[] = (rawData as unknown[]).map((item) =>
  MessageItemSchema.parse(item),
);

/**
 * Helper to simulate network latency
 */
async function simulateNetwork(ms = 300): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * 1. GET List of Items
 */
export async function getItems(): Promise<MessageItem[]> {
  await simulateNetwork(300);

  if (!inboxDb || inboxDb.length === 0) {
    throw new Error("No inbox items found.");
  }

  return structuredClone(inboxDb);
}

/**
 * 2. GET Single Item Details
 */
export async function getItemById(id: string): Promise<MessageItem> {
  await simulateNetwork(200);

  const item = inboxDb.find((i) => i.id === id);
  if (!item) {
    throw new Error(`Item with ID ${id} not found.`);
  }

  return structuredClone(item);
}

/**
 * 3. UPDATE Item Fields (Status, Priority, Notes)
 */
export async function updateItem(
  id: string,
  updates: Partial<Omit<MessageItem, "id">>,
): Promise<MessageItem> {
  await simulateNetwork(200);

  const index = inboxDb.findIndex((i) => i.id === id);
  if (index === -1) {
    throw new Error(`Item with ID ${id} not found.`);
  }

  const updatedItem = MessageItemSchema.parse({
    ...inboxDb[index],
    ...updates,
  });

  inboxDb[index] = updatedItem;

  return structuredClone(updatedItem);
}

/**
 * Helper to reset in-memory DB back to original JSON state (useful for tests/debugging)
 */
export function resetInboxDb(): void {
  inboxDb = (rawData as unknown[]).map((item) => MessageItemSchema.parse(item));
}
