import React, { useEffect, useState } from "react";
import loader from "../assets/icons/loading.svg";
import right_arrow from "../assets/icons/right_arrow.png";
import { useNavigate } from "react-router-dom";
import tick from "../assets/icons/tick1.png";
import { createPortal } from "react-dom";


const SuccessModal = () => {
  const navigate = useNavigate();

  const [time, setTime] = useState(5);

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  useEffect(() => {
    if (time === 0) {
      navigate("/");
    }
  }, [time, navigate]);

  return createPortal (
    <div className="flex items-center justify-center w-full min-h-screen p-2 px-4 lg:px-8 backdrop-blur-xs bg-black/40 fixed inset-0 z-50">
      <div className="flex flex-col justify-between items-center bg-white w-full max-w-sm lg:max-w-md 2xl:max-w-lg min-h-96 lg:min-h-112 2xl:min-h-124  border border-gray-200 rounded-xl gap-4 p-6 ">
        <div className="flex items-center justify-center bg-emerald-50 p-1.5 w-18 h-18 lg:w-20 lg:h-20  rounded-full">
          <div className="flex items-center justify-center bg-emerald-200 p-1.5  rounded-full">
            <div className="flex items-center justify-center bg-emerald-400 p-1.5 rounded-full">
              <div className="flex items-center justify-center bg-emerald-500 rounded-full p-1.5">
                <img
                  className="invert object-contain"
                  src={tick}
                  alt="success icon"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-xl lg:text-2xl font-semibold">
            Sign Up Successful!
          </h1>
          <p className="text-gray-600">
            Welcome to NovaDesk! Your workspace account has been created.
          </p>
        </div>

        <div className="flex items-center justify-center p-2 lg:px-4  rounded-lg gap-2  bg-gray-200">
          <img className="w-7" src={loader} alt="loader icon" />
          <p className=" text-sm lg:text-base">
            Redirecting to login page in {time} seconds...
          </p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            className=" flex justify-center w-full items-center gap-2 rounded-lg bg-[#5246E5] text-white hover:bg-[#4338CA] p-2 cursor-pointer"
            onClick={() => {
              navigate("/");
            }}
          >
            Go to login page
            <img className="invert w-5" src={right_arrow} alt="arrow icon" />
          </button>
          <p className="text-gray-500 text-center text-xs lg:text-sm">
            Click button if you are not automatically redirected.
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default SuccessModal;
