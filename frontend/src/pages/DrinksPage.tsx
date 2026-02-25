import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container } from "../ui/ui";
import { getDrinks, type DrinkListItem } from "../api/drinks";

type TimeFilter = "Любое" | "до 5" | "до 10" | "до 20" | "20+";

function timeMatch(t: number | null | undefined, f: TimeFilter) {
  if (!t) return f === "Любое";
  if (f === "Любое") return true;
  if (f === "до 5") return t <= 5;
  if (f === "до 10") return t <= 10;
  if (f === "до 20") return t <= 20;
  return t > 20;
}

function getCategory(x: any): string {
  return (
    (typeof x?.cuisine === "string" && x.cuisine) ||
    (typeof x?.category === "string" && x.category) ||
    (typeof x?.kind === "string" && x.kind) ||
    ""
  ).trim();
}

export function DrinksPage() {
  const nav = useNavigate();

  const [items, setItems] = useState<DrinkListItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [q, setQ] = useState("");
  const [time, setTime] = useState<TimeFilter>("Любое");
  const [category, setCategory] = useState<string>("Любая");

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await getDrinks();
        setItems(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    items.forEach((x) => {
      const c = getCategory(x);
      if (c) set.add(c);
    });
    return ["Любая", ...Array.from(set).sort((a, b) => a.localeCompare(b, "ru"))];
  }, [items]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter((x) => {
      const title = (x.title ?? "").toLowerCase();
      const okQ = !needle || title.includes(needle);
      const okCat = category === "Любая" || getCategory(x) === category;
      const okTime = timeMatch(x.cooking_time_min ?? null, time);
      return okQ && okCat && okTime;
    });
  }, [items, q, category, time]);

  return (
    <Container>
      <div className="py-10">
        <div className="text-center text-3xl font-extrabold">Все напитки</div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <input
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
            placeholder="Поиск по названию"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />

          <select
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
            value={time}
            onChange={(e) => setTime(e.target.value as TimeFilter)}
          >
            <option>Любое</option>
            <option>до 5</option>
            <option>до 10</option>
            <option>до 20</option>
            <option>20+</option>
          </select>

          <select
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-8">
          {loading ? (
            <div className="text-sm text-zinc-600">Загрузка...</div>
          ) : filtered.length === 0 ? (
            <div className="text-sm text-zinc-600">Ничего не найдено.</div>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {filtered.map((d) => (
                <div
                  key={d.id}
                  className="cursor-pointer overflow-hidden rounded-xl border border-zinc-100 bg-white shadow-card transition hover:shadow"
                  onClick={() => nav(`/drinks/${d.slug}`)}
                >
                  <div className="h-44 w-full bg-zinc-200">
                    {d.image_url ? (
                      <img src={d.image_url} alt={d.title} className="h-44 w-full object-cover" />
                    ) : null}
                  </div>

                  <div className="p-4">
                    <div className="font-bold">{d.title}</div>

                    <div className="mt-2 text-xs text-zinc-600">
                      {getCategory(d) ? <div>Категория: {getCategory(d)}</div> : null}
                      <div>Время: {d.cooking_time_min ?? "—"} мин</div>
                    </div>

                    <button
                      type="button"
                      className="mt-3 rounded-lg bg-amber-500 px-3 py-2 text-xs font-semibold text-white hover:opacity-90"
                      onClick={(e) => {
                        e.stopPropagation();
                        nav(`/drinks/${d.slug}`);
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