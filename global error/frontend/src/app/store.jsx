import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../lib/authSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
