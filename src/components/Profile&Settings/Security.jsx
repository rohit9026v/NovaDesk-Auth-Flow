import React, { useState } from "react";
import hide from "../../assets/icons/hide.png";
import view from "../../assets/icons/view.png";

const Security = () => {
  const [currPassIsVis, setCurrPassIsVis] = useState(false);
  const [newPassIsVis, setNewPassIsVis] = useState(false);
  const [newCnfPassIsVis, setnewCnfPassIsVis] = useState(false);

  return (
    <div>
      <div>
        <h2 className="font-semibold text-lg lg:text-xl">Change Password</h2>

        <div className="flex flex-col  gap-4 px-2 py-6">
          <div className="flex flex-col gap-1 w-full lg:w-[calc(50%-0.5rem)]">
            <label htmlFor="currPass" className="font-medium">
              Current Password
            </label>
            <div className="flex items-center justify-between border border-gray-400 rounded-lg p-2 w-full">
              <input
                className="flex-1 outline-none"
                type={currPassIsVis ? "text" : "password"}
                id="currPass"
              />
              <button
                type="button"
                onClick={() => setCurrPassIsVis((prev) => !prev)}
                className="w-5 cursor-pointer transition ease-in-out active:scale-90 duration-100"
              >
                <img
                  className="w-full"
                  src={currPassIsVis ? hide : view}
                  alt=""
                />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="flex flex-col gap-1 w-full lg:w-[calc(50%-0.5rem)]">
              <label htmlFor="newPass" className="font-medium">
                New Password
              </label>
              <div className="flex items-center justify-between border border-gray-400 rounded-lg p-2 w-full">
                <input
                  className="flex-1 outline-none"
                  type={newPassIsVis ? "text" : "password"}
                  id="newPass"
                />
                <button
                  type="button"
                  onClick={() => setNewPassIsVis((prev) => !prev)}
                  className="w-5 cursor-pointer transition ease-in-out active:scale-90 duration-100"
                >
                  <img
                    className="w-full"
                    src={newPassIsVis ? hide : view}
                    alt=""
                  />
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-1 w-full lg:w-[calc(50%-0.5rem)]">
              <label htmlFor="cnfNewPass" className="font-medium">
                Confirm New Password
              </label>
              <div className="flex items-center justify-between border border-gray-400 rounded-lg p-2 w-full">
                <input
                  className="flex-1 outline-none"
                  type={newCnfPassIsVis ? "text" : "password"}
                  id="cnfNewPass"
                />
                <button
                  type="button"
                  onClick={() => setnewCnfPassIsVis((prev) => !prev)}
                  className="w-5 cursor-pointer transition ease-in-out active:scale-90 duration-100"
                >
                  <img
                    className="w-full"
                    src={newCnfPassIsVis ? hide : view}
                    alt=""
                  />
                </button>
              </div>
            </div>
          </div>

          <div>
            <p className="text-gray-600">
              Use at least 8 character with mix of letters and numbers.
            </p>
          </div>

          <div className="flex  gap-4">
            <button
              className="p-2 rounded-lg bg-indigo-500 text-white cursor-pointer hover:bg-indigo-600"
              type="submit"
            >
              {" "}
              Update Password{" "}
            </button>
            <button className="p-2 rounded-lg border border-gray-400 cursor-pointer hover:bg-gray-100">
              {" "}
              Cancel{" "}
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center border-t border-gray-400 justify-between py-6">
        <div>
          <h2 className="font-semibold text-lg lg:text-xl">
            Two-Factor Authentication
          </h2>
          <p className="text-gray-600 text-sm lg:text-base">
            Receive account updates and alerts by email.
          </p>
        </div>
        <div>
          <div>
            <button
              type="button"
              role="switch"
              className=" w-14 cursor-pointer h-8 p-1 rounded-full shrink-0 bg-indigo-500"
            >
              <span className="rounded-full h-6 w-6 bg-white block"> </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Security;
