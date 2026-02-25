import { api } from "./client";

export type DrinkListItem = {
  id: number;
  slug: string;
  title: string;
  type: "drink";
  image_url?: string | null;
  cooking_time_min?: number | null;
  cuisine?: string | null; // будем использовать как "категория" напитка
};

export type DrinkDetail = DrinkListItem & {
  short_description?: string | null;
  ingredients?: Array<{ name: string; amount?: string | null }> | null;
  steps?: Array<{ id?: number; order?: number; text: string }> | null;
};

export async function getDrinks() {
  const { data } = await api.get<DrinkListItem[]>("/items", {
    params: { type: "drink" },
  });
  return data;
}

export async function getDrinkBySlug(slug: string) {
  const { data } = await api.get<DrinkDetail>(`/items/${slug}`);
  return data;
}