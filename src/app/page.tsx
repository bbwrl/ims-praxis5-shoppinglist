"use client";

import { useEffect, useState } from "react";
import ProductForm from "@/components/ProductForm";
import ProductList from "@/components/ProductList";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);

  // Laden aus LocalStorage
  useEffect(() => {
    const stored = localStorage.getItem("products");
    if (stored) setProducts(JSON.parse(stored));
  }, []);

  // Speichern ins LocalStorage
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  return (
      <div className="container">
        <h1>Shopping List</h1>
        <ProductForm onAdd={p => setProducts([...products, p])} />
        <ProductList
          products={products}
          onToggle={id => {
            setProducts(products.map(p =>
              p.id === id ? { ...p, status: !p.status } : p
            ));
          }}
          onDelete={id => {
            setProducts(products.filter(p => p.id !== id));
          }}
        />
      </div>
  );
}
