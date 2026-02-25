import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Input, Button } from "../ui/ui";
import { login } from "../api/auth";
import { useAuth } from "../context/auth";

export function LoginPage() {
  const nav = useNavigate();
  const { setToken } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);

    try {
      const res = await login(email, password);
      setToken(res.access_token);
      nav("/profile");
    } catch (e: any) {
      const detail = e?.response?.data?.detail;
      let msg = "Не удалось войти";

      if (typeof detail === "string") msg = detail;
      else if (Array.isArray(detail) && detail.length > 0) msg = detail[0]?.msg ?? msg;

      setErr(msg);
    }
  }

  return (
    <Container>
      <div className="py-12">
        <div className="mx-auto max-w-md rounded-xl border border-zinc-100 bg-white p-6 shadow-card">
          <div className="text-2xl font-extrabold">Вход</div>
          <div className="mt-1 text-sm text-zinc-600">Введите email и пароль</div>

          <form onSubmit={onSubmit} className="mt-6 grid gap-4">
            <div>
              <div className="mb-2 text-sm font-semibold text-zinc-700">Email</div>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div>
              <div className="mb-2 text-sm font-semibold text-zinc-700">Пароль</div>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            {err ? <div className="text-sm font-semibold text-red-600">{err}</div> : null}

            <Button type="submit">Войти</Button>
          </form>
        </div>
      </div>
    </Container>
  );
}