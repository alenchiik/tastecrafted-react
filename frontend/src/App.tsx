import type { ReactNode } from "react";
import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { Header } from "./components/Header";
import { GlobalLoader } from "./components/GlobalLoader";
import { ErrorModal } from "./components/ErrorModal";

// redux
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { refreshMeThunk } from "./store/user/userSlice";

// pages
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { RecipesPage } from "./pages/RecipesPage";
import { RecipePage } from "./pages/RecipePage";
import { CreateRecipePage } from "./pages/CreateRecipePage";
import { ProfilePage } from "./pages/ProfilePage";
import { AuthPage } from "./pages/AuthPage";
import { LoginPage } from "./pages/LoginPage";
import { DrinksPage } from "./pages/DrinksPage";
import { DrinkPage } from "./pages/DrinkPage";

function RequireAuth({ children }: { children: ReactNode }) {
  const me = useAppSelector((s) => s.user.me);
  const isLoading = useAppSelector((s) => s.user.isLoading);

  if (isLoading) {
    return <div style={{ padding: 24, fontWeight: 600 }}>Загрузка...</div>;
  }

  if (!me) {
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  const dispatch = useAppDispatch();
  const token = useAppSelector((s) => s.user.token);

  useEffect(() => {
    if (token) void dispatch(refreshMeThunk());
  }, [dispatch, token]);

  return (
    <>
      <GlobalLoader />
      <ErrorModal />
      <Header />

      <Routes>
        {/* public */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />

        <Route path="/recipes" element={<RecipesPage />} />
        <Route path="/recipes/:slug" element={<RecipePage />} />

        <Route path="/drinks" element={<DrinksPage />} />
        <Route path="/drinks/:slug" element={<DrinkPage />} />

        {/* auth */}
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* protected */}
        <Route
          path="/profile"
          element={
            <RequireAuth>
              <ProfilePage />
            </RequireAuth>
          }
        />

        <Route
          path="/recipes/create"
          element={
            <RequireAuth>
              <CreateRecipePage />
            </RequireAuth>
          }
        />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}