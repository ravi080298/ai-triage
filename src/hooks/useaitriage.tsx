import { useState, useEffect, useRef, useCallback } from "react";
import type { MessageItem } from "../schema/inbox.schema";
import {
  AiTriageResponseSchema,
  type AiTriageResponse,
} from "../schema/ai.schema";
import { getTriage, streamDraftReply } from "../services/ai.services";

export const useAiTriage = (item: MessageItem) => {
  const [data, setData] = useState<AiTriageResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Streaming State for Draft Reply
  const [streamingDraft, setStreamingDraft] = useState<string>("");
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [userEditedDraft, setUserEditedDraft] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  const generateAiTriage = useCallback(
    async (forceRegenerate = false) => {
      // Abort active fetch/stream if switching items or retrying
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsLoading(true);
      setError(null);
      setStreamingDraft("");
      setUserEditedDraft(null);

      try {
        const result = await getTriage(
          item,
          controller.signal,
          forceRegenerate,
        );

        // Zod Validation
        const validated = AiTriageResponseSchema.parse(result);
        setData(validated);
        setIsLoading(false);

        // Start token-by-token streaming simulation
        setIsStreaming(true);
        await streamDraftReply(
          validated.draft_reply,
          (chunk) => setStreamingDraft(chunk),
          controller.signal,
        );
        setIsStreaming(false);
      } catch (err: any) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to generate AI insights.");
          setIsLoading(false);
          setIsStreaming(false);
        }
      }
    },
    [item],
  );

  const stopStreaming = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsStreaming(false);
    }
  };

  useEffect(() => {
    generateAiTriage();

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [generateAiTriage]);

  return {
    data,
    isLoading,
    error,
    streamingDraft,
    isStreaming,
    userEditedDraft,
    setUserEditedDraft,
    stopStreaming,
    regenerate: () => generateAiTriage(true),
  };
};
