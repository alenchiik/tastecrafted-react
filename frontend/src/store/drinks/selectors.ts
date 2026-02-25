import type { RootState } from "../store";

export const selectDrinksState = (state: RootState) => state.drinks;
export const selectDrinksItems = (state: RootState) => state.drinks.items;