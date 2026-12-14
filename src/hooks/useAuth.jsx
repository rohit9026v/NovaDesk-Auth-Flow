import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("AuthProvider must bt used inside useAuth");
  }

  return context;
};

export default useAuth;
