import { createSlice } from "@reduxjs/toolkit";
import { authApi } from "./authAction";

const authSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
    isUserAdd: false,
    isLoading: false,
  },
  reducers: {
    addUser: (state, action) => {
      state.user = action.payload;
      state.isUserAdd = true;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(authApi.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(authApi.fulfilled, (state, action) => {
      state.user = action.payload;
      state.isUserAdd = true;
      state.isLoading = false;
    });
    builder.addCase(authApi.rejected, (state) => {
      state.isLoading = true;
    });
  },
});

export let { addUser } = authSlice.actions;

export default authSlice.reducer;
