import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../store/AuthContext.jsx";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      await register(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Inscription impossible");
    }
  }

  return (
    <div className="container">
      <form className="card form-card" onSubmit={handleSubmit}>
        <h2>Créer un compte</h2>
        {error && <div className="alert">{error}</div>}
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>Mot de passe</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button>S'inscrire</button>
        <p className="muted">Déjà inscrit ? <Link to="/login">Connexion</Link></p>
      </form>
    </div>
  );
}
