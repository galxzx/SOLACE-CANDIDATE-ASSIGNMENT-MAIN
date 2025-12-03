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
      className="flex w-full max-w-md flex-col gap-2"
    >
      <label
        htmlFor={inputId}
        className={hideLabel ? "sr-only" : "text-sm font-medium text-gray-700"}
      >
        {label}
      </label>
      <div className="flex gap-2">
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
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500"
        />
        <button
          type="submit"
          disabled={isDisabled}
          aria-busy={isLoading}
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-blue-400"
        >
          {isLoading ? "Searching..." : "Search"}
        </button>
      </div>
    </form>
  );
}
