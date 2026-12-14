export type PageItem = number | "ellipsis-start" | "ellipsis-end";

// Builds the list of page buttons to render.
// Always shows the first and last page, `siblingCount` pages on each side of
// the current one, and an ellipsis where pages are skipped.
// With siblingCount = 1 the list never has more than 7 items, e.g.
// 1 … 4 5 6 … 20, so the row stays the same width on every page.
export function getPageItems(
  currentPage: number,
  totalPages: number,
  siblingCount = 1,
): PageItem[] {
  // first + last + current + siblings on both sides + 2 ellipses
  const maxItems = siblingCount * 2 + 5;

  if (totalPages <= maxItems) {
    return range(1, totalPages);
  }

  const leftSibling = Math.max(currentPage - siblingCount, 1);
  const rightSibling = Math.min(currentPage + siblingCount, totalPages);

  // An ellipsis only makes sense if it hides at least 2 pages;
  // otherwise it is the same width as the page number it replaces.
  const showLeftEllipsis = leftSibling > 3;
  const showRightEllipsis = rightSibling < totalPages - 2;

  // Number of pages shown in a row next to the first or last page.
  const edgeCount = siblingCount * 2 + 3;

  if (!showLeftEllipsis) {
    return [...range(1, edgeCount), "ellipsis-end", totalPages];
  }

  if (!showRightEllipsis) {
    return [
      1,
      "ellipsis-start",
      ...range(totalPages - edgeCount + 1, totalPages),
    ];
  }

  return [
    1,
    "ellipsis-start",
    ...range(leftSibling, rightSibling),
    "ellipsis-end",
    totalPages,
  ];
}

function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}
