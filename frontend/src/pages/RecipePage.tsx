import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Container, Button } from "../ui/ui";
import { api } from "../api/client";

type AnyObj = Record<string, any>;

function asString(v: any): string | null {
  return typeof v === "string" ? v : null;
}

function asNumber(v: any): number | null {
  return typeof v === "number" ? v : null;
}

function getField(obj: AnyObj, keys: string[]) {
  for (const k of keys) {
    const v = obj?.[k];
    if (v !== undefined && v !== null) return v;
  }
  return null;
}

function normalizeIngredients(raw: any): string[] {
  if (!raw) return [];
  if (Array.isArray(raw)) {
    // strings
    if (raw.every((x) => typeof x === "string")) return raw as string[];
    // objects {name, amount}/{title, qty}/{name, unit, quantity}
    return raw
      .map((x) => {
        if (!x || typeof x !== "object") return null;
        const name = x.name ?? x.title ?? x.ingredient ?? "";
        const amount = x.amount ?? x.qty ?? x.quantity ?? "";
        const unit = x.unit ?? "";
        const line = `${name}`.trim();
        const tail = `${amount} ${unit}`.trim();
        return (line && tail) ? `${line} — ${tail}` : line || tail || null;
      })
      .filter(Boolean) as string[];
  }
  return [];
}

function normalizeSteps(raw: any): string[] {
  if (!raw) return [];
  if (Array.isArray(raw)) {
    if (raw.every((x) => typeof x === "string")) return raw as string[];
    return raw
      .map((x) => {
        if (typeof x === "string") return x;
        if (x && typeof x === "object") return x.text ?? x.title ?? x.step ?? null;
        return null;
      })
      .filter(Boolean) as string[];
  }
  return [];
}

export function RecipePage() {
  const { slug } = useParams<{ slug: string }>();
  const nav = useNavigate();

  const [data, setData] = useState<AnyObj | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    (async () => {
      setLoading(true);
      setErr(null);
      try {
        const res = await api.get(`/items/${slug}`);
        setData(res.data);
      } catch (e: any) {
        const detail = e?.response?.data?.detail;
        setErr(typeof detail === "string" ? detail : "Не удалось загрузить рецепт");
        setData(null);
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

  if (err || !data) {
    return (
      <Container>
        <div className="py-10">
          <div className="text-sm font-semibold text-red-600">{err ?? "Рецепт не найден"}</div>
          <div className="mt-4">
            <Button type="button" onClick={() => nav("/recipes")}>
              Назад к рецептам
            </Button>
          </div>
        </div>
      </Container>
    );
  }

  const title = asString(getField(data, ["title", "name"])) ?? "Рецепт";
  const imageUrl = asString(getField(data, ["image_url", "imageUrl", "image"])) ?? "";
  const cuisine = asString(getField(data, ["cuisine", "category", "kind"])) ?? "";
  const time = asNumber(getField(data, ["cooking_time_min", "cookingTimeMin", "time_min"])) ?? null;
  const difficulty = asString(getField(data, ["difficulty"])) ?? "";

  const ingredients = normalizeIngredients(getField(data, ["ingredients"]));
  const steps = normalizeSteps(getField(data, ["steps", "instructions"]));
  const description = asString(getField(data, ["description", "details"])) ?? "";
  const history = asString(getField(data, ["history"])) ?? "";

  return (
    <Container>
      <div className="py-10">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-zinc-100 bg-white shadow-card">
          {imageUrl ? <img src={imageUrl} alt={title} className="h-56 w-full object-cover" /> : null}

          <div className="p-6">
            <div className="text-2xl font-extrabold">{title}</div>

            <div className="mt-2 text-sm text-zinc-600">
              {cuisine ? <div>{cuisine} кухня</div> : null}
              <div>Время приготовления: {time ?? "—"} минут</div>
              {difficulty ? <div>Сложность: {difficulty}</div> : null}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-6 grid max-w-3xl gap-6">
          {ingredients.length ? (
            <div className="rounded-xl border border-zinc-100 bg-white p-6 shadow-card">
              <div className="text-lg font-extrabold">Ингредиенты</div>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-700">
                {ingredients.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {description && description.trim().length > 0 ? (
             <div className="rounded-xl border border-zinc-100 bg-white p-6 shadow-card">
              <div className="text-lg font-extrabold">Подробности</div>
              <div className="mt-3 text-sm text-zinc-700 whitespace-pre-line">
                {description}
              </div>
              </div>
          ) : null}

          {history ? (
            <div className="rounded-xl border border-zinc-100 bg-white p-6 shadow-card">
              <div className="text-lg font-extrabold">История блюда</div>
              <div className="mt-3 text-sm text-zinc-700 whitespace-pre-line">{history}</div>
            </div>
          ) : null}

          {steps.length ? (
            <div className="rounded-xl border border-zinc-100 bg-white p-6 shadow-card">
              <div className="text-lg font-extrabold">Как приготовить</div>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-700">
                {steps.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ol>
            </div>
          ) : null}

          <div className="flex justify-center">
            <Button type="button" onClick={() => nav("/recipes")}>
              Назад к рецептам
            </Button>
          </div>
        </div>
      </div>
    </Container>
  );
}