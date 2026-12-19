import React from "react";

const useLocal = () => {
  const setLocal = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const getLocal = (key) => {
    return JSON.parse(localStorage.getItem(key));
  };

  const removeLocal = (key) => {
    localStorage.removeItem(key)
  }

  return { setLocal, getLocal, removeLocal };
};

export default useLocal;
