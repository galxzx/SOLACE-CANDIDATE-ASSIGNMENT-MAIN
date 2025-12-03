"use client";

import { ChangeEvent } from "react";

interface SpecialtyFilterProps {
  specialties: string[];
  selectedSpecialties: string[];
  onChange: (selected: string[]) => void;
  disabled?: boolean;
}

export default function SpecialtyFilter({
  specialties,
  selectedSpecialties,
  onChange,
  disabled = false,
}: SpecialtyFilterProps) {
  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    if (checked) {
      onChange([...selectedSpecialties, value]);
    } else {
      onChange(selectedSpecialties.filter((s) => s !== value));
    }
  };

  const handleSelectAll = () => {
    onChange(specialties);
  };

  const handleClearAll = () => {
    onChange([]);
  };

  return (
    <div className="w-full rounded-2xl bg-white p-6 shadow-lg ring-1 ring-gray-100">
      <fieldset disabled={disabled} className="disabled:opacity-60">
        <legend className="mb-4 text-lg font-semibold text-gray-900">
          Filter by Specialty
        </legend>

        <div className="mb-4 flex items-center gap-3">
          <button
            type="button"
            onClick={handleSelectAll}
            className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed"
          >
            Select All
          </button>
          <button
            type="button"
            onClick={handleClearAll}
            className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed"
          >
            Clear All
          </button>
          {selectedSpecialties.length > 0 && (
            <span className="ml-auto rounded-full bg-solace-lighter px-3 py-1 text-xs font-medium text-solace-primary">
              {selectedSpecialties.length} selected
            </span>
          )}
        </div>

        <div className="max-h-80 space-y-1 overflow-y-auto rounded-xl bg-gray-50 p-4">
          {specialties.map((specialty) => (
            <label
              key={specialty}
              className={`flex cursor-pointer items-start gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-white ${
                selectedSpecialties.includes(specialty)
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600"
              }`}
            >
              <input
                type="checkbox"
                value={specialty}
                checked={selectedSpecialties.includes(specialty)}
                onChange={handleCheckboxChange}
                className="mt-0.5 h-4 w-4 flex-shrink-0 rounded border-gray-300 text-solace-primary focus:ring-2 focus:ring-solace-accent focus:ring-offset-0"
              />
              <span>{specialty}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
