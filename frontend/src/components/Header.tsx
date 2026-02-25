import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/auth";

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
  const { me, setToken } = useAuth();
  const [open, setOpen] = useState(false);

  function logout() {
    setToken(null);
    nav("/auth");
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-100 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* LEFT: logo */}
        <button
          type="button"
          onClick={() => {
            nav("/");
            setOpen(false);
          }}
          className="flex items-center gap-2"
          aria-label="Home"
        >
          {/* ВАЖНО: public/logo.png -> доступно как /logo.png */}
          <img
            src="/logo.png"
            alt="TasteCrafted"
            className="h-8 w-8 object-contain"
          />
          <span className="hidden text-base font-extrabold text-zinc-900 sm:inline">
            TasteCrafted
          </span>
        </button>

        {/* CENTER: desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <LinkItem to="/" label="Главная" />
          <LinkItem to="/recipes" label="Рецепты" />
          <LinkItem to="/drinks" label="Напитки" />
          <LinkItem to="/about" label="О нас" />
        </nav>

        {/* RIGHT: desktop auth */}
        <div className="hidden items-center gap-2 md:flex">
          {me ? (
            <>
              <LinkItem to="/profile" label="Профиль" />
              <button
                type="button"
                onClick={logout}
                className="rounded-lg bg-zinc-100 px-3 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-200"
              >
                Выйти
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => nav("/auth")}
              className="rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white hover:opacity-90"
            >
              Войти
            </button>
          )}
        </div>

        {/* MOBILE: burger */}
        <button
          type="button"
          className="rounded-lg p-2 hover:bg-zinc-100 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* MOBILE MENU */}
      {open ? (
        <div className="border-t border-zinc-100 bg-white md:hidden">
          <div className="mx-auto max-w-6xl px-4 py-3">
            <div className="grid gap-2">
              <LinkItem to="/" label="Главная" onClick={() => setOpen(false)} />
              <LinkItem
                to="/recipes"
                label="Рецепты"
                onClick={() => setOpen(false)}
              />
              <LinkItem
                to="/drinks"
                label="Напитки"
                onClick={() => setOpen(false)}
              />
              <LinkItem
                to="/about"
                label="О нас"
                onClick={() => setOpen(false)}
              />

              <div className="mt-2 border-t border-zinc-100 pt-3">
                {me ? (
                  <div className="grid gap-2">
                    <LinkItem
                      to="/profile"
                      label="Профиль"
                      onClick={() => setOpen(false)}
                    />
                    <button
                      type="button"
                      onClick={logout}
                      className="rounded-lg bg-zinc-100 px-3 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-200"
                    >
                      Выйти
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      nav("/auth");
                      setOpen(false);
                    }}
                    className="w-full rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white hover:opacity-90"
                  >
                    Войти
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}