import React from "react";
import { ProductProvider } from "@/context/ProductContext";
import ProductDisplay from "@/components/ProductDisplay/ProductDisplay";

const page = () => {
  return (
    <ProductProvider>
      <ProductDisplay />
    </ProductProvider>
  );
};

export default page;
