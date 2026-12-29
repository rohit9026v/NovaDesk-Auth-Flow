import React, { useState, createContext } from "react";
import useLocal from "../hooks/useLocal";

export const  ThemeContext = createContext(null);

const ThemeProvider = ({ children }) => {
  const { getLocal } = useLocal();
  const [isDark, setIsDark] = useState(() => getLocal("isDark") || false);

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
