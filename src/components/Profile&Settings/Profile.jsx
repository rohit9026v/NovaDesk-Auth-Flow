import React from "react";
import user1 from "../../assets/icons/user3.jpeg";
import camera from "../../assets/icons/camera.png";
import upload from "../../assets/icons/upload.png";

const Profile = () => {
  const handleImageChange = () => {
    console.log("working");
  };

  const handleRemove = () => {
    console.log("remove working");
  };

  return (
    <form className="flex flex-col" action="">
      <div className="flex gap-4 lg:gap-6 items-center border-b-2 pb-6 border-gray-400">
        <div className="flex items-baseline -space-x-7">
          <div className="rounded-full overflow-hidden w-20 h-20 lg:w-24 lg:h-24">
            <img
              className="w-full object-cover"
              src={user1}
              alt="profile-photo"
            />
          </div>
          <div
            className="rounded-full  bg-white z-10 p-1 w-8 h-8 shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
          >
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
                <img className="w-6 cursor-pointer" src={upload} alt="uploadIcon" />
                Upload Photo
              </label>
              <input
                type="file"
                id="profile-photo"
                accept="image/png, image/jpeg, image/webp"
                className="hidden"
                onChange={handleImageChange}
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
              placeholder="Full Name"
              type="text"
              id="name"
            />
          </div>
          <div className="flex flex-col gap-1 w-full lg:w-[calc(50%-0.5rem)]">
            <label htmlFor="name">Username</label>
            <input
              className="border border-gray-400 rounded-lg p-2 w-full"
              placeholder="UserName"
              type="text"
              id="name"
            />
          </div>
          <div className="flex flex-col gap-1 w-full lg:w-[calc(50%-0.5rem)]">
            <label htmlFor="name">Email Address</label>
            <input
              className="border border-gray-400 rounded-lg p-2 w-full"
              placeholder="Email"
              type="text"
              id="name"
            />
          </div>
          <div className="flex flex-col gap-1 w-full lg:w-[calc(50%-0.5rem)]">
            <label htmlFor="name">Phone Number</label>
            <input
              className="border border-gray-400 rounded-lg p-2 w-full"
              placeholder="Phone number"
              type="text"
              id="name"
              />
            </div>
            <div className="flex gap-4">
              <button
                className="p-2 rounded-lg bg-indigo-500 text-white cursor-pointer hover:bg-indigo-600"
                type="submit"
              >
                {" "}
                Save Changes{" "}
              </button>
              <button className="p-2 rounded-lg border border-gray-400 cursor-pointer hover:bg-gray-100">
                {" "}
                Cancel{" "}
              </button>
            </div>
          </div>
      </div>
    </form>
  );
};

export default Profile;
