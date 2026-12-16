import React from "react";

const useLocal = () => {
  const setLocal = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const getLocal = (key) => {
    return JSON.parse(localStorage.getItem(key));
  };

  const clearLocal = (key) => {
    localStorage.clear(key)
  }

  return { setLocal, getLocal, clearLocal };
};

export default useLocal;
