import React from "react";
import useAuth from "./useAuth";
import useLocal from "./useLocal";
import { useNavigate } from "react-router-dom";

const useAuthAction = () => {
  const { user, setUser } = useAuth();
  const { setLocal, getLocal } = useLocal();
  const navigate = useNavigate();

  const login = ({ email, password }) => {
    const usersArr = getLocal("novadesk_users") || [];
    const existed = usersArr.find(
      (item) => item.email === email && item.password === password,
    );
    if (existed) {
      setUser({
        userName: existed.userName,
        email: existed.email,
      });
      navigate("/loggedIn");
    } else {
      alert("Kindly verify your credentials!");
    }
  };

  const signUP = ({ name, email, password }) => {};

  const forgotPass = () => {};

  return { login, signUP, forgotPass };
};

export default useAuthAction;
