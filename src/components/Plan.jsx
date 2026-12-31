import React, { useState } from "react";
import useAuth from "../hooks/useAuth";
import bg from "../assets/icons/bg.png";
import correct from "../assets/icons/correct.png";
import tick from "../assets/icons/tick2.png";
import { useNavigate } from "react-router-dom";

const Plan = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col bg-[#F9FAFB] flex-1">
      <div className=" overflow-hidden w-full h-84">
        <img className="w-full h-full object-cover" src={bg} alt="" />
      </div>

      <div className="flex flex-col items-center -mt-68 z-10 text-white text-sm lg:text-base gap-8 ">
        <div className="rounded-2xl bg-emerald-100 p-1 px-4 flex items-center justify-center gap-1">
          <img className="w-6" src={correct} alt="" />
          <p className="text-emerald-700">Step 1 of 2 Choose Plan</p>
        </div>

        <div className="flex flex-col gap-1 items-center justify-center text-center">
          <h1 className="text-2xl lg:text-3xl 2xl:text-4xl font-bold">
            Welcome,{user.fullName}!
          </h1>
          <p className="text-[#A5B4FC] text:base lg:text-lg">
            Start free for 14 days or unlock full power with Pro. Switch plans
            anytime.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-stretch justify-center w-full gap-4 place-items-center text-black">
          <div className="flex flex-col  rounded-2xl p-4 pt-7 gap-4 w-full max-w-82 lg:max-w-96  2xl:max-w-102 border-2 border-[#E5E7EB] bg-[#FFFFFF] ">
            <div className="flex flex-col items-start gap-1.5">
              <h2 className="text-xl lg:text-2xl font-semibold">
                14-Day Free Trial
              </h2>
              <p className="text-gray-600">Explore NovaDesk risk-free</p>
              <p className="flex bg-gray-100 rounded-2xl p-1 px-4 text-xs border border-gray-400">
                No Card Needed
              </p>
            </div>

            <div className=" flex flex-col font-medium">
              <h2 className="text-xl lg:text-2xl 2xl:text-3xl">
                ₹0{" "}
                <span className="text-gray-500 text-sm lg:text-base 2xl:text-lg">
                  / 14days
                </span>
              </h2>
            </div>

            <div className="flex flex-col gap-2 lg:gap-3 text-sm lg:text-base ">
              <div className="flex gap-2 items-center">
                <div className="h-6 rounded-full w-6 bg-emerald-500 p-1">
                  <img
                    className="w-full invert object-contain"
                    src={tick}
                    alt=""
                  />
                </div>
                <p>Full NovaDesk workspace access</p>
              </div>
              <div className="flex gap-2 items-center">
                <div className="h-6 rounded-full w-6 bg-emerald-500 p-1">
                  <img
                    className="w-full invert object-contain"
                    src={tick}
                    alt=""
                  />
                </div>
                <p>Basic security controls</p>
              </div>
              <div className="flex gap-2 items-center">
                <div className="h-6 rounded-full w-6 bg-emerald-500 p-1">
                  <img
                    className="w-full invert object-contain"
                    src={tick}
                    alt=""
                  />
                </div>
                <p>Standard email supports</p>
              </div>
            </div>

            <div className="mt-auto">
              <button
                type="button"
                className="border w-full border-gray-400 rounded-lg p-2 transition cursor-pointer hover:bg-gray-100"
              >
                Start 14-Day Free Trial
              </button>
            </div>
          </div>

          <div className="flex flex-col  rounded-2xl p-4  gap-4 w-full max-w-82 lg:max-w-96  2xl:max-w-102  bg-[#FFFFFF] border-3 border-indigo-600 ">
            <div className="flex items-center justify-center w-fit self-center rounded-2xl p-1 px-4 text-white bg-indigo-600 -mt-8">
              <p className="text-xs lg:text-sm ">Recommended</p>
            </div>

            <div className="flex flex-col items-start gap-1.5">
              <h2 className="text-xl lg:text-2xl font-semibold">Pro Plan</h2>
              <p className="text-gray-600">Unlimited projects & team members</p>
            </div>

            <div className=" flex flex-col flex-1 font-medium">
              <div className="flex flex-col gap-5 ">
                <h2 className="text-xl lg:text-2xl 2xl:text-3xl">
                  ₹499{" "}
                  <span className="text-gray-500 text-sm lg:text-base 2xl:text-lg">
                    / month
                  </span>
                </h2>
              </div>
              <p className="text-gray-500 text-xs lg:text-sm 2xl:text-base">
                +18% GST at checkout
              </p>
            </div>

            <div className="flex flex-col gap-2 lg:gap-3 text-sm lg:text-base ">
              <p className="flex gap-2 items-center">
                <div className="h-6 rounded-full w-6 bg-indigo-500 p-1">
                  <img
                    className="w-full invert object-contain"
                    src={tick}
                    alt=""
                  />
                </div>
                Unlimited projects $ team members
              </p>
              <p className="flex gap-2 items-center">
                <div className="h-6 rounded-full w-6 bg-indigo-500 p-1">
                  <img
                    className="w-full invert object-contain"
                    src={tick}
                    alt=""
                  />
                </div>
                Priority securtiy & 2FA controls
              </p>
              <p className="flex gap-2 items-center">
                <div className="h-6 rounded-full w-6 bg-indigo-500 p-1">
                  <img
                    className="w-full invert object-contain"
                    src={tick}
                    alt=""
                  />
                </div>
                Custom theme & workspace branding
              </p>
              <p className="flex gap-2 items-center">
                <div className="h-6 rounded-full w-6 bg-indigo-500 p-1">
                  <img
                    className="w-full invert object-contain"
                    src={tick}
                    alt=""
                  />
                </div>
                24/7 priority support
              </p>
            </div>

            <div>
              <button
                type="button"
                className="border w-full border-gray-400 rounded-lg p-2 transition cursor-pointer hover:bg-indigo-500 hover:text-white"
                onClick={() => {
                  navigate("/payment");
                }}
              >
                Upgrade to pro
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plan;
