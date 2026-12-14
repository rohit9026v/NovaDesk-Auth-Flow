import React from "react";
import notfnd from "../assets/images/notfnd.png";
import home from "../assets/icons/home.png";
import { useNavigate } from "react-router-dom";

const NotFound = () => {

  const navigate = useNavigate()

  return (
    <div
      style={{ backgroundImage: `url(${notfnd})` }}
      className=" relative w-full h-screen bg-cover bg-center bg-no-repeat bg-[#f7f5ef] flex justify-center"
    >
      <button
      type="button"
      onClick={() => {navigate("/")}}
      className="cursor-pointer absolute bottom-8 w-48 transition hover:scale-105 ease-in-out">
        <img className="w-full" src={home} alt="" />
      </button>
    </div>
  );
};

export default NotFound;
