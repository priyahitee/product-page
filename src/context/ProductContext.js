"use client";
import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const PRODUCTS_PER_PAGE = 8;
  const [pageStart, setPageStart] = useState(0);
  const [pageEnd, setPageEnd] = useState(PRODUCTS_PER_PAGE);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setVisibleProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const currentProducts = useMemo(
    () => visibleProducts.slice(pageStart, pageEnd),
    [visibleProducts, pageStart, pageEnd],
  );
  const handlePageChange = useCallback((start, end) => {
    setPageStart(start);
    setPageEnd(end);
  }, []);

  const resetPagination = useCallback(() => {
    setPageStart(0);
    setPageEnd(PRODUCTS_PER_PAGE);
  }, []);

  const updateVisibleProducts = useCallback(
    (newProducts) => {
      setVisibleProducts(newProducts);
      resetPagination();
    },
    [resetPagination],
  );

  const contextValue = useMemo(
    () => ({
      products,
      visibleProducts,
      setVisibleProducts: updateVisibleProducts,
      loading,
      currentProducts,
      pageStart,
      pageEnd,
      handlePageChange,
      handlePageChange,
      resetPagination,
      updateVisibleProducts,
    }),
    [products, visibleProducts, loading, currentProducts, pageStart, pageEnd],
  );

  return <ProductContext.Provider value={contextValue}>{children}</ProductContext.Provider>;
}

export function useProductContext() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProductContext must be used within a ProductProvider");
  }
  return context;
}
