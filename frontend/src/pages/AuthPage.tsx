import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Container, Input, Button } from "../ui/ui";
import { login } from "../api/auth";
import { api } from "../api/client";

import { useAppDispatch } from "../store/hooks";
import { setToken, refreshMeThunk } from "../store/user/userSlice";

type Mode = "login" | "register";

export function AuthPage() {
  const nav = useNavigate();
  const dispatch = useAppDispatch();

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
        dispatch(setToken(res.access_token));
        await dispatch(refreshMeThunk()).unwrap();
        nav("/profile");
        return;
      }

      // register
      await api.post("/auth/register", { email, password, name });

      // после регистрации сразу логиним
      const res = await login(email, password);
      dispatch(setToken(res.access_token));
      await dispatch(refreshMeThunk()).unwrap();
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
      <div className="mx-auto mt-10 max-w-xl rounded-3xl border bg-white p-6 shadow-sm">
        <div className="flex gap-2">
          <Button onClick={() => setMode("login")} type="button">
            Вход
          </Button>
          <Button onClick={() => setMode("register")} type="button">
            Регистрация
          </Button>
        </div>

        <h1 className="mt-6 text-2xl font-extrabold">{mode === "login" ? "Вход" : "Регистрация"}</h1>
        <p className="mt-2 text-zinc-600">
          {mode === "login"
            ? "Введите email и пароль"
            : "Создайте аккаунт, затем вы попадёте в личный кабинет"}
        </p>

        <form className="mt-6 space-y-4" onSubmit={(e) => void onSubmit(e)}>
          {mode === "register" ? (
            <div>
              <div className="text-sm font-semibold">Имя</div>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
          ) : null}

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

          <Button type="submit">{mode === "login" ? "Войти" : "Зарегистрироваться"}</Button>
        </form>
      </div>
    </Container>
  );
}