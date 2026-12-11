import React from "react";
import useAuth from "./useAuth";
import useLocal from "./useLocal";

const useAuthAction = () => {
  const { user, setUser } = useAuth();
  const { setLocal, getLocal } = useLocal();

  const login = ({ email, password }) => {};

  const signUP = ({ name, email, password }) => {};

  const forgotPass = () => {};

  return { login, signUP, forgotPass };
};

export default useAuthAction;
