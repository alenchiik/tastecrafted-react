import { api } from "./client";
import type { ItemCard } from "./types";

export async function getFavorites() {
  const { data } = await api.get<ItemCard[]>("/me/favorites");
  return data;
}

export async function addFavorite(itemId: number) {
  const { data } = await api.post("/me/favorites/" + itemId);
  return data;
}

export async function removeFavorite(itemId: number) {
  const { data } = await api.delete("/me/favorites/" + itemId);
  return data;
}