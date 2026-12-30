import React, { useState } from "react";
import useAuth from "../hooks/useAuth";
import bg from "../assets/icons/bg.png";
import correct from "../assets/icons/correct.png";
import tick from "../assets/icons/tick2.png";

const Plan = () => {
  const { user } = useAuth();
  const [paymentType, setPaymentType] = useState("Card");

  return (
    <div className="flex flex-col bg-[#F9FAFB] flex-1">
      <div className=" overflow-hidden w-full h-84">
        <img className="w-full h-full object-cover" src={bg} alt="" />
      </div>

      <div className="flex flex-col items-center -mt-68 z-10 text-white text-sm lg:text-base gap-8 ">
        <div className="rounded-2xl bg-emerald-100 p-1 px-4 flex items-center justify-center gap-1">
          <img className="w-6" src={correct} alt="" />
          <p className="text-emerald-700">Step 2 of 2 Secure Checkout</p>
        </div>

        <div className="flex flex-col gap-1 items-center justify-center text-center">
          <h1 className="text-2xl lg:text-3xl 2xl:text-4xl font-bold">
            Complete your payment
          </h1>
          <p className="text-[#A5B4FC] text:base lg:text-lg">
            Activate your NovaDesk Pro workspace
          </p>
        </div>

        <div className="flex flex-col lg:flex-row overflow-hidden border border-gray-200 rounded-2xl text-black">
          <div className="flex flex-col bg-gray-100 border-r-2 border-gray-200  p-6 px-12">
            <h2 className="text-xl lg:text-2xl font-semibold">Order Summary</h2>
            <div className="flex flex-col gap-2 border-b border-gray-400">
              <div className="flex items-center justify-between">
                <p> Pro Plan(Monthly)</p>
                <p>₹499.00</p>
              </div>
              <div className="flex items-center justify-between">
                <p> GST(18%)</p>
                <p>₹89.82</p>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <p>Total Payable:</p>
                <p>₹588.82</p>
              </div>
              <div className="rounded-2xl bg-emerald-100 p-1 px-4 flex items-center justify-center gap-1">
                <img className="w-6" src={correct} alt="" />
                <p className="text-emerald-700">Upgrades instantly</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col bg-white p-6">
            <div className="flex rounded-lg bg-gray-200 py-1 px-1 gap-4">
              <button
                type="button"
                className={`py-1 px-8 rounded-lg cursor-pointer ${paymentType === "card" && "bg-white"}`}
                onClick={() => {
                  setPaymentType("card");
                }}
              >
                Card
              </button>
              <button
                type="button"
                className={`py-1 px-8 rounded-lg cursor-pointer ${paymentType === "UPI" && "bg-white"}`}
                onClick={() => {
                  setPaymentType("UPI");
                }}
              >
                {" "}
                UPI
              </button>
              <button
                type="button"
                className={`py-1 px-8 rounded-lg cursor-pointer ${paymentType === "netBanking" && "bg-white"}`}
                onClick={() => {
                  setPaymentType("netBanking");
                }}
              >
                {" "}
                NetBanking
              </button>
            </div>

            <form className="flex flex-col gap-4" action="">
              <div className="flex flex-col gap-1">
                <label className="font-medium" htmlFor="email">
                  Billing Email
                </label>
                <input
                  className="p-2 border-2 border-gray-200 rounded-lg"
                  type="text"
                  name=""
                  id="email"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-medium" htmlFor="cardName">
                  Name on Card
                </label>
                <input
                  className="p-2 border-2 border-gray-200 rounded-lg"
                  type="text"
                  name=""
                  id="cardName"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-medium" htmlFor="email">
                  Billing Email
                </label>
                <input
                  className="p-2 border-2 border-gray-200 rounded-lg"
                  type="text"
                  name=""
                  id="email"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-medium" htmlFor="cardNo">
                  Card Number
                </label>
                <input
                  className="p-2 border-2 border-gray-200 rounded-lg"
                  type="text"
                  name=""
                  id="cardNo"
                />
              </div>
              <div className="flex gap-6">
                <div className="flex flex-col gap-1">
                  <label className="font-medium" htmlFor="email">
                    Expiry
                  </label>
                  <input
                    className="p-2 border-2 border-gray-200 rounded-lg"
                    type="text"
                    name=""
                    id="email"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-medium" htmlFor="cvv">
                    CVV
                  </label>
                  <input
                    className="p-2 border-2 border-gray-200 rounded-lg"
                    type="text"
                    name=""
                    id="cvv"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  type="submit"
                  className="font-semibold bg-indigo-500 text-white py-2 rounded-lg"
                >
                  Pay ₹588.82 & Activate Pro
                </button>
                <p className="text-gray-600">
                  Secure 256-bit encrypted checkout - Demo transaction
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plan;
