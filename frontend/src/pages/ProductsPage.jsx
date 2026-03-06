import { useEffect, useState } from "react";
import api from "../lib/api.js";
import { ProductCard } from "../components/ProductCard.jsx";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products").then((res) => setProducts(res.data));
  }, []);

  return (
    <div className="container">
      <h2 className="section-title">Produits</h2>
      <div className="grid">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
}
