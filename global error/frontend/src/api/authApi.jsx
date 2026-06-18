import { axiosInstance } from "../lib/axiosInstance";

export const authMeApi = async () => {
  return await axiosInstance.get("/auth/me");
};

export const refreshApi = async () => {
  return await axiosInstance.get("/auth/refreshToken", {
    withCredentials: true,
  });
};
