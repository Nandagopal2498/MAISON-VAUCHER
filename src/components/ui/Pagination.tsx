"use client";

import React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-outline-subtle pt-6 sm:flex-row">
      <p className="text-xs text-neutral-400">
        Page {currentPage} of {totalPages}
      </p>

      <nav aria-label="Pagination" className="flex items-center gap-2">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="rounded-sm border border-outline-subtle bg-surface-card px-3.5 py-2 text-xs font-medium text-neutral-200 transition-colors hover:border-outline-gold hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Previous
        </button>

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? "page" : undefined}
            className={`min-w-[2.25rem] rounded-sm border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              page === currentPage
                ? "border-primary bg-primary text-surface"
                : "border-outline-subtle bg-surface-card text-neutral-200 hover:border-outline-gold hover:text-primary"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="rounded-sm border border-outline-subtle bg-surface-card px-3.5 py-2 text-xs font-medium text-neutral-200 transition-colors hover:border-outline-gold hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Next
        </button>
      </nav>
    </div>
  );
}
