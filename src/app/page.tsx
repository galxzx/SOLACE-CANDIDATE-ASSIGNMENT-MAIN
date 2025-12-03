"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import Search from "@/components/Search";
import SpecialtyFilter from "@/components/SpecialtyFilter";
import AdvocateGrid from "@/components/AdvocateGrid";
import Pagination from "@/components/Pagination";
import { specialtyNames } from "@/db/seed/advocates";

interface PaginationData {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export default function Home() {
  const [advocates, setAdvocates] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  const fetchAdvocates = async (
    search?: string,
    specialties?: string[],
    page: number = 1
  ) => {
    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();

      if (search) {
        params.set("search", search);
      }

      if (specialties && specialties.length > 0) {
        specialties.forEach((s) => params.append("specialty", s));
      }

      params.set("page", String(page));

      const queryString = params.toString();
      const url = `/api/advocates?${queryString}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Failed to fetch advocates: ${response.statusText}`);
      }

      const jsonResponse = await response.json();
      setAdvocates(jsonResponse.data);
      setPagination(jsonResponse.pagination);
      setCurrentPage(page);
    } catch (err) {
      const message = err instanceof Error ? err.message : "An error occurred";
      setError(message);
      console.error("Error fetching advocates:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdvocates();
  }, []);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchAdvocates(searchTerm || undefined, selectedSpecialties, 1);
  };

  const onSpecialtyChange = (specialties: string[]) => {
    setSelectedSpecialties(specialties);
    setCurrentPage(1);
    fetchAdvocates(searchTerm || undefined, specialties, 1);
  };

  const onPageChange = (page: number) => {
    fetchAdvocates(searchTerm || undefined, selectedSpecialties, page);
    window.scrollTo({ top: 400, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-solace-primary">
              <svg
                className="h-6 w-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
            <span className="text-2xl font-bold text-gray-900">Solace</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-solace-primary py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Find Your Healthcare Advocate
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
              Connect with experienced healthcare professionals who specialize in
              the care you need. Our advocates are here to support your journey
              to better health.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-2xl">
            <Search
              value={searchTerm}
              onChange={onChange}
              onSubmit={onSubmit}
              label="Search Advocates"
              hideLabel
              placeholder="Search by name, city, or degree..."
              isLoading={isLoading}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Sidebar Filter */}
          <aside className="mb-8 lg:col-span-1 lg:mb-0">
            <div className="sticky top-8">
              <SpecialtyFilter
                specialties={specialtyNames}
                selectedSpecialties={selectedSpecialties}
                onChange={onSpecialtyChange}
                disabled={isLoading}
              />
            </div>
          </aside>

          {/* Results */}
          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="h-5 w-5 animate-spin text-solace-primary" viewBox="0 0 24 24">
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
                    Searching...
                  </span>
                ) : (
                  <>
                    {pagination?.total || 0} Advocate{pagination?.total !== 1 && "s"}
                    {selectedSpecialties.length > 0 && (
                      <span className="ml-2 text-sm font-normal text-gray-500">
                        matching your criteria
                      </span>
                    )}
                  </>
                )}
              </h2>
              {pagination && pagination.totalPages > 1 && (
                <span className="text-sm text-gray-500">
                  Page {currentPage} of {pagination.totalPages}
                </span>
              )}
            </div>

            {error && (
              <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4">
                <div className="flex items-center gap-3">
                  <svg
                    className="h-5 w-5 text-red-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <p className="text-sm font-medium text-red-700">{error}</p>
                </div>
              </div>
            )}

            <AdvocateGrid advocates={advocates} isLoading={isLoading} />

            {pagination && pagination.totalPages > 1 && (
              <div className="mt-8">
                <Pagination
                  currentPage={currentPage}
                  totalPages={pagination.totalPages}
                  onPageChange={onPageChange}
                  disabled={isLoading}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            Connecting patients with compassionate healthcare advocates
          </p>
        </div>
      </footer>
    </div>
  );
}
