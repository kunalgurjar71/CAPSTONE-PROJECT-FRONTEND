import { useMemo } from 'react';

/**
 * Custom pagination hook
 * Calculates page numbers, handles edge cases
 */
const usePagination = ({ totalItems, itemsPerPage, currentPage, siblingCount = 1 }) => {
  const paginationRange = useMemo(() => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    // Total page numbers: siblings + first + last + current + 2 dots
    const totalPageNumbers = siblingCount * 2 + 5;

    // Case 1: Total pages less than total numbers we want to show
    if (totalPageNumbers >= totalPages) {
      return range(1, totalPages);
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

    const showLeftDots = leftSiblingIndex > 2;
    const showRightDots = rightSiblingIndex < totalPages - 2;

    const firstPageIndex = 1;
    const lastPageIndex = totalPages;

    // Case 2: No left dots, show right dots
    if (!showLeftDots && showRightDots) {
      const leftItemCount = 3 + 2 * siblingCount;
      const leftRange = range(1, leftItemCount);
      return [...leftRange, 'DOTS', lastPageIndex];
    }

    // Case 3: No right dots, show left dots
    if (showLeftDots && !showRightDots) {
      const rightItemCount = 3 + 2 * siblingCount;
      const rightRange = range(totalPages - rightItemCount + 1, totalPages);
      return [firstPageIndex, 'DOTS', ...rightRange];
    }

    // Case 4: Both left and right dots
    if (showLeftDots && showRightDots) {
      const middleRange = range(leftSiblingIndex, rightSiblingIndex);
      return [firstPageIndex, 'DOTS', ...middleRange, 'DOTS', lastPageIndex];
    }

    return range(1, totalPages);
  }, [totalItems, itemsPerPage, currentPage, siblingCount]);

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return {
    paginationRange,
    totalPages,
    hasNext: currentPage < totalPages,
    hasPrev: currentPage > 1,
  };
};

function range(start, end) {
  const length = end - start + 1;
  return Array.from({ length }, (_, idx) => idx + start);
}

export default usePagination;
