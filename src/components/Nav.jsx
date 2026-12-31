import React, { useEffect, useRef, useState } from "react";
import useAuth from "../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";
import useLocal from "../hooks/useLocal";
import thunder from "../assets/icons/thunder.png";
import userIcon from "../assets/icons/user.png";
import logout from "../assets/icons/logout.png";
import sheild from "../assets/icons/sheild.png";
import setting from "../assets/icons/setting.png";
import light from "../assets/icons/light.png";
import dark from "../assets/icons/dark.png";
import bell from "../assets/icons/bell.png";
import user1 from "../assets/icons/user3.jpeg";
import NotificationModal from "./NotificationModal";
import useTheme from "../hooks/useTheme";

const Nav = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const { setLocal, getLocal, removeLocal } = useLocal();
  const { isDark, setIsDark } = useTheme();
  const [isDDOpen, setIsDDOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const DropRef = useRef(null);
  const NotificationRef = useRef(null);

  const handleLogout = () => {
    setUser(null);
    removeLocal("savedUser");
    navigate("/");
  };

  useEffect(() => {
    if (!isDDOpen && !isNotifOpen) return;

    const handleClick = (e) => {
      if (!DropRef.current?.contains(e.target)) {
        setIsDDOpen(false);
      }
      if (!NotificationRef.current?.contains(e.target)) {
        setIsNotifOpen(false);
      }
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [isDDOpen, isNotifOpen]);

  return (
    <div className="flex flex-col w-screen">
      <div className="flex justify-between w-full items-center border-b text-white border-[#2A275A] px-4 py-2 bg-[#131136]  text-base lg:text-xl">
        <div className="flex gap-2 items-center">
          <img
            className="border rounded-xl p-1 bg-gray-800 h-7"
            src={thunder}
            alt="logo"
          />
          <h3 className="font-bold">NovaDesk</h3>
        </div>
        <div className="flex items-center gap-4">
          <div>
            <button
              type="button"
              className="w-5 lg:w-6  pt-1 cursor-pointer"
              onClick={() => {
                setIsDark((prev) => !prev);
                setLocal("isDark", isDark);
              }}
            >
              <img
                className="w-full invert"
                src={isDark ? dark : light}
                alt=""
              />
            </button>
          </div>

          <div ref={NotificationRef}>
            <button
              type="button"
              onClick={() => {
                setIsNotifOpen((prev) => !prev);
              }}
              className="cursor-pointer w-5 lg:w-6 pt-1"
            >
              <img className="invert w-full" src={bell} alt="Bell-icon" />
            </button>
          </div>

          <div ref={DropRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setIsDDOpen((prev) => !prev);
              }}
              className="w-7 h-7 lg:w-8 lg:h-8 p-1 bg-[#E0E7FF] focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none  overflow-hidden cursor-pointer transition ease-in-out active:scale-95 duration-100 rounded-full  border flex items-center justify-center"
              aria-label="profile-button"
            >
              <img
                className="w-full h-full object-cover"
                src={userIcon}
                alt="user-icon"
              />
            </button>

            {isDDOpen && (
              <div className="absolute right-0 top-full mt-1  z-100 flex flex-col items-start border rounded-xl shadow-lg bg-white text-black text-xs lg:text-sm">
                <div className="flex items-center justify-center p-3 border-b-2 border-gray-400 gap-2">
                  <div className="h-8 w-8 lg:h-12 lg:w-12 overflow-hidden rounded-full">
                    <img className="object-cover" src={user1} alt="userIcon" />
                  </div>

                  <div>
                    <h3 className="font-semibold">{user.fullName}</h3>
                    <p className="text-gray-600 whitespace-pre-wrap text-xs lg:text-sm">
                      {user.email}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-center w-full  p-2 px-3 gap-2 lg:gap-3 border-b-2 border-gray-400 ">
                  <Link
                    className="flex gap-2 lg:gap-3 outline-none w-full"
                    onClick={() => {
                      setIsDDOpen(false);
                    }}
                    to="/settings/profile"
                  >
                    <img className="w-4 lg:w-6" src={userIcon} alt="" />
                    My Profile
                  </Link>
                  <Link
                    className=" flex gap-2 lg:gap-3 outline-none w-full"
                    onClick={() => {
                      setIsDDOpen(false);
                    }}
                    to="/settings/preference"
                  >
                    <img className="w-4 lg:w-6" src={setting} alt="" />
                    Acc Setting
                  </Link>
                  <Link
                    className=" flex gap-2 lg:gap-3 outline-none w-full"
                    onClick={() => {
                      setIsDDOpen(false);
                    }}
                    to="/settings/security"
                  >
                    <img className="h-4 lg:h-6" src={sheild} alt="" />
                    Security & Password
                  </Link>
                </div>

                <div className="flex items-center justify-center w-full p-3">
                  <button
                    className="flex cursor-pointer text-red-500 gap-2 lg:gap-3 w-full"
                    type="button"
                    onClick={handleLogout}
                  >
                    <img className="w-4 lg:w-6" src={logout} alt="logout" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        {isNotifOpen && (
          <NotificationModal
            onClose={() => {
              setIsNotifOpen(false);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default Nav;
