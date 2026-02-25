import { api } from "./client";
import type { Me } from "./types";

export type TokenResponse = {
  access_token: string;
  token_type: string;
};

export async function login(email: string, password: string) {
  const body = new URLSearchParams();
  body.set("username", email);
  body.set("password", password);

  const { data } = await api.post<TokenResponse>("/auth/login", body, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });

  return data;
}

// если бек не принимает name — скажи, уберу name из тела
export async function register(email: string, password: string, name?: string) {
  const { data } = await api.post("/auth/register", { email, password, name });
  return data;
}

export async function getMe() {
  const { data } = await api.get<Me>("/auth/me");
  return data;
}

export async function updateMe(payload: Partial<Pick<Me, "name" | "avatar_url">>) {
  const { data } = await api.patch<Me>("/auth/me", payload);
  return data;
}