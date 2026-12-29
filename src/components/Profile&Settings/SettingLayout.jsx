import React from "react";
import useAuth from "../../hooks/useAuth";
import arrow from "../../assets/icons/arrow.png";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import logout from "../../assets/icons/logout.png";
import sheild from "../../assets/icons/sheild.png";
import userIcon from "../../assets/icons/user.png";
import setting from "../..//assets/icons/setting.png";
import useLocal from "../../hooks/useLocal";

const SettingLayout = () => {
  const { user, setUser } = useAuth();
  const {removeLocal} = useLocal();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    removeLocal("savedUser");
    navigate("/");
  };

  return (
    <div className="flex flex-col gap-6 p-6 py-2 lg:px-14 bg-gray-50 w-full">
      <div className="flex flex-col gap-4 lg:gap-6">
        <button
          type="button"
          onClick={() => {
            navigate("/plans");
          }}
          className="flex items-center gap-1 cursor-pointer"
        >
          <img className="h-5" src={arrow} alt="" />
          <p className="text-gray-600">Back To Dashboard</p>
        </button>
        <div>
          <h1 className="text-xl lg:text-3xl 2xl:text-4xl font-semibold">
            My Profile
          </h1>
          <p className="text-gray-500 text-sm lg:text-base">
            Manage your personal info and profile photo.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row flex-1 gap-4 lg:gap-8">
        <div>
          <div>
            <div className="flex flex-col justify-center w-full p-2 px-3 pb-4 lg:pb-6 gap-3 lg:gap-6 text-gray-600  border-b-2 border-gray-400 ">
              <NavLink
                className={({ isActive }) =>
                  `flex justify-start items-center gap-2 lg:gap-3 outline-none w-full py-2 px-4 ${isActive ? "border-l-3 rounded-lg rounded-l-none outline-none bg-indigo-100 text-[#5246E5] border-[#5246E5]" : ""}`
                }
                to="/settings/profile"
              >
                <img className="w-5 lg:w-6" src={userIcon} alt="" />
                My Profile
              </NavLink>
              <NavLink
                className={({ isActive }) =>
                  `flex items-center gap-2 lg:gap-3 outline-none w-full py-2 px-4 ${isActive ? "border-l-3 rounded-lg rounded-l-none outline-none bg-indigo-100 text-[#5246E5] border-[#5246E5]" : ""}`
                }
                to="/settings/preference"
              >
                <img className="w-5 lg:w-6" src={setting} alt="" />
                Acc Setting
              </NavLink>
              <NavLink
                className={({ isActive }) =>
                  `flex items-center gap-2 lg:gap-3 outline-none w-full py-2 px-4 ${isActive ? "border-l-3 rounded-lg rounded-l-none outline-none bg-indigo-100 text-[#5246E5] border-[#5246E5]" : ""}`
                }
                to="/settings/security"
              >
                <img className="h-5 lg:h-6" src={sheild} alt="" />
                Security & Password
              </NavLink>
            </div>

            <div className="flex items-center justify-center w-full p-3 lg:py-6">
              <button
                className="flex cursor-pointer text-red-500 gap-2 lg:gap-3 w-full"
                type="button"
                onClick={handleLogout}
              >
                <img className="w-5 lg:w-6" src={logout} alt="logout" />
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border p-6 flex-1 border-gray-400">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default SettingLayout;
