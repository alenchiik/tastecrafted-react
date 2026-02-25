import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Container, Input, Button } from "../ui/ui";
import { login } from "../api/auth";

import { useAppDispatch } from "../store/hooks";
import { setToken, refreshMeThunk } from "../store/user/userSlice";

export function LoginPage() {
  const nav = useNavigate();
  const dispatch = useAppDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);

    try {
      const res = await login(email, password);
      dispatch(setToken(res.access_token));
      await dispatch(refreshMeThunk()).unwrap();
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
      <div className="mx-auto mt-10 max-w-xl rounded-3xl border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-extrabold">Вход</h1>
        <p className="mt-2 text-zinc-600">Введите email и пароль</p>

        <form className="mt-6 space-y-4" onSubmit={(e) => void onSubmit(e)}>
          <div>
            <div className="text-sm font-semibold">Email</div>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div>
            <div className="text-sm font-semibold">Пароль</div>
            <Input value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          {err ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {err}
            </div>
          ) : null}

          <Button type="submit">Войти</Button>
        </form>
      </div>
    </Container>
  );
}