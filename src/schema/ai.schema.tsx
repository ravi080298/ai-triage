import { z } from "zod";

export const AiTriageResponseSchema = z.object({
  summary_bullets: z.array(z.string()).min(1),
  category: z.enum([
    "Technical Support",
    "Billing & Invoicing",
    "Feature Request",
    "Account Access",
    "General Inquiry",
    "Bug Report",
  ]),
  confidence: z.number().min(0).max(1),
  suggested_action: z.string(),
  draft_reply: z.string(),
});

export type AiTriageResponse = z.infer<typeof AiTriageResponseSchema>;
