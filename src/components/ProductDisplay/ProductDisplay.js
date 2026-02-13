"use client";

import React, { useEffect, useRef, memo } from "react";
import Image from "next/image";
import styles from "@/styles/components/ProductDisplay/ProductDisplay.module.css";
import Loader from "@/components/Loader/Loader";
import ProductOperation from "@/components/ProductOperation/ProductOperation";
import { useProductContext } from "@/context/ProductContext";
import Pagination from "@/components/Pagination/Pagination";

const ProductCard = memo(({ product, index }) => {
  const image = product?.image ?? "/placeholder.png";
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < Math.round(rating) ? styles.starFilled : styles.starEmpty}>
        ★
      </span>
    ));
  };

  return (
    <div className={styles.productCard}>
      <div className={styles.productImageWrapper}>
        <Image
          src={image}
          alt={product.title}
          width={300}
          height={300}
          priority={index < 3}
          className={styles.productImage}
        />
      </div>

      <div className={styles.productBody}>
        <h3 className={styles.productTitle}>{product.title}</h3>

        <div className={styles.productFooter}>
          <div className={styles.priceRatingWrapper}>
            <h4 className={styles.productPrice}>
              $ {typeof product.price === "number" ? product.price.toFixed(2) : "0.00"}
            </h4>

            <div className={styles.ratingWrapper}>
              <div className={styles.stars}>{renderStars(product.rating.rate)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

ProductCard.displayName = "ProductCard";

export default function ProductDisplay() {
  const { products, visibleProducts, setVisibleProducts, loading, currentProducts } =
    useProductContext();
  const gridRef = useRef(null);

  useEffect(() => {
    if (gridRef.current) {
      window.scrollTo({
        top: gridRef.current.offsetTop - 20,
        behavior: "smooth",
      });
    }
  }, [currentProducts]);

  return (
    <div className={styles.app}>
      <main className={styles.mainContent}>
        <div className={styles.pageHeader}>
          <h2>Our Products</h2>
          <p>Browse our complete collection</p>
        </div>

        <ProductOperation products={products} setVisibleProducts={setVisibleProducts} />

        {loading && <Loader />}

        {!loading && (
          <>
            {visibleProducts.length === 0 ? (
              <p className={styles.noProducts}>No products found</p>
            ) : (
              <>
                <div className={styles.productGrid} ref={gridRef}>
                  {currentProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>
                <Pagination />
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}
