import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../store/hooks";

export function RequireAdmin({ children }: { children: ReactNode }) {
  const me = useAppSelector((s) => s.user.me);
  const isLoading = useAppSelector((s) => s.user.isLoading);

  if (isLoading) return <div style={{ padding: 24, fontWeight: 600 }}>Загрузка...</div>;
  if (!me) return <Navigate to="/auth" replace />;

  const role = me.role;
  const ok = role === "admin" || role === "superadmin";
  if (!ok) return <Navigate to="/" replace />;

  return <>{children}</>;
}