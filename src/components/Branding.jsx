import React from "react";
import thunder from "../assets/icons/thunder.png";
import correct from "../assets/icons/correct.png";
import user1 from "../assets/icons/user1.avif";
import user2 from "../assets/icons/user2.avif";
import user3 from "../assets/icons/user3.jpeg";
import user4 from "../assets/icons/user4.avif";
import rating from "../assets/icons/rating.png";

const Branding = () => {
  return (
    <div className="w-full  bg-linear-to-bl from-[#26215C] via-[#181A3B] to-[#0F1124]  text-white font-semibold font-sans flex flex-col items-center p-4 gap-8 lg:gap-16 lg:px-12 lg:py-8 2xl:px-16">
      <div className="flex items-center gap-2">
        <img
          className="border rounded-xl p-1 bg-gray-800 h-7 lg:h-8"
          src={thunder}
          alt="logo"
        />
        <h3 className="lg:text-xl" >NovaDesk</h3>
      </div>

      <div className="flex flex-col flex-1 gap-8 px-2 text-xs lg:text-lg">

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl lg:text-4xl">
            Start your AI <br /> journey today
          </h1>
          <p className="font-light">
            Join the fastest growing workspace platform. No
            credit card required for the 14-day free trial.
          </p>
        </div>

        <ul className="flex flex-col gap-3 lg:gap-6 ">
          <li className="flex items-center gap-2">
            {" "}
            <img className="w-6 lg:w-7" src={correct} alt="" /> Access to all AI models
          </li>
          <li className="flex items-center gap-2 ">
            {" "}
            <img className="w-6 lg:w-7" src={correct} alt="" /> Unlimited Projects
          </li>
          <li className="flex items-center gap-2">
            {" "}
            <img className="w-6 lg:w-7" src={correct} alt="" /> Team collaboration
            features
          </li>
          <li className="flex items-center gap-2">
            {" "}
            <img className="w-6 lg:w-7" src={correct} alt="" />
            24/7 priority support
          </li>
        </ul>

        <div className="flex gap-4 border-t  border-olive-700 pt-6 items-center">
          <div className="flex -space-x-2">
            <img
              className="rounded-full h-7 w-7 lg:h-9 lg:w-9 object-cover border-2 border-blue-950 "
              src={user1}
              alt=""
            />
            <img
              className="rounded-full h-7 w-7 lg:h-9 lg:w-9 object-cover border-2 border-blue-950 "
              src={user2}
              alt=""
            />
            <img
              className="rounded-full h-7 w-7 lg:h-9 lg:w-9 object-cover border-2  border-blue-950 "
              src={user3}
              alt=""
            />
            <img
              className="rounded-full h-7 w-7 lg:h-9 lg:w-9 object-cover border-2  border-blue-950 "
              src={user4}
              alt=""
            />
          </div>

          <div>
            <div>
              <img className="w-20 lg:w-36 bg-transparent" src={rating} alt="" />
            </div>
            <div>
              <p className="font-normal lg:text-sm">Loved by 10,000+ users</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Branding;
