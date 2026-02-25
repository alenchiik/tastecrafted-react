import { Link } from "react-router-dom";
import type { ItemCard } from "../api/types";

export function RecipeCard({ item }: { item: ItemCard }) {
  return (
    <Link
      to={`/recipes/${item.slug}`}
      className="group block overflow-hidden rounded-xl border border-zinc-100 bg-white shadow-card transition hover:-translate-y-0.5"
    >
      {item.image_url ? (
        <img
          src={item.image_url}
          alt={item.title}
          className="h-44 w-full object-cover"
        />
      ) : null}

      <div className="p-4">
        <div className="text-base font-extrabold leading-tight text-zinc-900 group-hover:text-black">
          {item.title}
        </div>

        {item.short_description ? (
          <div className="mt-2 line-clamp-2 text-sm text-zinc-600">
            {item.short_description}
          </div>
        ) : null}

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-zinc-600">
          {item.cooking_time_min != null ? (
            <span className="rounded-full bg-zinc-100 px-3 py-1">⏱ {item.cooking_time_min} мин</span>
          ) : null}
          {item.calories_kcal != null ? (
            <span className="rounded-full bg-zinc-100 px-3 py-1">🔥 {item.calories_kcal} ккал</span>
          ) : null}
        </div>

        <div className="mt-4 inline-flex rounded-xl bg-ochre-500 px-4 py-2 text-sm font-semibold text-black hover:bg-ochre-600">
          Подробнее
        </div>
      </div>
    </Link>
  );
}