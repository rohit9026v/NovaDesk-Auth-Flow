import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { useNavigate } from "react-router-dom";
import useLocal from "../hooks/useLocal";
import arrow from "../assets/icons/arrow.png";
import key from "../assets/icons/key.png";

const forgotSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email format"),
});

const Forgot = () => {
  const navigate = useNavigate();
  const { getLocal } = useLocal();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotSchema),
  });

  const onSubmit = ({ email }) => {
    const usersArr = getLocal("novadesk_users") || [];
    const existed = usersArr.find((item) => item.email === email);
    if (existed) {
      navigate("/reset");
    } else {
      setError("email", {
        type: "manual",
        message: "Email is not registered",
      });
    }
  };

  return (
    <div className="flex justify-center py-8 px-8 lg:px-16 2xl:px-28 min-h-screen">
      <div className="flex flex-col gap-12 lg:gap-18">
        <div>
          <button
            type="button"
            onClick={() => {
              navigate(-1);
            }}
            className="flex items-center font-semibold cursor-pointer text-sm lg:text-base"
          >
            <img className="w-5 lg:w-7" src={arrow} alt="" />
            Back to log in
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <img className="bg-[#534CE8] w-10 lg:w-12 p-2 rounded-2xl" src={key} alt="" />
          <h1 className="text-xl lg:text-3xl 2xl:text-4xl font-semibold">Forgot password?</h1>
          <p className="lg:text-lg">
            No worries, we'll send you reset instructions to your
            registered email address.
          </p>
        </div>

        <form
          action=""
          className="flex flex-col justify-start gap-4"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex flex-col justify-start gap-4">
            <label htmlFor="email" className="font-semibold lg:text-lg">
              Email address
            </label>
            <input
              type="text"
              {...register("email")}
              id="email"
              placeholder="john@example.com"
              className="rounded-lg w-full border-gray-300 border bg-gray-100 p-2 focus:outline-none focus:ring-4 focus:border-[#5246E5] focus:ring-[#5246E5]/10 focus:bg-white duration-200 ease-in-out"
            />
            {errors.email && (
              <p className="text-red-500"> {errors.email.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="bg-[#534CE8] rounded-lg p-2 w-full text-white lg:text-lg font-semibold cursor-pointer transition ease-in-out active:scale-95 duration-300"
          >
            Send reset link
          </button>
        </form>
      </div>
    </div>
  );
};

export default Forgot;
