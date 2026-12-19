import React from "react";
import background from "../assets/images/background.png";
import logo from "../assets/icons/thunder.png";
import google from "../assets/icons/google.png";
import facebook from "../assets/icons/facebook.png";
import github from "../assets/icons/github.png";
import lock from "../assets/icons/lock.png";
import loading from "../assets/icons/loading.svg";
import { useLocation, useNavigate } from "react-router-dom";

const SocialLogin = () => {
  const navigate = useNavigate();
  const { state } = useLocation() || {};
  const from = state?.from;
  const type = state?.type;

  return (
    <div
      style={{ backgroundImage: `url(${background})` }}
      className="flex flex-col items-center justify-center w-full min-h-screen bg-center bg-cover bg-no-repeat p-2 px-4 lg:px-8"
    >

      <div className="flex fixed top-0 justify-center p-2 w-full gap-4 items-center border-b backdrop-blur-md border-gray-400 font-semibold lg:text-base text-sm">
        <h3>NovaDesk | Identity & Authentication Services</h3>
        <div className="flex items-center border-2 rounded-2xl border-gray-400 p-1 px-2 gap-2">
           <img className="w-4" src={lock} alt="" />
          <p className=" text-[0.6rem] lg:text-xs">OAuth 2.0 Verified</p>
        </div>
      </div>

      <div className="flex flex-col justify-between bg-white w-full max-w-sm lg:max-w-2xl 2xl:max-w-3xl min-h-96 lg:min-h-112 2xl:min-h-124  border border-gray-200 rounded-xl gap-4 p-6 ">
        <div className="flex items-center justify-center gap-2">
          <img className="bg-[#5246E5] rounded-lg w-7 lg:w-8 p-1" src={logo} alt="" />
          <h1 className="text-xl lg:text-2xl font-semibold">NovaDesk</h1>
        </div>

        <div className="border border-gray-300 rounded-xl flex flex-col flex-1 justify-between items-center p-4">
          <div className="flex items-center gap-2">
            <h2 className="lg:text-xl font-semibold">
              Sign <span>{type === "logIn" ? "in" : "up"}</span> with
            </h2>
            <img
              className="border border-gray-400 rounded-full p-1 flex w-6 h-6 lg:w-8 lg:h-8"
              src={
                from === "google"
                  ? google
                  : from === "facebook"
                    ? facebook
                    : github
              }
              alt="social icon"
            />
          </div>

          <div className="flex flex-col gap-2 items-center justify-center">
            <img className="h-12 lg:h-18 2xl:h-22" src={loading} alt="" />
            <p className="text-gray-600 text-xs lg:text-sm">
              Waiting for authorization...
            </p>
          </div>

          <div className="flex gap-6 text-xs lg:text-base">
            <button
              disabled
              type="button"
              className="border border-gray-400 rounded-lg bg-[#5246E5] text-white hover:bg-[#4338CA] px-2 py-1 opacity-80 cursor-not-allowed select-none"
            >
              Confirm & Authorize
            </button>
            <button
              type="button"
              onClick={() => {
                navigate(-1);
              }}
              className="border border-gray-400 rounded-lg px-2 py-1 transition hover:scale-105 active:scale-100 duration-200 ease-in-out cursor-pointer"
            >
              Cancel & Return
            </button>
          </div>

          <div className="flex bg-gray-200 rounded-lg items-center text-[0.6rem] lg:text-xs text-gray-600 p-2 gap-1">
            <img className="h-4 lg:h-5" src={lock} alt="" />
            <p>
              NovaDesk will only access your basic profile and email address.
              Your password is never shared.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialLogin;
