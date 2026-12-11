import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Forgot from "./components/Forgot";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route index element={<Login/>} />
          <Route path="signup" element={<SignUp />} />
          <Route path="forgot" element={<Forgot />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
