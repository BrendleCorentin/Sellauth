import { Link } from "react-router-dom";
import { useAuth } from "../store/AuthContext.jsx";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="container">
      <div className="card">
        <span className="badge">{user.role}</span>
        <h2>Bienvenue {user.email}</h2>
        <p className="muted">Depuis ici, l'utilisateur retrouve ses commandes, licences et téléchargements.</p>
        <div className="row">
          <Link className="button" to="/dashboard/orders">Mes commandes</Link>
          <Link className="button secondary" to="/dashboard/licenses">Mes licences</Link>
          {user.role === "ADMIN" && <Link className="button secondary" to="/admin">Admin</Link>}
        </div>
      </div>
    </div>
  );
}
