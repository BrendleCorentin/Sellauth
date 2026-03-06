import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../lib/api.js";
import { useAuth } from "../store/AuthContext.jsx";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get(`/products/${slug}`)
      .then((res) => setProduct(res.data))
      .catch((err) => setError(err.response?.data?.message || "Produit introuvable"));
  }, [slug]);

  async function handleCheckout() {
    setBusy(true);
    setError("");
    try {
      const res = await api.post("/payments/create-checkout-session", {
        productId: product.id
      });
      window.location.href = res.data.url;
    } catch (err) {
      setError(err.response?.data?.message || "Impossible de lancer le paiement");
    } finally {
      setBusy(false);
    }
  }

  if (error && !product) return <div className="container"><div className="alert">{error}</div></div>;
  if (!product) return <div className="container">Chargement...</div>;

  return (
    <div className="container">
      <div className="card">
        <span className="badge">{product.type}</span>
        <h2>{product.name}</h2>
        <p className="muted">{product.description}</p>
        <h3>{(product.priceCents / 100).toFixed(2)} €</h3>
        {error && <div className="alert">{error}</div>}
        {user ? (
          <button className="button" disabled={busy} onClick={handleCheckout}>
            {busy ? "Redirection..." : "Acheter"}
          </button>
        ) : (
          <Link className="button" to="/login">Connecte-toi pour acheter</Link>
        )}
      </div>
    </div>
  );
}
