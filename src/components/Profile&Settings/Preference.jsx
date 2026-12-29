import React, { useState } from "react";
import light from "../../assets/icons/light.png";
import dark from "../../assets/icons/dark.png";
import useLocal from "../../hooks/useLocal.jsx";
import useAuth from "../../hooks/useAuth.jsx";
import { useNavigate } from "react-router-dom";
import useTheme from "../../hooks/useTheme.jsx";

const Preference = () => {
  const { user, setUser } = useAuth();
  const { getLocal, setLocal, removeLocal } = useLocal();
  const [emailNotify, setEmailNotify] = useState(false);
  const { isDark, setIsDark } = useTheme();
  const navigate = useNavigate();

  const handleThemeToggle = () => {
    setIsDark((prev) => !prev);
    setLocal("isDark", isDark);
  };

  const handleDelete = () => {
    const isconfirmed = confirm(
      "Are your sure you want to delete your account this will lead to delete all your data!",
    );
    if (isconfirmed) {
      const userArr = getLocal("novadesk_users") || [];
      const updatedArr = userArr.filter((item) => item.email !== user.email);
      setLocal("novadesk_users", updatedArr);
      removeLocal("savedUser");
      setUser(null);
      navigate("/");
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <h2 className="font-semibold text-lg lg:text-xl">Preferences</h2>
      <div className="flex flex-col justify-evenly flex-1 px-2 ">
        <div className="flex items-center justify-between py-6">
          <div className="flex flex-col">
            <p className="font-medium">Appearance</p>
            <p className="text-gray-600 text-sm lg:text-base">
              Switch between light and dark mode.
            </p>
          </div>
          <div className="flex rounded-lg items-center bg-gray-300 p-1  gap-2">
            <button
              className={`flex flex-col lg:flex-row items-center rounded-lg p-1 gap-1 px-2 cursor-pointer ${isDark ? "bg-transparent" : "bg-white"} `}
              onClick={handleThemeToggle}
            >
              <img className="w-5" src={light} alt="" />
              Light
            </button>
            <button
              className={`flex flex-col lg:flex-row items-center rounded-lg p-1 gap-1 px-2 cursor-pointer ${isDark ? "bg-white" : "bg-transparent"} `}
              onClick={handleThemeToggle}
            >
              <img className="w-5" src={dark} alt="" />
              Dark
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between border-t py-6  border-gray-400">
          <div className="flex flex-col">
            <p className="font-medium">Email Notifications</p>
            <p className="text-gray-600 text-sm lg:text-base">
              Receive account updates and alerts by email.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => {
                setEmailNotify((prev) => !prev);
                handleToggle();
              }}
              role="switch"
              className={`w-14 cursor-pointer h-8 p-1 rounded-full shrink-0 bg-indigo-500`}
            >
              <span
                className={`rounded-full h-6 w-6 bg-white block ${emailNotify ? "translate-x-6" : "translate-x-0"}`}
              >
                {" "}
              </span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between border-t py-6 border-gray-400">
          <div className="flex flex-col">
            <p className="font-medium">Language</p>
            <p className="text-gray-600 text-sm lg:text-base">
              Choose your preferred display language.(Under Devlopment)
            </p>
          </div>
          <div className=" border border-gray-400 rounded-lg py-1 px-2">
            <select
              name="language"
              id="lang"
              disabled={true}
              className={`outline-none cursor-not-allowed opacity-50`}
            >
              <option value="English">English</option>
              <option value="English">Hindi</option>
              <option value="English">Spanish</option>
              <option value="English">Chinese</option>
              <option value="English">Russian</option>
              <option value="English">Japanese</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between border-t py-6 border-gray-400">
          <div className="flex flex-col transition">
            <p className="font-medium text-red-500">Delete Account</p>
            <p className="text-gray-600 text-sm lg:text-base">
              Permanently delete your account and data.
            </p>
          </div>
          <div className="flex rounded-lg items-center p-1 gap-2">
            <button
              type="button"
              className="flex items-center border-red-500 border-2 outline-none cursor-pointer rounded-lg p-1 gap-1 px-2  hover:bg-red-500 hover:text-white"
              onClick={handleDelete}
            >
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preference;
