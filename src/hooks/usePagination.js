import { useState, useEffect } from "react";

function usePagination(totalItems, itemsPerPage = 10, initialPage = 1) {
  const [currentPage, setCurrentPage] = useState(initialPage);

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Prevent invalid page values
  useEffect(() => {
    if (currentPage < 1) setCurrentPage(1);
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage - 1;

  const itemsOnCurrentPage =
    endIndex < totalItems ? endIndex - startIndex + 1 : totalItems - startIndex;

  return {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    itemsOnCurrentPage,
    setPage: setCurrentPage,
    nextPage: () => setCurrentPage((p) => p + 1),
    prevPage: () => setCurrentPage((p) => p - 1),
    canNextPage: currentPage < totalPages,
    canPrevPage: currentPage > 1,
  };
}

export default usePagination;