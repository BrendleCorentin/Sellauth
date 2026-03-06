import { Link } from "react-router-dom";
import { useAuth } from "../store/AuthContext.jsx";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link className="brand" to="/">SellAuth Clone</Link>
        <div className="nav-links">
          <Link to="/products">Produits</Link>
          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              {user.role === "ADMIN" && <Link to="/admin">Admin</Link>}
              <button className="button secondary" onClick={logout}>Déconnexion</button>
            </>
          ) : (
            <>
              <Link to="/login">Connexion</Link>
              <Link className="button" to="/register">Créer un compte</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
