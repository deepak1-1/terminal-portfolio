import { Fab } from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";

import { useThemeContext } from "../context/ThemeContext";

function ThemeToggle() {
  const { mode, toggleTheme } = useThemeContext();
  return (
    <Fab
      color="primary"
      aria-label="toggle theme"
      onClick={toggleTheme}
      sx={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 1000,
      }}
    >
      {mode === "dark" ? <Brightness7 /> : <Brightness4 />}
    </Fab>
  );
}

export default ThemeToggle;
