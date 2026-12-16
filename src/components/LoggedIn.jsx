import React from "react";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import useLocal from "../hooks/useLocal";
import bg from "../assets/icons/bg.png"
import doc from "../assets/icons/doc.png"
import thunder from "../assets/icons/thunder.png"
import correct from "../assets/icons/correct.png"
import user from "../assets/icons/user.png"
import email from "../assets/icons/email.png"
import multiuser from "../assets/icons/multiuser.png"
import tick from "../assets/icons/tick.png"
import logout from "../assets/icons/logout.png"
import play from "../assets/icons/play.png"
import lock from "../assets/icons/lock.png"
import sheild from "../assets/icons/sheild.png"


const LoggedIn = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const { clearLocal } = useLocal();

  return (
    <div className="flex flex-col w-screen min-h-screen">
      <div className="flex justify-between items-center border-b text-white border-[#2A275A] px-4 py-2 bg-[#131136]">
        <div className="flex gap-2 items-center">
          <img
            className="border rounded-xl p-1 bg-gray-800 h-7"
            src={thunder}
            alt="logo"
          />
          <h3 className="font-bold text-xl">NovaDesk</h3>
        </div>
        <div className="flex gap-4">
          <div className="w-10 h-10 bg-[#E0E7FF] text-[#1E1B4B] rounded-full cursor-pointer transition ease-in-out active:scale-95 border flex items-center justify-center overflow-hidden">
            RV
          </div>
          <button
            type="button"
            onClick={() => {
              setUser(null);
              clearLocal("savedUser");
              navigate("/");
            }}
            className="rounded-xl border text-[#FFFFFF] border-white py-0.5 px-3 cursor-pointer active:scale-95 transition duration-200 ease-in-out"
          >
            Log out
          </button>
        </div>
      </div>

      <div className="flex flex-col bg-[#F9FAFB] flex-1">
        <div className="h-72 overflow-hidden ">
          <img
            className="w-full h-full object-cover"
            src={bg}
            alt=""
          />
        </div>

        <div className="flex flex-col items-center -mt-55 z-10 text-white gap-8">
          <div className="rounded-2xl bg-emerald-100 p-1 px-4 flex items-center justify-center gap-1">
            <img className="w-6" src={correct} alt="" />
            <p className="text-emerald-700">Active Session</p>
          </div>

          <div className="flex flex-col gap-1 items-center justify-center">
            <h1 className="text-4xl font-bold">
              Welcome back,{user.userName}!
            </h1>
            <p className="text-[#A5B4FC] text-lg">
              You are successfully logged in to your NovaDesk workspace.
            </p>
          </div>

          <div className="flex gap-4 text-black">
            <div className="flex flex-col  rounded-2xl p-4 gap-4 border-2 border-[#E5E7EB] bg-[#FFFFFF] w-92">
              <div>
                <h2 className="text-2xl font-semibold">Account Overview</h2>
              </div>

              <div className=" flex flex-col gap-5 font-medium">
                <div className="flex justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      className="w-6"
                      src={user}
                      alt=""
                    />
                    <h3>Account Name:</h3>
                  </div>
                  <div>
                    <p>{user.userName}</p>
                  </div>
                </div>

                <div className="flex justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      className="w-6"
                      src={email}
                      alt=""
                    />
                    <h3>Email:</h3>
                  </div>
                  <div>
                    <p>{user.email}</p>
                  </div>
                </div>

                <div className="flex justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      className="w-6"
                      src={doc}
                      alt=""
                    />
                    <h3>Workspace Plan:</h3>
                  </div>
                  <div>
                    <p>14-Day Free Trial</p>
                  </div>
                </div>

                <div className="flex justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      className="w-6"
                      src={multiuser}
                      alt=""
                    />
                    <h3>Role:</h3>
                  </div>
                  <div>
                    <p>Member</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col  rounded-2xl p-4 gap-4 border-2 border-[#E5E7EB] bg-[#FFFFFF] w-92">
              <div>
                <h2 className="text-2xl font-semibold">Session Security</h2>
              </div>

              <div className=" flex flex-col gap-3 font-medium">
                <div className="flex justify-between items-center">
                  <div>
                    <h3>Status:</h3>
                  </div>
                  <div className="flex gap-1 items-center">
                    <p className="p-1 rounded-2xl bg-green-100 text-green-700 px-3">
                      Authenticated
                    </p>
                    <img
                      className="h-7"
                      src={tick}
                      alt=""
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <h3>Verification:</h3>
                  </div>
                  <div className="flex gap-1 items-center">
                    <p className="p-1 rounded-2xl bg-green-100 text-green-700 px-3">
                      Email Verified
                    </p>
                    <img
                      className="h-7"
                      src={sheild}
                      alt=""
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <h3>Login Method:</h3>
                  </div>
                  <div className="flex gap-1 items-center">
                    <p className="p-1 rounded-2xl bg-indigo-100 text-indigo-800 px-3">
                      Password
                    </p>
                    <img
                      className="h-7"
                      src={lock}
                      alt=""
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <h3>Session:</h3>
                  </div>
                  <div className="flex gap-1 items-center">
                    <p className="p-1 rounded-2xl bg-green-100 text-green-700 px-3">
                      Active
                    </p>
                    <img
                      className="h-7"
                      src={play}
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={() => {
                setUser(null);
                clearLocal("savedUser");
                navigate("/");
              }}
              className="flex gap-1 items-center bg-[#5246E5] p-4 rounded-2xl text-lg cursor-pointer transition ease-in-out duration-200 hover:bg-[#4338CA] active:scale-95 font-semibold"
            >
              Log out of NovaDesk
              <img
                className="h-6 invert "
                src={logout}
                alt=""
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoggedIn;
