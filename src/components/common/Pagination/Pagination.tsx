"use client";

import { getPageItems } from "./getPageItems";
import css from "./Pagination.module.css";

type PaginationProps = {
  // 1-based number of the page that is shown now.
  currentPage: number;
  totalPages: number;
  // Called with the 1-based number of the page to open.
  // The parent owns the page state (useState, URL search params, etc.).
  onPageChange: (page: number) => void;
  // How many pages to show on each side of the current one before "…".
  siblingCount?: number;
  className?: string;
};

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  className,
}: PaginationProps) {
  // Nothing to switch between.
  if (totalPages <= 1) {
    return null;
  }

  // Guard against out-of-range values coming from the URL or the API.
  const page = Math.min(Math.max(1, currentPage), totalPages);

  const goTo = (target: number) => {
    if (target < 1 || target > totalPages || target === page) return;
    onPageChange(target);
  };

  const items = getPageItems(page, totalPages, siblingCount);

  return (
    <nav
      className={className ? `${css.pagination} ${className}` : css.pagination}
      aria-label="Pagination"
    >
      <ul className={css.list}>
        {items.map((item) =>
          typeof item === "number" ? (
            <li key={item}>
              <button
                type="button"
                className={
                  item === page ? `${css.item} ${css.active}` : css.item
                }
                onClick={() => goTo(item)}
                aria-label={`Page ${item}`}
                aria-current={item === page ? "page" : undefined}
              >
                {item}
              </button>
            </li>
          ) : (
            <li key={item} className={css.ellipsis} aria-hidden="true">
              …
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
