import React from "react";

const useLocal = () => {

  const setLocal = ({name,email, password}) => {
    JSON.stringify(localStorage.setItem({
      name,  
      email,
      password,
    }));
  };

  const getLocal = ({email,password}) => {
    JSON.parse(localStorage.getItem());
  };

  return { setLocal, getLocal };
};

export default useLocal;
