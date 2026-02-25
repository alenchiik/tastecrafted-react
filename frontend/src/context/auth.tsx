import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Me } from "../api/types";
import { getMe } from "../api/auth";

type AuthState = {
  me: Me | null;
  isLoading: boolean;
  setToken: (token: string | null) => void;
  refreshMe: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [me, setMe] = useState<Me | null>(null);
  const [isLoading, setLoading] = useState(true);

  async function refreshMe() {
    const token = localStorage.getItem("token");
    if (!token) {
      setMe(null);
      setLoading(false);
      return;
    }

    try {
      const profile = await getMe();
      setMe(profile);
    } catch {
      localStorage.removeItem("token");
      setMe(null);
    } finally {
      setLoading(false);
    }
  }

  function setToken(token: string | null) {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
    setLoading(true);
    void refreshMe();
  }

  useEffect(() => {
    void refreshMe();
  }, []);

  const value = useMemo(() => ({ me, isLoading, setToken, refreshMe }), [me, isLoading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("AuthProvider missing");
  return ctx;
}