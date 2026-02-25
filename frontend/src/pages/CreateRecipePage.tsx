import { useState } from "react";
import { Container, Input, Button } from "../ui/ui";
import { createRecipe } from "../api/items";
import { useNavigate } from "react-router-dom";

export function CreateRecipePage() {
  const nav = useNavigate();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [cookingTime, setCookingTime] = useState<number | "">("");
  const [servings, setServings] = useState<number | "">("");
  const [calories, setCalories] = useState<number | "">("");
  const [cuisine, setCuisine] = useState("");

  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setSaving(true);

    try {
      await createRecipe({
        title,
        slug,
        image_url: imageUrl || undefined,
        short_description: shortDescription || undefined,
        cooking_time_min: cookingTime === "" ? undefined : Number(cookingTime),
        servings: servings === "" ? undefined : Number(servings),
        calories_kcal: calories === "" ? undefined : Number(calories),
        cuisine: cuisine || undefined,
        is_published: true,
      });

      nav(`/recipes/${slug}`);
    } catch (e: any) {
      setErr(e?.response?.data?.detail ?? "Не удалось создать рецепт");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Container>
      <div className="py-10">
        <div className="text-3xl font-extrabold">Создание рецепта</div>
        <div className="mt-1 text-sm text-zinc-600">Доступно admin / superadmin</div>

        <form onSubmit={onSubmit} className="mt-6 grid gap-4 rounded-xl border border-zinc-100 bg-white p-6 shadow-card">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <div className="mb-2 text-sm font-semibold text-zinc-700">Название</div>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>

            <div>
              <div className="mb-2 text-sm font-semibold text-zinc-700">Slug</div>
              <Input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="pasta-carbonara"
              />
            </div>
          </div>

          <div>
            <div className="mb-2 text-sm font-semibold text-zinc-700">Ссылка на изображение</div>
            <Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
          </div>

          <div>
            <div className="mb-2 text-sm font-semibold text-zinc-700">Короткое описание</div>
            <textarea
              className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2 outline-none focus:border-ochre-500 focus:ring-2 focus:ring-ochre-500/20"
              rows={5}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <div>
              <div className="mb-2 text-sm font-semibold text-zinc-700">Время (мин)</div>
              <Input
                type="number"
                value={cookingTime}
                onChange={(e) => setCookingTime(e.target.value === "" ? "" : Number(e.target.value))}
              />
            </div>

            <div>
              <div className="mb-2 text-sm font-semibold text-zinc-700">Порции</div>
              <Input
                type="number"
                value={servings}
                onChange={(e) => setServings(e.target.value === "" ? "" : Number(e.target.value))}
              />
            </div>

            <div>
              <div className="mb-2 text-sm font-semibold text-zinc-700">Ккал</div>
              <Input
                type="number"
                value={calories}
                onChange={(e) => setCalories(e.target.value === "" ? "" : Number(e.target.value))}
              />
            </div>

            <div>
              <div className="mb-2 text-sm font-semibold text-zinc-700">Кухня</div>
              <Input
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                placeholder="Итальянская"
              />
            </div>
          </div>

          {err ? <div className="text-sm font-semibold text-red-600">{err}</div> : null}

          <div className="flex items-center gap-3">
            <Button disabled={saving || !title || !slug}>
              {saving ? "Сохранение…" : "Создать"}
            </Button>
            <div className="text-sm text-zinc-600">
              После создания откроется страница рецепта.
            </div>
          </div>
        </form>
      </div>
    </Container>
  );
}