import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { DrinkListItem } from "../../api/drinks";

type DrinksState = {
  items: DrinkListItem[];
};

const initialState: DrinksState = {
  items: [],
};

const drinksSlice = createSlice({
  name: "drinks",
  initialState,
  reducers: {
    setDrinks(state, action: PayloadAction<DrinkListItem[]>) {
      state.items = action.payload;
    },
    clearDrinks(state) {
      state.items = [];
    },
  },
});

export const { setDrinks, clearDrinks } = drinksSlice.actions;
export default drinksSlice.reducer;