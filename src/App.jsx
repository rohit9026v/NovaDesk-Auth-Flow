import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Forgot from "./components/Forgot";
import NotFound from "./components/NotFound";
import Plan from "./components/Plan";
import Passreset from "./components/Passreset";
import SocialLogin from "./components/SocialLogin";
import DashBoard from "./components/DashBoard";
import TermOfServices from "./components/TermOfServices";
import PrivacyPolicy from "./components/PrivacyPolicy";
import PrivateRoute from "./components/PrivateRoute";
import GuestRoute from "./components/GuestRoute";
import AdminRoute from "./components/AdminRoute";
import Profile from "./components/Profile&Settings/Profile";
import Security from "./components/Profile&Settings/Security";
import Preference from "./components/Profile&Settings/Preference";
import SettingLayout from "./components/Profile&Settings/SettingLayout";
import AppLayout from "./components/AppLayout";
import Payment from "./components/Payment";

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
          <Route element={<AppLayout />}>
            <Route path="plans" element={<Plan />} />
            <Route path="payment" element={<Payment />} />
            <Route path="payment" element={<Payment />} />
            <Route path="dashBoard" element={<DashBoard />} />
            <Route path="settings" element={<SettingLayout />}>
              <Route path="preference" element={<Preference />} />
              <Route path="security" element={<Security />} />
              <Route path="profile" element={<Profile />} />
            </Route>
          </Route>
        </Route>

        <Route element={<AdminRoute />}></Route>

        <Route path="*" element={<NotFound />} />
        <Route path="/socialLogin" element={<SocialLogin />} />
        <Route path="/terms-of-services" element={<TermOfServices />} />
        <Route path="/privacy-Policy" element={<PrivacyPolicy />} />
      </Routes>
    </>
  );
};

export default App;
