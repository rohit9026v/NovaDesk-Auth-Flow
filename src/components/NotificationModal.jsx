import React, { useEffect, useState } from "react";
import bell from "../assets/icons/bold_bell.png";
import tick from "../assets/icons/tick1.png";
import { createPortal } from "react-dom";

const NotificationModal = (onClose) => {
  return createPortal(
    <div className="flex items-center justify-center w-full min-h-screen p-2 px-4 lg:px-8 backdrop-blur-xs bg-black/40 fixed inset-0 z-50">
      <div className="flex flex-col justify-between items-center bg-white w-full max-w-sm lg:max-w-md 2xl:max-w-lg min-h-96 lg:min-h-112 2xl:min-h-124  border border-gray-200 rounded-xl gap-4 p-6 ">
        <div className="flex items-center justify-center bg-emerald-50 p-1.5 w-18 h-18 lg:w-20 lg:h-20  rounded-full">
          <div className="flex items-center justify-center bg-emerald-200 p-1.5  rounded-full">
            <div className="flex items-center justify-center bg-emerald-400 p-1.5 rounded-full">
              <div className="flex items-center justify-center bg-emerald-500 rounded-full p-1.5">
                <img
                  className="invert object-contain"
                  src={bell}
                  alt="success icon"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-xl lg:text-2xl font-semibold">
            No New Notifications
          </h1>
          <p className="text-gray-600">
            You're all caught up! New alerts, workspace updates, and messages
            will appear here when they arrive.
          </p>
        </div>

        <div className="flex items-center justify-center p-2  gap-2 text-emerald-600 rounded-2xl bg-emerald-100">
          <img className="w-5" src={tick} alt="loader icon" />
          <p className=" text-sm lg:text-base">All caught up</p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            className=" flex justify-center w-full items-center gap-2 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 p-2 cursor-pointer"
            onClick={onClose}
          >
            Got It
          </button>
          <p className="text-gray-500 text-center text-xs lg:text-sm">
            Click outside or close button to close
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default NotificationModal;
