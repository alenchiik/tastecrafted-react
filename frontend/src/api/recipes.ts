import { api } from "./client";

export type Cuisine =
  | "Итальянская"
  | "Французская"
  | "Японская"
  | "Кавказская"
  | "Европейская"
  | "Азиатская"
  | "Любая"
  | string;

export type RecipeListItem = {
  id: number;
  slug: string;
  title: string;
  image_url?: string | null;
  cooking_time_min?: number | null;
  cuisine?: string | null;
  rating?: number | null;
  // если у тебя поле иначе называется — не страшно, ниже мы делаем fallback
};

export type RecipeDetail = RecipeListItem & {
  ingredients?: string[] | null;
  steps?: string[] | null;
  description?: string | null;
  history?: string | null;
  difficulty?: string | null;
  nutrition?: {
    calories?: number;
    protein?: number;
    fat?: number;
    carbs?: number;
    recommendation?: string;
  } | null;
};

export async function getRecipes() {
  // предполагаем, что бек отдаёт всё через /items
  // если у тебя есть type=recipe — оно само отфильтрует рецепты
  const { data } = await api.get<RecipeListItem[]>("/items", {
    params: { type: "recipe" },
  });
  return data;
}

export async function getRecipeBySlug(slug: string) {
  const { data } = await api.get<RecipeDetail>(`/items/${slug}`);
  return data;
}