"use client";

import { ChangeEvent, FormEvent, useId } from "react";

interface SearchProps {
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  placeholder?: string;
  label?: string;
  hideLabel?: boolean;
  id?: string;
  name?: string;
  ariaLabel?: string;
  ariaDescribedBy?: string;
  disabled?: boolean;
  isLoading?: boolean;
  autoComplete?: "on" | "off";
}

export default function Search({
  value,
  onChange,
  onSubmit,
  placeholder = "Search...",
  label = "Search",
  hideLabel = false,
  id,
  name = "search",
  ariaLabel,
  ariaDescribedBy,
  disabled = false,
  isLoading = false,
  autoComplete = "off",
}: SearchProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const isDisabled = disabled || isLoading;

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      aria-label={ariaLabel ?? label}
      className="w-full"
    >
      <label
        htmlFor={inputId}
        className={hideLabel ? "sr-only" : "mb-2 block text-sm font-medium text-gray-700"}
      >
        {label}
      </label>
      <div className="flex gap-3">
        <div className="relative flex-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
            <svg
              className="h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="search"
            id={inputId}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={isDisabled}
            autoComplete={autoComplete}
            aria-describedby={ariaDescribedBy}
            aria-busy={isLoading}
            className="w-full rounded-xl border-0 bg-white py-4 pl-12 pr-4 text-gray-900 shadow-lg ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-solace-accent disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 sm:text-sm sm:leading-6"
          />
        </div>
        <button
          type="submit"
          disabled={isDisabled}
          aria-busy={isLoading}
          className="rounded-xl bg-white px-8 py-4 text-sm font-semibold text-solace-primary shadow-lg transition-all duration-200 hover:scale-105 hover:bg-solace-lighter hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-solace-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Searching
            </span>
          ) : (
            "Search"
          )}
        </button>
      </div>
    </form>
  );
}
