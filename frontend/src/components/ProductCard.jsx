import { Link } from "react-router-dom";

export function ProductCard({ product }) {
  return (
    <div className="card">
      <span className="badge">{product.type}</span>
      <h3>{product.name}</h3>
      <p className="muted">{product.description}</p>
      <div className="spread">
        <strong>{(product.priceCents / 100).toFixed(2)} €</strong>
        <Link className="button" to={`/products/${product.slug}`}>Voir</Link>
      </div>
    </div>
  );
}
