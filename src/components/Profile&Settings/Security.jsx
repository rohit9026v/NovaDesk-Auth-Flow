import React, { useState } from "react";
import hide from "../../assets/icons/hide.png";
import view from "../../assets/icons/view.png";
import useLocal from "../../hooks/useLocal.jsx";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import useAuth from "../../hooks/useAuth.jsx";

const SecuritySchema = z
  .object({
    currPassword: z
      .string()
      .trim()
      .min(1, { message: "Please enter your current password" }),
    newPassword: z
      .string()
      .trim()
      .min(8, "Minimum 8 characters are required")
      .regex(/[@#$%&*!_\-?]/, "Password must contain a special character"),
    confirmNewPassword: z.string().trim().min(1),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match",
    path: ["confirmNewPassword"],
  })
  .refine((data) => data.currPassword !== data.newPassword, {
    message: "Old and new passwords can't be the same",
    path: ["newPassword"],
  });

const Security = () => {
  const { user } = useAuth();
  const { getLocal, setLocal, removeLocal } = useLocal();
  const [currPassIsVis, setCurrPassIsVis] = useState(false);
  const [newPassIsVis, setNewPassIsVis] = useState(false);
  const [newCnfPassIsVis, setnewCnfPassIsVis] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(SecuritySchema),
    defaultValues: {
      currPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const onSubmit = (data) => {
    if (user?.email) return;
    const userArr = getLocal("novadesk_users") || [];
    let isUpdated = false;

    const updatedUsers = userArr.map((item) => {
      if (item.email === user.email && item.password === data.currPassword) {
        isUpdated = true;
        return { ...item, password: data.currPassword };
      }
      return item;
    });
    if (!isUpdated) {
      setError("currPassword", {
        type: "manual",
        message: "Kindly enter a correct password.",
      });
      return;
    }
    setLocal("novadesk_users", updatedUsers);
    alert("Password updation successful");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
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
                {...register("currPassword")}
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
            {errors.currPassword && (
              <p className="text-red-500">{errors.currPassword.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="flex flex-col gap-1 w-full lg:w-[calc(50%-0.5rem)]">
              <label htmlFor="newPass" className="font-medium">
                New Password
              </label>
              <div className="flex items-center justify-between border border-gray-400 rounded-lg p-2 w-full">
                <input
                  className="flex-1 outline-none"
                  {...register("newPassword")}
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
              {errors.newPassword && (
                <p className="text-red-500">{errors.newPassword.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1 w-full lg:w-[calc(50%-0.5rem)]">
              <label htmlFor="cnfNewPass" className="font-medium">
                Confirm New Password
              </label>
              <div className="flex items-center justify-between border border-gray-400 rounded-lg p-2 w-full">
                <input
                  className="flex-1 outline-none"
                  {...register("confirmNewPassword")}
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
              {errors.confirmNewPassword && (
                <p className="text-red-500">
                  {errors.confirmNewPassword.message}
                </p>
              )}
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
    </form>
  );
};

export default Security;
