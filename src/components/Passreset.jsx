import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z, { optional } from "zod";
import { useNavigate } from "react-router-dom";
import arrow from "../assets/icons/arrow.png"
import key from "../assets/icons/key.png"

const forgotSchema = z.object({
  otp: z.string().trim().min(6, "Otp must be six digit long").max(8),
});

const Forgot = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotSchema),
  });

  const onSubmit = (data) => {
    setError("otp", {
      type: "manual",
      message: "Kindly enter a valid Otp",
    });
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
            <img className="w-5" src={arrow} alt="" />
            Back
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <img
            className="bg-[#534CE8] w-10 lg:w-12 p-2 rounded-2xl"
            src={key}
            alt=""
          />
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
              Enter Otp
            </label>
            <input
              type="text"
              {...register("otp")}
              id="otp"
              placeholder="Please enter your otp"
              className="rounded-lg w-full border-gray-300 border bg-gray-100 p-2 focus:outline-none focus:ring-4 focus:border-[#5246E5] focus:ring-[#5246E5]/10 focus:bg-white duration-200 ease-in-out"
            />
            {errors.otp && (
              <p className="text-red-500"> {errors.otp.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="bg-[#534CE8] rounded-lg p-2 w-full text-white lg:text-lg font-semibold cursor-pointer transition ease-in-out active:scale-95 duration-300"
          >
            Verify Otp
          </button>
        </form>
      </div>
    </div>
  );
};

export default Forgot;
