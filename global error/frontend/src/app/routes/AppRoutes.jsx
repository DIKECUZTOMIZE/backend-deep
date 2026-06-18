/* eslint-disable no-unused-vars */
import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from "../layout/AuthLayout";
import DashboardLayout from "../layout/DashboardLayout";
import Login from "../../page/Login";
import Register from "../../page/Register";
import { useQuery } from "@tanstack/react-query";
import { authMeApi } from "../../api/authApi";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../../lib/authSlice";
const AppRoutes = () => {
  const dispatch = useDispatch();
  const { data } = useQuery({
    queryKey: ["me"],
    queryFn: authMeApi,
    retry: false,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (data?.data?.data) {
      dispatch(addUser(data.data.data));
    }
  }, [data, dispatch]);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthLayout />,
      children: [
        {
          index: true,
          element: <Login />,
        },
        {
          path: "register",
          element: <Register />,
        },
      ],
    },

    {
      path: "/admin",
      element: <DashboardLayout />,
      children: [
        {
          index: true,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
