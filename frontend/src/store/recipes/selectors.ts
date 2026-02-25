import type { RootState } from "../store";

export const selectUserState = (state: RootState) => state.user;

export const selectToken = (state: RootState) => state.user.token;
export const selectMe = (state: RootState) => state.user.me;

export const selectIsAuth = (state: RootState) => Boolean(state.user.me);
export const selectUserLoading = (state: RootState) => state.user.isLoading;