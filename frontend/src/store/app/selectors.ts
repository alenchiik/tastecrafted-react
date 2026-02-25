import type { RootState } from "../store";

export const selectAppState = (state: RootState) => state.app;

export const selectLoadingCount = (state: RootState) => state.app.loadingCount;
export const selectIsGlobalLoading = (state: RootState) => state.app.loadingCount > 0;

export const selectErrorMessage = (state: RootState) => state.app.errorMessage;