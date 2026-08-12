import { z } from "zod";

export const MessageItemSchema = z.object({
  id: z.string(),
  received_at: z.string(),
  sender: z.object({
    name: z.string(),
    email: z.string().email(),
  }),
  subject: z.string(),
  channel: z.enum(["email", "chat"]),
  status: z.enum(["New", "In Progress", "Done"]),
  priority: z.enum(["P1", "P2", "P3"]),
  body: z.string(),
  tags: z.array(z.string()),
  notes: z.string().optional(),
});

export type MessageItem = z.infer<typeof MessageItemSchema>;
