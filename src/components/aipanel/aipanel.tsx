import React, { useState } from "react";
import { useAiTriage } from "../../hooks/useaitriage";
import type { AiPanelTabProps } from "./apipanel.types";

export const AiPanelTab: React.FC<AiPanelTabProps> = ({ item }) => {
  const {
    data,
    isLoading,
    error,
    streamingDraft,
    isStreaming,
    userEditedDraft,
    setUserEditedDraft,
    stopStreaming,
    regenerate,
  } = useAiTriage(item);

  const [showOverwriteConfirm, setShowOverwriteConfirm] = useState(false);

  // Guardrail: Confirm before overwriting manual edits
  const handleRegenerateClick = () => {
    if (userEditedDraft !== null) {
      setShowOverwriteConfirm(true);
    } else {
      regenerate();
    }
  };

  const currentDraftValue =
    userEditedDraft !== null ? userEditedDraft : streamingDraft;

  if (isLoading) {
    return (
      <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm space-y-4 animate-pulse">
        <div className="h-4 bg-slate-200 rounded w-1/4"></div>
        <div className="h-20 bg-slate-100 rounded-lg"></div>
        <div className="h-4 bg-slate-200 rounded w-1/3"></div>
        <div className="h-32 bg-slate-100 rounded-lg"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-50 rounded-xl border border-red-200 text-center space-y-3">
        <div className="text-red-700 font-bold text-sm">
          AI Generation Failed
        </div>
        <p className="text-xs text-red-600">{error}</p>
        <button
          onClick={() => regenerate()}
          className="px-4 py-2 text-xs font-semibold bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors cursor-pointer"
        >
          Retry AI Generation
        </button>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6">
      {/* Overwrite Confirmation Overlay */}
      {showOverwriteConfirm && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between">
          <div className="text-xs text-amber-800 font-medium">
            ⚠️ You have unsaved manual edits in your draft reply. Regenerating
            will replace your changes.
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => setShowOverwriteConfirm(false)}
              className="px-3 py-1 text-xs bg-white border border-amber-300 rounded-md font-semibold text-amber-900 cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                setShowOverwriteConfirm(false);
                regenerate();
              }}
              className="px-3 py-1 text-xs bg-amber-600 text-white rounded-md font-semibold hover:bg-amber-700 transition-colors cursor-pointer"
            >
              Confirm Overwrite
            </button>
          </div>
        </div>
      )}

      {/* Header Bar */}
      <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-base">✨</span>
          <span className="font-bold text-sm text-slate-800">
            AI Triage Insights
          </span>
          <span className="text-[11px] bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full border border-blue-200 font-semibold">
            Confidence: {Math.round(data.confidence * 100)}%
          </span>
        </div>
        <button
          onClick={handleRegenerateClick}
          className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors cursor-pointer"
        >
          🔄 Regenerate
        </button>
      </div>

      {/* 1. Summary Bullets */}
      <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
          Summary Points
        </div>
        <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
          {data.summary_bullets.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>
      </div>

      {/* 2. Category & Suggested Next Action */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
            Category Classification
          </div>
          <span className="inline-block px-3 py-1 text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg">
            {data.category}
          </span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
            Suggested Next Action
          </div>
          <div className="text-xs font-semibold text-slate-800">
            {data.suggested_action}
          </div>
        </div>
      </div>

      {/* 3. Streaming Draft Reply Box */}
      <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Draft Reply (Editable)
            </span>
            {isStreaming && (
              <span className="flex items-center gap-1 text-[11px] text-blue-600 font-medium">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping"></span>
                Generating...
              </span>
            )}
          </div>

          {/* Streaming Controls */}
          {isStreaming && (
            <button
              onClick={stopStreaming}
              className="px-2.5 py-1 text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 rounded-md hover:bg-rose-100 transition-colors cursor-pointer"
            >
              ⏹ Stop Generation
            </button>
          )}
        </div>

        <textarea
          value={currentDraftValue}
          onChange={(e) => setUserEditedDraft(e.target.value)}
          placeholder="Generating reply draft..."
          className="w-full h-36 p-3 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none font-sans text-slate-800"
        />

        {userEditedDraft !== null && (
          <div className="mt-2 text-[11px] text-amber-600 font-medium">
            ✍️ Manual edit detected. Re-generation will require confirmation.
          </div>
        )}
      </div>
    </div>
  );
};
