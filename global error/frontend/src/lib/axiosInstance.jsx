import axios from "axios";
import { refreshApi } from "../api/authApi";

const baseURL = import.meta.env.VITE_BASE_URL;
export const axiosInstance = axios.create({
  baseURL: baseURL,
  withCredentials: true,
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error?.config;
    const errMessage = error.response?.data?.message;
    const errSuccess = error.response?.data?.success;
    const errStatusCode = error.response?.status;

    if (errSuccess) return Promise.reject(error);

    const redirectToLoginPage = () => {
      if (
        window.location.pathname !== "/" &&
        window.location.pathname.startsWith("/admin")
      ) {
        window.location.href = "/";
      }
    };

    if (errMessage === "Access token expired") {
      // check status code
      if (errStatusCode !== 401 || originalRequest._retry) {
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      // refresh api call for generate access token
      try {
        await refreshApi();
        return axiosInstance(originalRequest);
      } catch (error) {
        redirectToLoginPage();
        return Promise.reject(error);
      }
    }

    if (errMessage == "refresh Token expired") {
      redirectToLoginPage();
    }

    return Promise.reject(error);
  },
);

// https://chatgpt.com/s/t_6a3362d06b5c8191a4668ef6afd54b41
// https://chatgpt.com/s/t_6a33889b55b881919da8254adb125678
