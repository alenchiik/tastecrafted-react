import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/auth";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { me, isLoading } = useAuth() as any; // если isLoading нет — см. вариант B
  const loc = useLocation();

  // если у тебя есть isLoading — показываем загрузку
  if (isLoading) {
    return <div className="py-16 text-center text-zinc-600">Загружаю профиль…</div>;
  }

  // если пользователя нет — на страницу авторизации
  if (!me) {
    return <Navigate to="/auth" replace state={{ from: loc.pathname }} />;
  }

  return <>{children}</>;
}