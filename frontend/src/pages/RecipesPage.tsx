import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container } from "../ui/ui";
import { getRecipes, type RecipeListItem } from "../api/recipes";

type TimeFilter = "Любое" | "до 15" | "до 30" | "до 60" | "60+";

function timeMatch(t: number | null | undefined, f: TimeFilter) {
  if (!t) return f === "Любое";
  if (f === "Любое") return true;
  if (f === "до 15") return t <= 15;
  if (f === "до 30") return t <= 30;
  if (f === "до 60") return t <= 60;
  return t > 60;
}

export function RecipesPage() {
  const nav = useNavigate();

  const [items, setItems] = useState<RecipeListItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [q, setQ] = useState("");
  const [time, setTime] = useState<TimeFilter>("Любое");
  const [cuisine, setCuisine] = useState<string>("Любая");

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await getRecipes();
        setItems(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const cuisines = useMemo(() => {
    const set = new Set<string>();
    items.forEach((x) => {
      const c = (x.cuisine ?? "").trim();
      if (c) set.add(c);
    });
    return ["Любая", ...Array.from(set).sort((a, b) => a.localeCompare(b, "ru"))];
  }, [items]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter((x) => {
      const title = (x.title ?? "").toLowerCase();
      const okQ = !needle || title.includes(needle);
      const okCuisine = cuisine === "Любая" || (x.cuisine ?? "") === cuisine;
      const okTime = timeMatch(x.cooking_time_min ?? null, time);
      return okQ && okCuisine && okTime;
    });
  }, [items, q, cuisine, time]);

  return (
    <Container>
      <div className="py-10">
        <div className="text-center text-3xl font-extrabold">Все рецепты</div>

        {/* Фильтры (как у тебя на фото 1) */}
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <input
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
            placeholder="Поиск по ингредиентам / названию"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />

          <select
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
            value={time}
            onChange={(e) => setTime(e.target.value as TimeFilter)}
          >
            <option>Любое</option>
            <option>до 15</option>
            <option>до 30</option>
            <option>до 60</option>
            <option>60+</option>
          </select>

          <select
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
          >
            {cuisines.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Сетка карточек */}
        <div className="mt-8">
          {loading ? (
            <div className="text-sm text-zinc-600">Загрузка...</div>
          ) : filtered.length === 0 ? (
            <div className="text-sm text-zinc-600">Ничего не найдено.</div>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {filtered.map((r) => (
                <div
                  key={r.id}
                  className="cursor-pointer overflow-hidden rounded-xl border border-zinc-100 bg-white shadow-card transition hover:shadow"
                  onClick={() => nav(`/recipes/${r.slug}`)}
                >
                  <div className="h-44 w-full bg-zinc-200">
                    {r.image_url ? (
                      <img
                        src={r.image_url}
                        alt={r.title}
                        className="h-44 w-full object-cover"
                      />
                    ) : null}
                  </div>

                  <div className="p-4">
                    <div className="font-bold">{r.title}</div>

                    <div className="mt-2 text-xs text-zinc-600">
                      {r.cuisine ? <div>{r.cuisine} кухня</div> : null}
                      <div>Время: {r.cooking_time_min ?? "—"} мин</div>
                      {typeof r.rating === "number" ? (
                        <div>Рейтинг: {r.rating.toFixed(1)} ★</div>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      className="mt-3 rounded-lg bg-amber-500 px-3 py-2 text-xs font-semibold text-white hover:opacity-90"
                      onClick={(e) => {
                        e.stopPropagation();
                        nav(`/recipes/${r.slug}`);
                      }}
                    >
                      Подробнее
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}