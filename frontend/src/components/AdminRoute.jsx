import { Navigate } from "react-router-dom";
import { useAuth } from "../store/AuthContext.jsx";

export function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="container">Chargement...</div>;
  return user?.role === "ADMIN" ? children : <Navigate to="/" replace />;
}
