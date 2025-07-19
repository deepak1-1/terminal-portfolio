import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
} from "react";

import { darkTheme, lightTheme } from "../lib/theme";

const ThemeContext = createContext();

export function ThemeProviderCustom({ children }) {
  const [mode, setMode] = useState("dark");
  const toggleTheme = useCallback(() => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);
  const theme = useMemo(
    () => (mode === "dark" ? darkTheme : lightTheme),
    [mode]
  );
  const value = useMemo(
    () => ({ mode, toggleTheme, theme }),
    [mode, toggleTheme, theme]
  );
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useThemeContext() {
  return useContext(ThemeContext);
}
