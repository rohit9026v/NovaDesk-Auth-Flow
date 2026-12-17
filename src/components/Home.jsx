import React from "react";
import Login from "./Login";
import Branding from "./Branding";
import { Outlet } from "react-router-dom";

const Home = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2  w-full min-h-screen">
      <Branding />
      <div>
        <Outlet/>
      </div>
    </div>
  );
};

export default Home;
