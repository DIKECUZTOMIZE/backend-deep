import React from "react";

const baseURL = import.meta.env.VITE_BASE_URL;
const Login = () => {
  return (
    <div className="flex flex-col ">
      Login
      <button
        onClick={() => {
          // eslint-disable-next-line no-undef
          window.location.href = `${baseURL}/auth/google`;
        }}
        className="border p-2 "
      >
        google auth
      </button>
    </div>
  );
};

export default Login;
