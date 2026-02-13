import React, { useState, useMemo, useEffect, useCallback } from "react";
import styles from "@/styles/components/ProductOperation/ProductOperation.module.css";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
import { useProductContext } from "@/context/ProductContext";

const ProductOperation = ({ products }) => {
  const { updateVisibleProducts } = useProductContext();
  const [sort, setSort] = useState("");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [debouncedPriceRange, setDebouncedPriceRange] = useState([0, 1000]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const sortLabels = useMemo(
    () => ({
      priceHigh: "Sort By: High → Low",
      priceLow: "Sort By: Low → High",
      rating: "Sort By: High → Low",
    }),
    [],
  );

  /* dataset values */
  const uniqueCategories = useMemo(() => [...new Set(products.map((p) => p.category))], [products]);

  // Calculate min and max prices using useMemo
  const [minPrice, maxPrice] = useMemo(() => {
    if (products.length === 0) return [0, 1000];
    let min = products[0].price;
    let max = products[0].price;
    products.forEach((p) => {
      if (p.price < min) min = p.price;
      if (p.price > max) max = p.price;
    });
    return [min, max];
  }, [products]);

  useEffect(() => {
    if (products.length && priceRange[0] === 0 && priceRange[1] === 1000) {
      const initialRange = [minPrice, maxPrice];
      setPriceRange(initialRange);
      setDebouncedPriceRange(initialRange);
    }
  }, [products, minPrice, maxPrice, priceRange]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedPriceRange(priceRange);
    }, 150);

    return () => clearTimeout(timer);
  }, [priceRange]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    result = result.filter(
      (p) => p.price >= debouncedPriceRange[0] && p.price <= debouncedPriceRange[1],
    );

    if (sort === "priceHigh") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "priceLow") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return result;
  }, [products, selectedCategory, debouncedPriceRange, sort]);

  const stableUpdateVisibleProducts = useCallback(updateVisibleProducts, []);

  useEffect(() => {
    stableUpdateVisibleProducts(filteredProducts);
  }, [filteredProducts, stableUpdateVisibleProducts]);

  const handleCategoryChange = useCallback((e) => {
    setSelectedCategory(e.target.value);
  }, []);

  const handleSortChange = useCallback((e) => {
    setSort(e.target.value);
  }, []);

  const handleClear = useCallback(() => {
    setSelectedCategory("all");
    const resetRange = [minPrice, maxPrice];
    setPriceRange(resetRange);
    setDebouncedPriceRange(resetRange);
    setSort("");
  }, [minPrice, maxPrice]);

  const activeFilters = useMemo(
    () => (
      <>
        {selectedCategory !== "all" && (
          <span className={styles.chip}>
            Category: {selectedCategory}
            <button onClick={() => setSelectedCategory("all")}>✕</button>
          </span>
        )}

        {(debouncedPriceRange[0] !== minPrice || debouncedPriceRange[1] !== maxPrice) && (
          <span className={styles.chip}>
            Price Range: ${Math.floor(debouncedPriceRange[0])} - $
            {Math.floor(debouncedPriceRange[1])}
            <button
              onClick={() => {
                const resetRange = [minPrice, maxPrice];
                setPriceRange(resetRange);
                setDebouncedPriceRange(resetRange);
              }}
            >
              ✕
            </button>
          </span>
        )}

        {sort && (
          <span className={styles.chip}>
            {sortLabels[sort]}
            <button onClick={() => setSort("")}>✕</button>
          </span>
        )}
      </>
    ),
    [selectedCategory, debouncedPriceRange, sort, minPrice, maxPrice, sortLabels],
  );

  return (
    <>
      <div className={styles.productOperation}>
        <div className={styles.filterSection}>
          <h4>Categories</h4>
          <select
            value={selectedCategory}
            onChange={handleCategoryChange}
            className={styles.select}
          >
            <option value="all">All Categories</option>
            {uniqueCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.filterSection}>
          <h4>Price Range</h4>
          <RangeSlider
            min={minPrice}
            max={maxPrice}
            value={priceRange}
            onInput={setPriceRange}
            className={styles.rangeSlider}
          />
          <div className={styles.priceDisplay}>
            <span>Min: ${Math.floor(priceRange[0])}</span>
            <span>Max: ${Math.floor(priceRange[1])}</span>
          </div>
        </div>
        <div className={styles.sortSection}>
          <h4>Sort By</h4>
          <select value={sort} onChange={handleSortChange} className={styles.select}>
            <option value="">Default</option>
            <option value="priceHigh">Price High → Low</option>
            <option value="priceLow">Price Low → High</option>
            <option value="rating">Rating High → Low</option>
          </select>
        </div>
        <button onClick={handleClear} className={styles.clearButton}>
          Clear Filters
        </button>
      </div>

      {(selectedCategory !== "all" ||
        sort ||
        debouncedPriceRange[0] !== minPrice ||
        debouncedPriceRange[1] !== maxPrice) && (
        <div className={styles.activeFilters}>Active Filters: {activeFilters}</div>
      )}
    </>
  );
};

export default ProductOperation;
