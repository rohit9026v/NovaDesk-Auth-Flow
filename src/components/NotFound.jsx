import React from "react";
import notfnd from "../assets/images/notfnd.png";
import home from "../assets/icons/home.png";

const NotFound = () => {
  return <div
  style={{background: `url(${notfnd})`}}
   className="w-full h-screen bg-contain bg-center bg-no-repeat">
    <img src={home} alt="" />
  </div>;
};

export default NotFound;
