import React from "react";
import useAuth from "../hooks/useAuth";
import { Navigate, Outlet } from "react-router-dom";


const GuestRoute = () => {
  const { user } = useAuth();

  return user ? <Navigate to="/loggedIn" replace /> : <Outlet />;
};

export default GuestRoute;
