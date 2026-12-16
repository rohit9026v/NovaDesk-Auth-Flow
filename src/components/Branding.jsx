import React from "react";
import thunder from "../assets/icons/thunder.png"
import correct from "../assets/icons/correct.png"
import user1 from "../assets/icons/user1.avif"
import user2 from "../assets/icons/user2.avif"
import user3 from "../assets/icons/user3.jpeg"
import user4 from "../assets/icons/user4.avif"
import rating from "../assets/icons/rating.png"

const Branding = () => {
  return (
    <div className="bg-linear-to-bl from-[#26215C] via-[#181A3B] to-[#0F1124]  text-white/80 font-semibold font-sans px-38 py-4 flex flex-col justify-start text-sm">
      <div className="flex items-center gap-2 mb-16">
        <img
          className="border rounded-xl p-1 bg-gray-800 h-7"
          src={thunder}
          alt="logo"
        />
        <h3>NovaDesk</h3>
      </div>

      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4 ">
          <h1 className="text-4xl text-b text-white">Start your AI <br /> journey today</h1>
          <p>
            Join the fastest growing workspace platform. No <br />credit card required
            for the 14-day free trial.
          </p>
        </div>

        <div>
          <ul className="flex flex-col gap-2">
            <li className="flex items-center gap-2">
              {" "}
              <img
                className="w-6"
                src={correct}
                alt=""
              />{" "}
              Access to all AI models
            </li>
            <li className="flex items-center gap-2">
              {" "}
              <img
                className="w-6"
                src={correct}
                alt=""
              />{" "}
              Unlimited Projects
            </li>
            <li className="flex items-center gap-2">
              {" "}
              <img
                className="w-6"
                src={correct}
                alt=""
              />{" "}
              Team collaboration features
            </li>
            <li className="flex items-center gap-2">
              {" "}
              <img
                className="w-6"
                src={correct}
                alt=""
              />
              24/7 priority support
            </li>
          </ul>
        </div>

        <div className="flex gap-4 border-t border-olive-700 pt-6 items-center">
          <div className="flex -space-x-2">
            <img
              className="rounded-full h-9 w-9 object-cover border-2 border-blue-950 "
              src={user1}
              alt=""
            />
            <img
              className="rounded-full h-9 object-cover border-2 w-9 border-blue-950 "
              src={user2}
              alt=""
            />
            <img
              className="rounded-full h-9 object-cover border-2 w-9 border-blue-950 "
              src={user3}
              alt=""
            />
            <img
              className="rounded-full h-9 object-cover border-2 w-9 border-blue-950 "
              src={user4}
              alt=""
            />
          </div>

          <div>
            <div>
              <img
                className="w-28 bg-transparent"
                src={rating}
                alt=""
              />
            </div>
            <div>
              <p>Loved by 10,000+ users</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Branding ;
