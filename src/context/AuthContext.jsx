import React, { createContext, useState } from "react";
import useLocal from "../hooks/useLocal";
import { Navigate } from "react-router-dom";

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const { getLocal } = useLocal();
  const [user, setUser] = useState(() => {
    const savedUser = getLocal("savedUser");
    return savedUser;
  });

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
