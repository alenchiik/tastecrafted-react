export type Role = "basic" | "admin" | "superadmin";

export type Me = {
  id: number;
  email: string;
  name: string;
  role: Role;
  created_at: string;
  avatar_url?: string | null;
};

export type ItemCard = {
  id: number;
  type: "recipe" | "drink";
  title: string;
  slug: string;
  short_description?: string | null;
  image_url?: string | null;
  cooking_time_min?: number | null;
  servings?: number | null;
  calories_kcal?: number | null;
  // если позже добавим в бэк:
  cuisine?: string | null;
};

export type ItemDetail = ItemCard & {
  created_at?: string;
  updated_at?: string;
};