import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

// Telas exclusivas do perfil ADMIN (painel, funcionários, relatórios, usuários e auditoria).
// O backend já recusa essas chamadas com 403; aqui só evitamos abrir a tela pelo endereço digitado.
export function AdminRoute() {
  const { user } = useAuth();

  if (user?.role !== "ADMIN") {
    return <Navigate to="/service-orders" replace />;
  }

  return <Outlet />;
}
