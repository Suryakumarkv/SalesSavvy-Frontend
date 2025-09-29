import React, { useEffect, useState } from "react";
import { ProductList } from "./ProductList";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:9090/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const handleAddToCart = (productId) => {
    console.log("Add to cart:", productId);
  };

  return (
    <div>
      <h1>Products</h1>
      <ProductList products={products} onAddToCart={handleAddToCart} />
    </div>
  );
}
