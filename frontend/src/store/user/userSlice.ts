import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { Me } from "../../api/types";
import { getMe } from "../../api/auth";

type UserState = {
  token: string | null;
  me: Me | null;
  isLoading: boolean;
};

const initialState: UserState = {
  token: localStorage.getItem("token"),
  me: null,
  isLoading: true,
};

export const refreshMeThunk = createAsyncThunk<Me, void>(
  "user/refreshMe",
  async () => {
    return await getMe();
  }
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setToken(state, action: PayloadAction<string | null>) {
      state.token = action.payload;
      if (action.payload) localStorage.setItem("token", action.payload);
      else localStorage.removeItem("token");
    },
    logout(state) {
      state.token = null;
      state.me = null;
      state.isLoading = false;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(refreshMeThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(refreshMeThunk.fulfilled, (state, action) => {
        state.me = action.payload;
        state.isLoading = false;
      })
      .addCase(refreshMeThunk.rejected, (state) => {
        state.me = null;
        state.isLoading = false;
        state.token = null;
        localStorage.removeItem("token");
      });
  },
});

export const { setToken, logout } = userSlice.actions;
export default userSlice.reducer;