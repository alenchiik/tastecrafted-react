import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import { selectMe } from "../store/user/selectors";
import { logout } from "../store/user/userSlice";

const linkBase =
  "rounded-lg px-3 py-2 text-sm font-semibold transition hover:bg-zinc-100";
const linkActive = "bg-zinc-900 text-white hover:bg-zinc-900";

function LinkItem({
  to,
  label,
  onClick,
}: {
  to: string;
  label: string;
  onClick?: () => void;
}) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `${linkBase} ${isActive ? linkActive : "text-zinc-700"}`
      }
    >
      {label}
    </NavLink>
  );
}

export function Header() {
  const nav = useNavigate();
  const dispatch = useAppDispatch();
  const me = useAppSelector(selectMe);

  const [open, setOpen] = useState(false);

  function doLogout() {
    dispatch(logout());
    nav("/auth");
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        {/* LEFT: logo */}
        <button
          onClick={() => {
            nav("/");
            setOpen(false);
          }}
          className="flex items-center gap-2"
          aria-label="Home"
        >
          <img src="/logo.png" alt="TasteCrafted" className="h-8 w-8 rounded-lg" />
          <span className="text-lg font-black">TasteCrafted</span>
        </button>

        {/* CENTER: desktop nav */}
        <nav className="ml-6 hidden items-center gap-2 md:flex">
          <LinkItem to="/" label="Главная" />
          <LinkItem to="/recipes" label="Рецепты" />
          <LinkItem to="/drinks" label="Напитки" />
          <LinkItem to="/about" label="О проекте" />
        </nav>

        {/* RIGHT: desktop auth */}
        <div className="ml-auto hidden items-center gap-2 md:flex">
          {me ? (
            <>
              <button
                onClick={() => nav("/profile")}
                className="rounded-lg border px-3 py-2 text-sm font-semibold"
              >
                Профиль
              </button>
              <button
                onClick={doLogout}
                className="rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white hover:opacity-90"
              >
                Выйти
              </button>
            </>
          ) : (
            <button
              onClick={() => nav("/auth")}
              className="rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white hover:opacity-90"
            >
              Войти
            </button>
          )}
        </div>

        {/* MOBILE: burger */}
        <button
          className="ml-auto rounded-lg border px-3 py-2 text-sm font-semibold md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          Меню
        </button>
      </div>

      {/* MOBILE MENU */}
      {open ? (
        <div className="border-t bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            <LinkItem to="/" label="Главная" onClick={() => setOpen(false)} />
            <LinkItem to="/recipes" label="Рецепты" onClick={() => setOpen(false)} />
            <LinkItem to="/drinks" label="Напитки" onClick={() => setOpen(false)} />
            <LinkItem to="/about" label="О проекте" onClick={() => setOpen(false)} />

            {me ? (
              <>
                <LinkItem to="/profile" label="Профиль" onClick={() => setOpen(false)} />
                <button
                  onClick={doLogout}
                  className="w-full rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white"
                >
                  Выйти
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  nav("/auth");
                  setOpen(false);
                }}
                className="w-full rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white"
              >
                Войти
              </button>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}