import React from "react";

export interface ErrorPageProps {
  statusCode?: number;
  errorDetails: ErrorDetails;
  onRetry?: () => void;
  onGoHome?: () => void;
}

interface ErrorDetails {
  title: string;
  description: string;
  badge: string;
  badgeColor: string;
}

export const ErrorPage: React.FC<ErrorPageProps> = ({
  statusCode = 404,
  errorDetails,
  onRetry,
  onGoHome,
}) => {
  const displayTitle = errorDetails.title;
  const displayDescription = errorDetails.description;

  const handleGoHome = () => {
    if (onGoHome) {
      onGoHome();
    } else {
      window.location.href = "/";
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900 px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center space-y-6">
        {/* Status Badge */}
        <div>
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${errorDetails.badgeColor}`}
          >
            <span className="sr-only">Error status: </span>
            {errorDetails.badge}
          </span>
        </div>

        {/* Status Code Large Display */}
        <h1 className="text-7xl font-extrabold text-slate-900 tracking-tight font-mono">
          {statusCode}
        </h1>

        {/* Title and Description */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {displayTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
            {displayDescription}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center items-center">
          {/* Retry Button (Visible for 500, 503, or when onRetry is passed) */}
          {(onRetry || statusCode >= 500) && (
            <button
              type="button"
              onClick={onRetry || (() => window.location.reload())}
              className="w-full cursor-pointer sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Try Again
            </button>
          )}

          {/* Go Home Button */}
          <button
            type="button"
            onClick={handleGoHome}
            className="w-full cursor-pointer sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-white border border-slate-300 text-slate-800 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 shadow-2xs"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            Back to Home
          </button>
        </div>
      </div>
    </main>
  );
};
