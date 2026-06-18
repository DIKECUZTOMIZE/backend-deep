import React from "react";
import { Outlet } from "react-router";
import { Navbar } from "../../components/Navbar";
import Login from "../../page/Login";
const DashboardLayout = () => {
  return (
    <div>
      <Navbar />

      <Outlet />
    </div>
  );
};

export default DashboardLayout;
