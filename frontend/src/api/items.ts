import { api } from "./client";
import type { ItemCard, ItemDetail } from "./types";

export async function listItems(params?: {
  q?: string;
  ingredient?: string;
  max_time?: number;
  cuisine?: string;
  type?: "recipe" | "drink";
}) {
  const { data } = await api.get("/items", { params });
  return data as ItemCard[];
}

export async function getItem(slug: string) {
  const { data } = await api.get(`/items/${slug}`);
  return data as ItemDetail;
}

export async function createRecipe(payload: {
  title: string;
  slug: string;
  short_description?: string;
  image_url?: string;
  cooking_time_min?: number;
  servings?: number;
  calories_kcal?: number;
  is_published?: boolean;
  cuisine?: string;
}) {
  const { data } = await api.post("/items", {
    type: "recipe",
    ...payload,
  });
  return data;
}