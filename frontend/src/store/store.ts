import { configureStore } from "@reduxjs/toolkit";

import appReducer from "./app/appSlice";
import userReducer from "./user/userSlice";
import recipesReducer from "./recipes/recipesSlice";
import drinksReducer from "./drinks/drinksSlice";

export const store = configureStore({
  reducer: {
    app: appReducer,
    user: userReducer,
    recipes: recipesReducer,
    drinks: drinksReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;