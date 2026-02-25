import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { Container } from "../ui/ui";
import { listItems } from "../api/items";
import type { ItemCard } from "../api/types";
import { RecipeCard } from "../components/RecipeCard";

import { useAppSelector } from "../store/hooks";
import { selectMe } from "../store/user/selectors";

export function HomePage() {
  const me = useAppSelector(selectMe);

  const [items, setItems] = useState<ItemCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await listItems();
        setItems(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const recipes = useMemo(
    () => items.filter((x) => x.type === "recipe").slice(0, 3),
    [items]
  );
  const drinks = useMemo(
    () => items.filter((x) => x.type === "drink").slice(0, 3),
    [items]
  );

  return (
    <Container>
      {/* HERO */}
      <div className="mt-10 rounded-3xl border bg-white p-8 shadow-sm">
        <h1 className="text-4xl font-black leading-tight">Добро пожаловать в TasteCrafted</h1>
        <p className="mt-3 text-zinc-600">
          Вкусные рецепты и напитки. Ищи, сохраняй, готовь — красиво и просто.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link className="rounded-xl bg-zinc-900 px-4 py-2 font-semibold text-white" to="/recipes">
            Смотреть рецепты
          </Link>

          {me ? (
            <Link className="rounded-xl border px-4 py-2 font-semibold" to="/profile">
              Ваш профиль
            </Link>
          ) : (
            <Link className="rounded-xl border px-4 py-2 font-semibold" to="/auth">
              Войти
            </Link>
          )}
        </div>
      </div>

      {/* OUR RECIPES */}
      <div className="mt-10">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold">Наши рецепты</h2>
            <p className="text-zinc-600">Подборка популярных блюд</p>
          </div>
          <Link className="text-sm font-semibold text-zinc-900" to="/recipes">
            Смотреть все →
          </Link>
        </div>

        {loading ? (
          <div className="py-8 text-zinc-600">Загрузка…</div>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((it) => (
              <RecipeCard key={it.id} item={it} />
            ))}
          </div>
        )}
      </div>

      {/* OUR DRINKS */}
      <div className="mt-10">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold">Наши напитки</h2>
            <p className="text-zinc-600">Освежающие и вкусные</p>
          </div>
          <Link className="text-sm font-semibold text-zinc-900" to="/drinks">
            Смотреть все →
          </Link>
        </div>

        {loading ? (
          <div className="py-8 text-zinc-600">Загрузка…</div>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {drinks.map((it) => (
              <RecipeCard key={it.id} item={it} />
            ))}
          </div>
        )}
      </div>
    </Container>
  );
}