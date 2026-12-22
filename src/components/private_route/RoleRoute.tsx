import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

type RoleRouteProps = {
  personal: boolean;
};

export function RoleRoute({ personal }: RoleRouteProps) {
  const { user, loading } = useAuth();

  if (loading) return <p>Carregando...</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.personal !== personal) {
    return (
      <Navigate
        to={user.personal ? "/dashboard" : "/meus-exercicios"}
        replace
      />
    );
  }

  return <Outlet />;
}
