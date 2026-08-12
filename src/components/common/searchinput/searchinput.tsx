import React, { useState, useEffect, useRef, useId } from "react";
import type { SearchInputProps } from "./searchinput.types";

export const SearchInput: React.FC<SearchInputProps> = ({
  value: externalValue,
  onChange,
  debounceMs = 300,
  placeholder = "Search...",
  className = "",
  ariaLabel = "Search input",
}) => {
  // Internal state for immediate UI feedback
  const [searchTerm, setSearchTerm] = useState<string>(externalValue);
  const timerRef = useRef<any>(null);
  const inputId = useId();

  // Handle local change and trigger debounced callback
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSearchTerm(newValue);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      onChange(newValue);
    }, debounceMs);
  };

  // Clear search handler
  const handleClear = () => {
    setSearchTerm("");
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    onChange("");
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [externalValue]);

  return (
    <div role="search" className={`relative flex items-center ${className}`}>
      {/* Search Icon */}
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      {/* Input Field */}
      <input
        id={inputId}
        type="text"
        value={searchTerm}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-slate-300 rounded-lg shadow-2xs font-medium text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
      />

      {/* Clear Button (Visible when input is non-empty) */}
      {searchTerm && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </div>
  );
};
