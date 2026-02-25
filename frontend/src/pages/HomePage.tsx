import { useEffect, useMemo, useState } from "react";
import { Container } from "../ui/ui";
import { listItems } from "../api/items";
import type { ItemCard } from "../api/types";
import { RecipeCard } from "../components/RecipeCard";
import { useAuth } from "../context/auth";
import { Link } from "react-router-dom";

export function HomePage() {
  const { me } = useAuth();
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

  const recipes = useMemo(() => items.filter((x) => x.type === "recipe").slice(0, 3), [items]);
  const drinks = useMemo(() => items.filter((x) => x.type === "drink").slice(0, 3), [items]);

  return (
    <div>
      {/* HERO */}
      <div className="bg-zinc-900">
        <Container>
          <div className="grid min-h-[360px] grid-cols-1 items-end py-10 md:grid-cols-2 md:py-16">
            <div className="pb-8">
              <div className="text-4xl font-extrabold leading-tight text-white md:text-5xl">
                Добро пожаловать в
                <br />
                <span className="text-ochre-500">TasteCrafted</span>
              </div>
              <div className="mt-4 max-w-md text-sm leading-relaxed text-zinc-200">
                Вкусные рецепты и напитки. Ищи, сохраняй, готовь — красиво и просто.
              </div>

              <div className="mt-6 flex gap-3">
                <Link
                  to="/recipes"
                  className="rounded-xl bg-ochre-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-ochre-600"
                >
                  Смотреть рецепты
                </Link>
                {me ? (
                  <Link
                    to="/profile"
                    className="rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/15"
                  >
                    Ваш профиль
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    className="rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/15"
                  >
                    Войти
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container>
        {/* OUR RECIPES */}
        <section className="py-10 md:py-14">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-2xl font-extrabold">Наши рецепты</div>
              <div className="mt-1 text-sm text-zinc-600">Подборка популярных блюд</div>
            </div>
            <Link to="/recipes" className="text-sm font-semibold text-ochre-600 hover:text-ochre-500">
              Смотреть все →
            </Link>
          </div>

          {loading ? (
            <div className="py-10 text-center text-zinc-600">Загрузка…</div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {recipes.map((it) => (
                <RecipeCard key={it.id} item={it} />
              ))}
            </div>
          )}
        </section>

        {/* OUR DRINKS */}
        <section className="pb-14">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-2xl font-extrabold">Наши напитки</div>
              <div className="mt-1 text-sm text-zinc-600">Освежающие и вкусные</div>
            </div>
            <Link to="/recipes" className="text-sm font-semibold text-ochre-600 hover:text-ochre-500">
              Смотреть все →
            </Link>
          </div>

          {loading ? (
            <div className="py-10 text-center text-zinc-600">Загрузка…</div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {drinks.map((it) => (
                <RecipeCard key={it.id} item={it} />
              ))}
            </div>
          )}
        </section>
      </Container>
    </div>
  );
}