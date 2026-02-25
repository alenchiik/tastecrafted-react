import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Container, Button } from "../ui/ui";
import { getDrinkBySlug, type DrinkDetail } from "../api/drinks";

export function DrinkPage() {
  const { slug } = useParams<{ slug: string }>();
  const nav = useNavigate();

  const [item, setItem] = useState<DrinkDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    (async () => {
      setLoading(true);
      try {
        const data = await getDrinkBySlug(slug);
        setItem(data);
      } finally {
        setLoading(false);
      }
    })();
  }, [slug]);

  if (loading) {
    return (
      <Container>
        <div className="py-10 text-sm text-zinc-600">Загрузка...</div>
      </Container>
    );
  }

  if (!item) {
    return (
      <Container>
        <div className="py-10 text-sm text-zinc-600">Напиток не найден.</div>
        <Button type="button" onClick={() => nav("/drinks")}>Назад к напиткам</Button>
      </Container>
    );
  }

  const steps = item.steps ?? [];
  const ingredients = item.ingredients ?? [];

  return (
    <Container>
      <div className="py-10">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-zinc-100 bg-white shadow-card">
          {item.image_url ? (
            <img src={item.image_url} alt={item.title} className="h-56 w-full object-cover" />
          ) : null}

          <div className="p-6">
            <div className="text-2xl font-extrabold">{item.title}</div>

            <div className="mt-2 text-sm text-zinc-600">
              <div>Время: {item.cooking_time_min ?? "—"} минут</div>
              {item.cuisine ? <div>Категория: {item.cuisine}</div> : null}
            </div>

            {item.short_description?.trim() ? (
              <div className="mt-4 text-sm text-zinc-700 whitespace-pre-line">
                {item.short_description}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mx-auto mt-6 grid max-w-3xl gap-6">
          {ingredients.length ? (
            <div className="rounded-xl border border-zinc-100 bg-white p-6 shadow-card">
              <div className="text-lg font-extrabold">Ингредиенты</div>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-700">
                {ingredients.map((x, i) => (
                  <li key={i}>
                    {x.name}
                    {x.amount ? ` — ${x.amount}` : ""}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {steps.length ? (
            <div className="rounded-xl border border-zinc-100 bg-white p-6 shadow-card">
              <div className="text-lg font-extrabold">Как приготовить</div>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-700">
                {steps
                  .slice()
                  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
                  .map((s, i) => (
                    <li key={s.id ?? i}>{s.text}</li>
                  ))}
              </ol>
            </div>
          ) : null}

          <div className="flex justify-center">
            <Button type="button" onClick={() => nav("/drinks")}>
              Назад к напиткам
            </Button>
          </div>
        </div>
      </div>
    </Container>
  );
}