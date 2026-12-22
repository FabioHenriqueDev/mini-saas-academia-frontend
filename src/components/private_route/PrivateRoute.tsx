import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export function PrivateRoute() {
  const { autenticado, loading } = useAuth();

  if (loading) return <p>Carregando...</p>;
  if (!autenticado) return <Navigate to="/login" replace />;

  return <Outlet />;
}