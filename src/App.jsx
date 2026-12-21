import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Forgot from "./components/Forgot";
import NotFound from "./components/NotFound";
import LoggedIn from "./components/LoggedIn";
import Passreset from "./components/Passreset";
import SocialLogin from "./components/SocialLogin";
import TermOfServices from "./components/TermOfServices";
import PrivacyPolicy from "./components/PrivacyPolicy";
import PrivateRoute from "./components/PrivateRoute";
import GuestRoute from "./components/GuestRoute";
import SuccessModal from "./components/SucessfullModal";
import AdminRoute from "./components/AdminRoute";

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/" element={<Home />}>
            <Route index element={<Login />} />
            <Route path="signup" element={<SignUp />} />
            <Route path="forgot" element={<Forgot />} />
            <Route path="reset" element={<Passreset />} />
          </Route>
        </Route>

        <Route element={<PrivateRoute />}>
          <Route path="/loggedIn" element={<LoggedIn />} />
        </Route>

        <Route element={<AdminRoute />}></Route>

        <Route path="*" element={<NotFound />} />
        <Route path="/socialLogin" element={<SocialLogin />} />
        <Route path="/terms&services" element={<TermOfServices />} />
        <Route path="/privacyPolicy" element={<PrivacyPolicy />} />
        <Route path="/sucessfull" element={<SuccessModal />} />
      </Routes>
    </>
  );
};

export default App;
