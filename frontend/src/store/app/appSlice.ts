import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

type AppState = {
  loadingCount: number;
  errorMessage: string | null;
};

const initialState: AppState = {
  loadingCount: 0,
  errorMessage: null,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    startLoading(state) {
      state.loadingCount += 1;
    },
    stopLoading(state) {
      state.loadingCount = Math.max(0, state.loadingCount - 1);
    },
    setError(state, action: PayloadAction<string>) {
      state.errorMessage = action.payload;
    },
    clearError(state) {
      state.errorMessage = null;
    },
  },
});

export const { startLoading, stopLoading, setError, clearError } = appSlice.actions;
export default appSlice.reducer;