import React from "react";
import useAuth from "./useAuth";
import useLocal from "./useLocal";
import { useNavigate } from "react-router-dom";

const useAuthAction = () => {
  const { user, setUser } = useAuth();
  const { setLocal, getLocal } = useLocal();
  const navigate = useNavigate();

  const login = ({ email, password, rememberMe }) => {
    const usersArr = getLocal("novadesk_users") || [];
    const existed = usersArr.find(
      (item) => item.email === email && item.password === password,
    );
    if (existed) {
      setUser({
        fullName: existed.fullName,
        email: existed.email,
      });

      if (rememberMe) {
        setLocal("savedUser", {
          fullName: existed.fullName,
          email: existed.email,
        });
      }
      navigate("/appLayout");
    } else {
      alert("Kindly verify your credentials!");
    }
  };

  const signUp = ({ fullName, email, password }) => {
    const usersArr = getLocal("novadesk_users") || [];
    const existingUser = usersArr.some((item) => item.email === email);

    if (existingUser) {
      alert("user already registered");
      return false;
    }

    usersArr.push({ fullName, email, password });
    setLocal("novadesk_users", usersArr);
    return true;
  };

  const forgotPass = () => {};

  return { login, signUp, forgotPass };
};

export default useAuthAction;
