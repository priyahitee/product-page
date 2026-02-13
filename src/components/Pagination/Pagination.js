import React, { useMemo, useEffect } from "react";
import styles from "@/styles/components/Pagination/Pagination.module.css";
import { useProductContext } from "@/context/ProductContext";

const Pagination = () => {
  const { visibleProducts, pageStart, pageEnd, handlePageChange, resetPagination } =
    useProductContext();

  const productsPerPage = pageEnd - pageStart;

  useEffect(() => {
    resetPagination(productsPerPage);
  }, [visibleProducts.length]);

  const totalPages = useMemo(() => {
    return Math.ceil(visibleProducts.length / productsPerPage);
  }, [visibleProducts.length, productsPerPage]);

  const currentPage = useMemo(() => {
    return Math.floor(pageStart / productsPerPage) + 1;
  }, [pageStart, productsPerPage]);

  const pageNumbers = useMemo(() => {
    const pages = [];
    const maxPagesToShow = window.innerWidth < 600 ? 2 : 5;
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    startPage = Math.max(1, endPage - maxPagesToShow + 1);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  }, [totalPages, currentPage]);

  const goToPage = (pageNumber) => {
    const start = (pageNumber - 1) * productsPerPage;
    const end = start + productsPerPage;
    handlePageChange(start, end);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) goToPage(currentPage + 1);
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) goToPage(currentPage - 1);
  };

  if (totalPages <= 1) return null;

  return (
    <>
      <div className={styles.pagination}>
        <button
          onClick={goToPreviousPage}
          disabled={currentPage === 1}
          className={styles.paginationButton}
        >
          ← Previous
        </button>

        <div className={styles.pageNumbers}>
          {pageNumbers.map((pageNumber) => (
            <button
              key={pageNumber}
              onClick={() => goToPage(pageNumber)}
              className={`${styles.pageNumber} ${
                currentPage === pageNumber ? styles.activePageNumber : ""
              }`}
            >
              {pageNumber}
            </button>
          ))}
        </div>

        <button
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
          className={styles.paginationButton}
        >
          Next →
        </button>
      </div>

      {visibleProducts.length > 0 && (
        <div className={styles.paginationInfo}>
          Showing {pageStart + 1} - {Math.min(pageEnd, visibleProducts.length)} of{" "}
          {visibleProducts.length} products
        </div>
      )}
    </>
  );
};

export default Pagination;
