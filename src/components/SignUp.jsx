import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import view from "../assets/icons/view.png";
import hide from "../assets/icons/hide.png";
import useAuthAction from "../hooks/useAuthAction";
import google from "../assets/icons/google.png";
import facebook from "../assets/icons/facebook.png";
import github from "../assets/icons/github.png";
import { createPortal } from "react-dom";
import SuccessModal from "./SuccessModal";

const signUpSchema = z
  .object({
    fullName: z.string().trim().min(3, "Min 3 characers are required"),
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Invalid email format"),
    password: z
      .string()
      .trim()
      .min(8, "Minimum 8 characters are required")
      .regex(/[@#$%&*!_\-?]/, "Password must contain a special Character"),
    confirmPassword: z.string().trim(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password does not match",
    path: ["confirmPassword"],
  });

const SignUp = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);
  const [isSucess, setIsSucess] = useState(false);
  const { signUp } = useAuthAction();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = (data) => {
    if (signUp(data)) {
      reset();
      setIsSucess(true);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center p-4 lg:p-4 gap-6 text-sm lg:text-base 2xl:text-lg">
      <div className="flex w-full flex-col px-4 lg:px-16 2xl:px-24">
        <h1 className="text-xl lg:text-3xl 2xl:text-4xl font-semibold">
          Create an account
        </h1>
        <div className="flex gap-1">
          <p className="text-gray-500 text-xs">Already have an account?</p>
          <Link to="/" className="text-blue-900 font-bold text-xs">
            Log in
          </Link>
        </div>
      </div>

      <form
        className="flex flex-col w-full gap-3 text-sm py-2 px-4 lg:px-16 2xl:px-24"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="fullName" className="font-semibold ">
            Full Name
          </label>
          <input
            className="rounded-lg w-full border-gray-300 border bg-gray-100 p-2 focus:outline-none focus:ring-4 focus:border-[#5246E5] focus:ring-[#5246E5]/10 focus:bg-white duration-200 ease-in-out"
            id="fullName"
            placeholder="John Doe"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="text-red-500">{errors.fullName.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="font-semibold ">
            Email address
          </label>
          <input
            className="rounded-lg w-full border-gray-300 border bg-gray-100 p-2 focus:outline-none focus:ring-4 focus:border-[#5246E5] focus:ring-[#5246E5]/10 focus:bg-white duration-200 ease-in-out"
            id="email"
            placeholder="john@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="font-semibold ">
            Password
          </label>
          <div className="flex rounded-lg w-full border-gray-300 border bg-gray-100 p-2 focus:outline-none focus:ring-4 focus:border-[#5246E5] focus:ring-[#5246E5]/10 focus:bg-white duration-200 ease-in-out">
            <input
              type={isVisible ? "text" : "password"}
              id="password"
              className="outline-none flex-1"
              placeholder="8+ charachers"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setIsVisible((prev) => !prev)}
              className="w-5 cursor-pointer transition ease-in-out active:scale-90 duration-100"
            >
              <img className="w-full" src={isVisible ? hide : view} alt="" />
            </button>
          </div>

          {errors.password && (
            <p className="text-red-500">{errors.password.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="confirmPass" className="font-semibold ">
            Confirm Password
          </label>
          <div className=" flex rounded-lg w-full border-gray-300 border bg-gray-100 p-2 focus:outline-none focus:ring-4 focus:border-[#5246E5] focus:ring-[#5246E5]/10 focus:bg-white duration-200 ease-in-out">
            <input
              className="flex-1 outline-none"
              type={isConfirmVisible ? "text" : "password"}
              id="confirmPass"
              placeholder="confirm your password"
              {...register("confirmPassword")}
            />
            <button
              type="button"
              onClick={() => setIsConfirmVisible((prev) => !prev)}
              className="w-5 cursor-pointer transition ease-in-out active:scale-90 duration-100"
            >
              <img
                className="w-full"
                src={isConfirmVisible ? hide : view}
                alt=""
              />
            </button>
          </div>

          {errors.confirmPassword && (
            <p className="text-red-500">{errors.confirmPassword.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="bg-[#534CE8] rounded-lg p-2 text-white font-semibold cursor-pointer transition ease-in-out active:scale-95 duration-300"
        >
          Create Account
        </button>

        <div className="flex items-center gap-2">
          <div className="border-t flex-1 border-gray-200"></div>
          <span className="text-gray-500">Or continue with</span>
          <div className="border-t flex-1 border-gray-200"></div>
        </div>

        <div className="flex flex-col items-center gap-y-2 lg:gap-y-4 2xl:gap-y-5 px-4 lg:px-12">
          <button
            type="button"
            onClick={() => {
              navigate("/socialLogin", {
                state: {
                  from: "google",
                  type: "signUp",
                },
              });
            }}
            className="border border-gray-400 text-xs text-gray-600 w-full rounded-lg flex items-center justify-center font-semibold p-2 gap-2 cursor-pointer transition ease-in-out active:scale-95 duration-300"
          >
            <img className=" w-5" src={google} alt="" />
            Continue with Google
          </button>
          <button
            type="button"
            onClick={() => {
              navigate("/socialLogin", {
                state: {
                  from: "facebook",
                  type: "signUp",
                },
              });
            }}
            className="border border-gray-400 text-xs text-gray-600 w-full rounded-lg flex items-center justify-center font-semibold p-2 gap-2 cursor-pointer transition ease-in-out active:scale-95 duration-300"
          >
            <img className=" w-5" src={facebook} alt="" />
            Continue with Facebook
          </button>
          <button
            type="button"
            onClick={() => {
              navigate("/socialLogin", {
                state: {
                  from: "github",
                  type: "signUp",
                },
              });
            }}
            className="border border-gray-400 text-xs text-gray-600 w-full rounded-lg flex items-center justify-center font-semibold p-2 gap-2 cursor-pointer transition ease-in-out active:scale-95 duration-200"
          >
            <img className=" w-5" src={github} alt="" />
            Continue with GitHub
          </button>
        </div>
      </form>
      <div>
        <p className="text-xs lg:text-sm 2xl:text-md text-black-600">
          By Creating an account, you agree to our{" "}
          <Link
            target="_blank"
            to="/terms&services"
            className="text-blue-900 font-semibold cursor-pointer"
          >
            {" "}
            Terms of Services{" "}
          </Link>{" "}
          and{" "}
          <Link
            target="_blank"
            to="/privacyPolicy"
            className="text-blue-900 font-semibold cursor-pointer"
          >
            {" "}
            Privacy Policy
          </Link>
        </p>
      </div>

      {isSucess && <SuccessModal />}
    </div>
  );
};

export default SignUp;
