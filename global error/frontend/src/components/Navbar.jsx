import React from "react";
import { NavLink } from "react-router";

export const Navbar = () => {
  return (
    <div>
      <div className="h-10 bg-amber-600 p-6 flex justify-between ">
        <div>Error Handle</div>
        <div className="flex gap-10">
          <NavLink to={"/"}>Login</NavLink>
          <NavLink to={"/admin"}>Admin</NavLink>
        </div>
        <img src="" alt="" />
      </div>
    </div>
  );
};
