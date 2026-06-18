import { createAsyncThunk } from "@reduxjs/toolkit";

import { authMeApi } from "../api/authApi";

export const authApi = createAsyncThunk("auth/me", async (_, thunkError) => {
  try {
    let res = await authMeApi();
    return res.data?.data;
  } catch (error) {
    thunkError.rejectWithValue(error);
  }
});
