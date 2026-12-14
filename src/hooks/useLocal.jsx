import React from "react";

const useLocal = () => {
  const setLocal = (key, { userName, email, password }) => {
    const usersArr = getLocal(key) || [];
    usersArr.push({ userName, email, password, id: Date.now() });
    localStorage.setItem(key, JSON.stringify(usersArr));
  };

  const getLocal = (key) => {
    return JSON.parse(localStorage.getItem(key));
  };

  return { setLocal, getLocal };
};

export default useLocal;
