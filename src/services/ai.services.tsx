import {
  AiTriageResponseSchema,
  type AiTriageResponse,
} from "../schema/ai.schema";
import type { MessageItem } from "../schema/inbox.schema";

// In-memory cache for per-item AI results
const aiCache = new Map<string, AiTriageResponse>();

/**
 * Generates deterministic response based on keywords in message subject & body.
 */
function generateMockInsight(item: MessageItem): AiTriageResponse {
  const text = `${item.subject} ${item.body}`.toLowerCase();

  if (
    text.includes("billing") ||
    text.includes("invoice") ||
    text.includes("payment")
  ) {
    return {
      summary_bullets: [
        "User raised an issue regarding billing or invoice discrepancies.",
        "Requires account payment logs verification.",
        "Customer requested an updated receipt or refund status.",
      ],
      category: "Billing & Invoicing",
      confidence: 0.94,
      suggested_action:
        "Verify transaction logs in stripe/billing portal and respond with invoice PDF.",
      draft_reply: `Hi ${item.sender.name},\n\nThank you for reaching out regarding your invoice. I have flagged this with our finance team to review your transaction history. We will get back to you with an updated receipt shortly.\n\nBest regards,\nCustomer Operations`,
    };
  }

  if (
    text.includes("bug") ||
    text.includes("error") ||
    text.includes("broken")
  ) {
    return {
      summary_bullets: [
        "Reported UI bug or functional error in application.",
        "Specific steps or error trace mentioned in message.",
        "High priority technical intervention required.",
      ],
      category: "Bug Report",
      confidence: 0.91,
      suggested_action:
        "Log Jira ticket under frontend queue and request system logs from user.",
      draft_reply: `Hi ${item.sender.name},\n\nThanks for alerting us about this issue. Our engineering team is currently investigating the bug. Could you share your browser version and console logs if possible?\n\nBest regards,\nEngineering Support`,
    };
  }

  // Default fallback triage insight
  return {
    summary_bullets: [
      `Incoming customer message received via ${item.channel} channel.`,
      "Requires standard operator review and response.",
      `Current status is set to ${item.status}.`,
    ],
    category: "General Inquiry",
    confidence: 0.88,
    suggested_action:
      "Review details in Message Details tab and send template reply.",
    draft_reply: `Hi ${item.sender.name},\n\nThank you for reaching out to us. We have received your message regarding "${item.subject}" and are currently looking into it. We will reply as soon as possible.\n\nBest regards,\nSupport Team`,
  };
}

/**
 * Fetches deterministic AI Triage data for a given MessageItem.
 * Includes network latency simulation and 10% failure rate for error handling testing.
 */
export async function getTriage(
  item: MessageItem,
  signal?: AbortSignal,
  forceRegenerate = false,
): Promise<AiTriageResponse> {
  // Return cached response if available
  if (!forceRegenerate && aiCache.has(item.id)) {
    return aiCache.get(item.id)!;
  }

  // Simulate network delay (800ms)
  await new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, 800);

    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new DOMException("AI request aborted", "AbortError"));
    });
  });

  if (signal?.aborted) {
    throw new DOMException("AI request aborted", "AbortError");
  }

  // Simulate 10% network error rate for testing error states
  if (Math.random() < 0.1) {
    throw new Error(
      "AI service unavailable. Please check your network connection.",
    );
  }

  // // Generate deterministic AI insights based on item content/category
  // const response: AiTriageResponse = generateMockInsight(item);
  // Generate or fetch raw response
  const rawResponse = generateMockInsight(item);

  // 🛡️ Validate runtime AI response structure
  const validationResult = AiTriageResponseSchema.safeParse(rawResponse);

  if (!validationResult.success) {
    console.error(
      "AI Response Validation Failed:",
      validationResult.error.format(),
    );
    throw new Error("Received malformed response from AI service.");
  }

  const response = validationResult.data;

  // Save to cache
  aiCache.set(item.id, response);

  return response;
}

/**
 * Streams draft reply text chunk-by-chunk to simulate real AI generation.
 */
export async function streamDraftReply(
  fullText: string,
  onChunk: (currentText: string) => void,
  signal?: AbortSignal,
): Promise<void> {
  const chunks = fullText.split(" ");
  let currentText = "";

  for (let i = 0; i < chunks.length; i++) {
    if (signal?.aborted) {
      break;
    }

    currentText += (i === 0 ? "" : " ") + chunks[i];
    onChunk(currentText);

    // Stream interval delay (40ms per word)
    await new Promise((resolve, reject) => {
      const timer = setTimeout(resolve, 40);

      signal?.addEventListener("abort", () => {
        clearTimeout(timer);
        reject(new DOMException("Streaming aborted", "AbortError"));
      });
    });
  }
}

/**
 * Optional utility to clear the in-memory AI cache.
 */
export function clearAiCache(): void {
  aiCache.clear();
}
