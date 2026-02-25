import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Input, Button } from "../ui/ui";
import { login } from "../api/auth";
import { useAuth } from "../context/auth";
import { api } from "../api/client";

type Mode = "login" | "register";

export function AuthPage() {
  const nav = useNavigate();
  const { setToken } = useAuth();

  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);

    try {
      if (mode === "login") {
        const res = await login(email, password);
        setToken(res.access_token);
        nav("/profile");
        return;
      }

      // register
      // ⚠️ Если твой backend register НЕ принимает name — скажи, я дам версию без name
      await api.post("/auth/register", { email, password, name });

      // после регистрации сразу логиним
      const res = await login(email, password);
      setToken(res.access_token);
      nav("/profile");
    } catch (e: any) {
      const detail = e?.response?.data?.detail;
      let msg = "Ошибка";

      if (typeof detail === "string") msg = detail;
      else if (Array.isArray(detail) && detail.length > 0) msg = detail[0]?.msg ?? msg;
      else if (e?.message) msg = e.message;

      setErr(msg);
    }
  }

  return (
    <Container>
      <div className="py-12">
        <div className="mx-auto max-w-md rounded-xl border border-zinc-100 bg-white p-6 shadow-card">
          <div className="flex gap-2">
            <button
              className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                mode === "login" ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-900"
              }`}
              onClick={() => setMode("login")}
              type="button"
            >
              Вход
            </button>
            <button
              className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                mode === "register" ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-900"
              }`}
              onClick={() => setMode("register")}
              type="button"
            >
              Регистрация
            </button>
          </div>

          <div className="mt-4 text-2xl font-extrabold">
            {mode === "login" ? "Вход" : "Регистрация"}
          </div>
          <div className="mt-1 text-sm text-zinc-600">
            {mode === "login"
              ? "Введите email и пароль"
              : "Создайте аккаунт, затем вы попадёте в личный кабинет"}
          </div>

          <form onSubmit={onSubmit} className="mt-6 grid gap-4">
            {mode === "register" ? (
              <div>
                <div className="mb-2 text-sm font-semibold text-zinc-700">Имя</div>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
            ) : null}

            <div>
              <div className="mb-2 text-sm font-semibold text-zinc-700">Email</div>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div>
              <div className="mb-2 text-sm font-semibold text-zinc-700">Пароль</div>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            {err ? <div className="text-sm font-semibold text-red-600">{err}</div> : null}

            <Button type="submit">{mode === "login" ? "Войти" : "Зарегистрироваться"}</Button>
          </form>
        </div>
      </div>
    </Container>
  );
}