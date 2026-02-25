import { Navigate } from "react-router-dom";
import { useAuth } from "../context/auth";

export function RequireAdmin({ children }: { children: React.ReactNode }) {
  const { me, isLoading } = useAuth();

  if (isLoading) return null;
  if (!me) return <Navigate to="/login" replace />;
  if (me.role !== "admin" && me.role !== "superadmin") return <Navigate to="/" replace />;

  return <>{children}</>;
}