import React from "react";
import user1 from "../../assets/icons/user3.jpeg";
import camera from "../../assets/icons/camera.png";
import upload from "../../assets/icons/upload.png";
import useLocal from "../../hooks/useLocal.jsx";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import useAuth from "../../hooks/useAuth.jsx";

const ProfileSchema = z.object({
  fullName: z.string().trim(),
  userName: z.string().trim(),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email format"),
  phone: z
    .string()
    .trim()
    .min(10, "Kindly enter a valid phone number")
    .max(10, "Enter phone number without prefix"),
});

const Profile = () => {
  const { getLocal, setLocal } = useLocal();
  const { user, setUser } = useAuth();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ProfileSchema),
    defaultValues: {
      fullName: "",
      userName: "",
      email: "",
      phone: "",
    },
  });

  const handleImageChange = (e) => {
    console.log(e);
  };

  const handleRemove = () => {
    console.log("remove working");
  };

  const onSubmit = (data) => {
    const isConfirmed = confirm(
      "Are you sure you want to update your details?",
    );

    if (isConfirmed) {
      const userArr = getLocal("novadesk_users");
      const updatedArr = userArr.map((item) => {
        if (item.email === user.email) {
          return {
            ...item,
            fullName: data.fullName,
            userName: data.userName,
            email: data.email,
            phone: data.phone,
          };
        }
        return item;
      });
      setLocal("novadesk_users", updatedArr);
      setLocal("savedUser", {
        fullName: data.fullName,
        userName: data.userName,
        email: data.email,
        phone: data.phone,
      });
      setUser({
        fullName: data.fullName,
        userName: data.userName,
        email: data.email,
        phone: data.phone,
      });
      reset();
    }
  };

  return (
    <form className="flex flex-col" action="" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex gap-4 lg:gap-6 items-center border-b-2 pb-6 border-gray-400">
        <div className="flex items-baseline -space-x-7">
          <div className="rounded-full overflow-hidden w-20 h-20 lg:w-24 lg:h-24">
            <img
              className="w-full object-cover"
              src={user1}
              alt="profile-photo"
            />
          </div>
          <div className="rounded-full  bg-white z-10 p-1 w-8 h-8 shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
            <img src={camera} alt="camera-icon" />
          </div>
        </div>

        <div className="flex gap-1 flex-col ">
          <h2 className="font-semibold lg:text-lg">Profile Photo</h2>
          <p className="text-gray-600">JPG,PNG or WebP. Max size 2 MB.</p>
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex items-center justify-center border border-gray-400 rounded-lg p-1 lg:p-2 cursor-pointer">
              <label
                className="flex gap-0.5 cursor-pointer"
                htmlFor="profile-photo"
              >
                <img
                  className="w-6 cursor-pointer"
                  src={upload}
                  alt="uploadIcon"
                />
                Upload Photo
              </label>
              <input
                type="file"
                id="profile-photo"
                accept="image/png, image/jpeg, image/webp"
                className="hidden"
                onChange={(e) => {
                  handleImageChange(e);
                }}
              />
            </div>

            <button
              type="button"
              onClick={handleRemove}
              className="text-red-500 cursor-pointer"
            >
              Remove
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col pt-6 gap-4">
        <div>
          <h2 className="font-semibold lg:text-lg">Personal Information</h2>
        </div>
        <div className="flex flex-col lg:flex-row lg:flex-wrap gap-4">
          <div className="flex flex-col gap-1 w-full lg:w-[calc(50%-0.5rem)]">
            <label htmlFor="name">Full Name</label>
            <input
              className="border border-gray-400 rounded-lg p-2 w-full"
              {...register("fullName")}
              placeholder={user.userName || ""}
              type="text"
              id="name"
            />
            {errors.fullName && (
              <p className="text-red-500">{errors.fullName.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1 w-full lg:w-[calc(50%-0.5rem)]">
            <label htmlFor="name">Username</label>
            <input
              className="border border-gray-400 rounded-lg p-2 w-full"
              {...register("userName")}
              placeholder={user.userName || "please enter a unique userName"}
              type="text"
              id="name"
            />
            {errors.userName && (
              <p className="text-red-500">{errors.userName.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1 w-full lg:w-[calc(50%-0.5rem)]">
            <label htmlFor="name">Email Address</label>
            <input
              className="border border-gray-400 rounded-lg p-2 w-full"
              {...register("email")}
              placeholder={user.email || ""}
              type="text"
              id="name"
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1 w-full lg:w-[calc(50%-0.5rem)]">
            <label htmlFor="name">Phone Number</label>
            <input
              className="border border-gray-400 rounded-lg p-2 w-full"
              {...register("phone")}
              placeholder={user.phone || "enter your phone number"}
              type="text"
              id="name"
            />
            {errors.phone && (
              <p className="text-red-500">{errors.phone.message}</p>
            )}
          </div>
          <div className="flex gap-4">
            <button
              className="p-2 rounded-lg bg-indigo-500 text-white cursor-pointer hover:bg-indigo-600"
              type="submit"
            >
              {" "}
              Save Changes{" "}
            </button>
            <button
              className="p-2 rounded-lg border border-gray-400 cursor-pointer hover:bg-gray-100"
              type="button"
              onClick={() => {
                reset();
              }}
            >
              Cancel{" "}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Profile;
