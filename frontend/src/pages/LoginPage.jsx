import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../store/AuthContext.jsx";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("Admin123!");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Connexion impossible");
    }
  }

  return (
    <div className="container">
      <form className="card form-card" onSubmit={handleSubmit}>
        <h2>Connexion</h2>
        {error && <div className="alert">{error}</div>}
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>Mot de passe</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button>Se connecter</button>
        <p className="muted">Pas encore de compte ? <Link to="/register">Inscription</Link></p>
      </form>
    </div>
  );
}
