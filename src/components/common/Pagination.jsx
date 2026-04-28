import React, { useCallback } from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2';
import usePagination from '../../hooks/usePagination';

const Pagination = React.memo(({ totalItems, itemsPerPage, currentPage, onPageChange }) => {
  const { paginationRange, totalPages, hasNext, hasPrev } = usePagination({
    totalItems,
    itemsPerPage,
    currentPage,
  });

  const handlePrev = useCallback(() => {
    if (hasPrev) onPageChange(currentPage - 1);
  }, [hasPrev, currentPage, onPageChange]);

  const handleNext = useCallback(() => {
    if (hasNext) onPageChange(currentPage + 1);
  }, [hasNext, currentPage, onPageChange]);

  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
      <p className="text-sm text-surface-500 dark:text-surface-400">
        Showing <span className="font-semibold text-surface-700 dark:text-surface-200">{startItem}</span>
        {' - '}
        <span className="font-semibold text-surface-700 dark:text-surface-200">{endItem}</span>
        {' of '}
        <span className="font-semibold text-surface-700 dark:text-surface-200">{totalItems}</span> results
      </p>

      <div className="flex items-center gap-1">
        <button
          onClick={handlePrev}
          disabled={!hasPrev}
          className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous page"
        >
          <HiChevronLeft className="w-4 h-4" />
        </button>

        {paginationRange.map((page, idx) => {
          if (page === 'DOTS') {
            return (
              <span key={`dots-${idx}`} className="px-2 text-surface-400">
                ···
              </span>
            );
          }

          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`min-w-[36px] h-9 rounded-lg text-sm font-medium transition-all duration-200 ${
                page === currentPage
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-600 dark:text-surface-300'
              }`}
            >
              {page}
            </button>
          );
        })}

        <button
          onClick={handleNext}
          disabled={!hasNext}
          className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          aria-label="Next page"
        >
          <HiChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
});

Pagination.displayName = 'Pagination';
export default Pagination;
