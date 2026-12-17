import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import z, { optional } from "zod";
import view from "../assets/icons/view.png";
import hide from "../assets/icons/hide.png";
import useLocal from "../hooks/useLocal";
import useAuthAction from "../hooks/useAuthAction";
import google from "../assets/icons/google.png";
import facebook from "../assets/icons/facebook.png";
import github from "../assets/icons/github.png";

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email format"),
  password: z.string().trim().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});

const Login = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { login } = useAuthAction();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data) => {
    login(data);
  };

  return (
    <div className="flex min-h-screen flex-col items-center p-4 lg:p-8 2xl:p-10 gap-8 text-sm lg:text-base 2xl:text-lg">

      <div className="flex flex-col bg-green-400  lg:bg-blue-400 2xl:bg-amber-700">
        <h1 className="text-xl lg:text-3xl 2xl:text-4xl font-semibold">Welcome back</h1>
        <div className="flex gap-1  xl:bg-amber-200 font-normal">
          <p className="text-gray-500 ">Don't have an account?</p>
          <Link to="/signup" className="text-blue-900 font-bold">
            Sign up
          </Link>
        </div>
      </div>

      <form
        action=""
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col flex-1 w-full bg-green-400 py-10 px-8 lg:px-16 2xl:px-24 gap-2 "
      >
        <div className="flex flex-col gap-8  2xl:gap-12">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="font-semibold ">
              Email address
            </label>
            <input
              type="text"
              id="email"
              className="rounded-lg w-full  border-gray-300 border bg-gray-100 p-2 focus:outline-none focus:ring-4 focus:border-[#5246E5] focus:ring-[#5246E5]/10 focus:bg-white duration-200 ease-in-out"
              placeholder="john@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-red-500"> {errors.email.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center">
              <label htmlFor="password" className="font-semibold">
                Password
              </label>
              <Link
                to="/forgot"
                className="text-blue-900 font-bold text-sm cursor-pointer"
              >
                Forgot password?
              </Link>
            </div>
            <div className=" flex rounded-lg p-2 w-full border-gray-300 border justify-between items-center bg-gray-100 focus:outline-none focus:ring-4 focus:border-[#5246E5] focus:ring-[#5246E5]/10 focus:bg-white duration-200 ease-in-out">
              <input
                type={isVisible ? "text" : "password"}
                className=" flex-1 outline-0"
                id="pasword"
                placeholder="Enter your password"
                {...register("password")}
              />
              <button
                type="button"
                className="w-5 cursor-pointer transition ease-in-out active:scale-90 overflow-hidden duration-150"
                onClick={() => {
                  setIsVisible((prev) => !prev);
                }}
              >
                <img
                  className="w-full"
                  src={isVisible ? hide : view}
                  alt="password show option"
                />
              </button>
            </div>

            {errors.password && (
              <p className="text-red-500"> {errors.password.message}</p>
            )}
          </div>
          <div className="flex items-center gap-1 cursor-pointer">
            <input
              type="checkbox"
              id="rememberMe"
              {...register("rememberMe")}
            />
            <label className="cursor-pointer" htmlFor="rememberMe">
              Remember me
            </label>
          </div>

          <div>
            <button
              type="submit"
              className="bg-[#534CE8] rounded-lg p-2 w-full text-white text-lg font-semibold cursor-pointer transition ease-in-out active:scale-95 duration-300"
            >
              Log in
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="border-t flex-1 border-gray-200"></div>
          <span className="text-gray-500">Or continue with</span>
          <div className="border-t flex-1 border-gray-200"></div>
        </div>

        <div className="flex gap-8 justify-center items-center">
          <button
            type="button"
            className="border border-gray-400 rounded-full p-1 w-10 flex cursor-pointer transition ease-in-out active:scale-95 duration-200"
            onClick={() => {
              navigate("/socialLogin", {
                state: {
                  from: "google",
                  type: "logIn",
                },
              });
            }}
          >
            <img src={google} alt="" />
          </button>
          <button
            type="button"
            className="border border-gray-400 rounded-full p-1 w-10 flex cursor-pointer transition ease-in-out active:scale-95 duration-200"
            onClick={() => {
              navigate("/socialLogin", {
                state: {
                  from: "facebook",
                  type: "logIn",
                },
              });
            }}
          >
            <img src={facebook} alt="" />
          </button>
          <button
            type="button"
            className="border border-gray-400 rounded-full p-1 h-10 w-10 flex cursor-pointer transition ease-in-out active:scale-95 duration-200"
            onClick={() => {
              navigate("/socialLogin", {
                state: {
                  from: "github",
                  type: "logIn",
                },
              });
            }}
          >
            <img src={github} alt="" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
