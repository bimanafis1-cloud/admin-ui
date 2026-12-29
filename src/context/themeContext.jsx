import { createContext, useContext, useState } from "react";
import PropTypes from "prop-types";

export const themes = [
  { name: "theme-green", bgcolor: "bg-[#299D91]", color: "#299D91" },
  { name: "theme-blue", bgcolor: "bg-[#1E90FF]", color: "#1E90FF" },
  { name: "theme-purple", bgcolor: "bg-[#6A5ACD]", color: "#6A5ACD" },
  { name: "theme-pink", bgcolor: "bg-[#DB7093]", color: "#DB7093" },
  { name: "theme-brown", bgcolor: "bg-[#8B4513]", color: "#8B4513" },
];

export const ThemeContext = createContext(null);

export function ThemeContextProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    const savedThemeName = localStorage.getItem("finebank-theme");
    return themes.find(({ name }) => name === savedThemeName) || themes[0];
  });

  function setTheme(nextTheme) {
    setThemeState(nextTheme);
    localStorage.setItem("finebank-theme", nextTheme.name);
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

ThemeContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useThemeContext() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useThemeContext harus digunakan di dalam ThemeContextProvider");
  }

  return context;
}
