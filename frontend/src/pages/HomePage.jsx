import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="badge">React + Express + Stripe + Prisma</span>
          <h1>Ta plateforme de vente digitale, de licences et de dashboard client</h1>
          <p>
            Ce starter te donne une base SellAuth-like complète : auth, produits, checkout Stripe,
            webhook, licences, admin panel et déploiement Docker sur VPS.
          </p>
          <div className="row" style={{ justifyContent: "center" }}>
            <Link className="button" to="/products">Voir les produits</Link>
            <Link className="button secondary" to="/register">Créer un compte</Link>
          </div>
        </div>
      </section>
    </>
  );
}
