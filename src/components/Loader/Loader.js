import React from "react";
import styles from "@/styles/components/Loader/Loader.module.css";

const Loader = () => {
  return (
    <div className={styles.loadingContainer}>
      <div className={styles.spinner}></div>
      <p>Loading products...</p>
    </div>
  );
};

export default Loader;
