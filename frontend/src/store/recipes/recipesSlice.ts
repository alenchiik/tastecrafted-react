import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { ItemCard } from "../../api/types";

type RecipesState = {
  items: ItemCard[];
};

const initialState: RecipesState = {
  items: [],
};

const recipesSlice = createSlice({
  name: "recipes",
  initialState,
  reducers: {
    setRecipes(state, action: PayloadAction<ItemCard[]>) {
      state.items = action.payload;
    },
    clearRecipes(state) {
      state.items = [];
    },
  },
});

export const { setRecipes, clearRecipes } = recipesSlice.actions;
export default recipesSlice.reducer;