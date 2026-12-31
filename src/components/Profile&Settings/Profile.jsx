import React, { useState } from "react";
import defAvatar from "../../assets/icons/defAvatar.png";
import view from "../../assets/icons/full.png";
import upload from "../../assets/icons/upload.png";
import useLocal from "../../hooks/useLocal.jsx";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import useAuth from "../../hooks/useAuth.jsx";

const ProfileSchema = z.object({
  avatar: z.preprocess(
    (value) =>
      value instanceof FileList ? (value.item(0) ?? undefined) : value,
    z
      .instanceof(File)
      .refine(
        (file) => ["image/jpeg", "image/png", "image/webp"].includes(file.type),
        "Only JPG, PNG and WebP images are allowed",
      )
      .refine(
        (file) => file.size <= 512000,
        "Image must be less than or equal to 512KBs",
      )
      .optional(),
  ),
  fullName: z.string().trim().optional(),
  userName: z.string().trim().optional(),
  email: z.preprocess(
    (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
    z.string().trim().email("Invalid email format").optional(),
  ),
  phone: z
    .string()
    .trim()
    .max(10, "Please enter number without prefix")
    .optional()
    .refine(
      (values) => !values || /^\d{10}$/.test(values),
      "Please enter a valid phone number",
    ),
});

const Profile = () => {
  const { getLocal, setLocal } = useLocal();
  const { user, setUser } = useAuth();
  const [imageURL, setImageURL] = useState(user.avatar || defAvatar);

  const {
    register,
    handleSubmit,
    setError,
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

  const handleAvatarUpdate = (e) => {
    const avatar = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      setImageURL(reader.result);
    };
    reader.readAsDataURL(avatar);
  };

  const handleRemove = () => {
    setImageURL(defAvatar);
  };

  const onSubmit = (data) => {
    if (
      !data.avatar &&
      !data.fullName &&
      !data.email &&
      !data.userName &&
      !data.phone
    ) {
      alert("Can't update empty inputs!");
      return;
    }

    const isConfirmed = confirm(
      "Are you sure you want to update your details?",
    );

    if (isConfirmed) {
      const userArr = getLocal("novadesk_users");
      userArr.find((item) => {
        if (item.email === data.email) {
          alert("Email already registered kindly enter a new one");
          return;
        }
        if (item.phone === data.phone) {
          alert("Phone number already registered kindly enter a new one");
          return;
        }
        if (item.userName === data.userName) {
          alert("userName already registered kindly enter a new one");
          return;
        }
      });
      const updatedArr = userArr.map((item) => {
        if (item.email === user.email) {
          return {
            ...item,
            fullName: data.fullName || user.fullName,
            userName: data.userName || user.userName,
            email: data.email || user.email,
            phone: data.phone || user.phone,
            avatar: imageURL,
          };
        }
        return item;
      });
      setLocal("novadesk_users", updatedArr);
      setLocal("savedUser", {
        fullName: data.fullName || user.fullName,
        userName: data.userName || user.userName,
        email: data.email || user.email,
        phone: data.phone || user.phone,
        avatar: imageURL,
      });
      setUser({
        fullName: data.fullName || user.fullName,
        userName: data.userName || user.userName,
        email: data.email || user.email,
        phone: data.phone || user.phone,
        avatar: imageURL,
      });
      reset();
    }
  };

  const { onChange: rhfOnChange, ...avatarRegister } = register("avatar");

  return (
    <form className="flex flex-col" action="" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex gap-4 lg:gap-6 items-center border-b-2 pb-6 border-gray-400">
        <div className="flex items-baseline -space-x-7">
          <div className="rounded-full overflow-hidden w-20 h-20 lg:w-24 lg:h-24">
            <img
              className="w-full object-cover"
              src={imageURL}
              alt="profile-photo"
            />
          </div>
          <div className="rounded-full  bg-white z-10 p-1.5 w-8 h-8 shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
            <img src={view} alt="camera-icon" />
          </div>
        </div>

        <div className="flex gap-1 flex-col ">
          <h2 className="font-semibold lg:text-lg">Profile Photo</h2>
          <p className="text-gray-600">JPG,PNG or WebP. Max size 512 KB.</p>
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex items-center justify-center border border-gray-400 rounded-lg p-1 lg:p-2 cursor-pointer">
              <label className="flex gap-0.5 cursor-pointer" htmlFor="avatar">
                <img
                  className="w-6 cursor-pointer"
                  src={upload}
                  alt="uploadIcon"
                />
                Upload Photo
              </label>
              <input
                type="file"
                {...avatarRegister}
                onChange={(e) => {
                  rhfOnChange(e);
                  handleAvatarUpdate(e);
                }}
                id="avatar"
                accept="image/png, image/jpeg, image/webp"
                className="hidden"
              />
            </div>

            <button
              type="button"
              onClick={handleRemove}
              className="text-red-500 cursor-pointer"
            >
              Remove Photo
            </button>
          </div>
          {errors.avatar && (
            <p className="text-red-500">{errors.avatar.message}</p>
          )}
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
              placeholder={user.fullName || "Please Enter your Full Name"}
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
              placeholder={user.userName || "Please enter a unique userName"}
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
              placeholder={user.email || "Enter you email"}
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
              placeholder={user.phone || "Enter your phone number"}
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
                setImageURL(user.avtar || defAvatar);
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
