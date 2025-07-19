import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { CssBaseline, ThemeProvider, GlobalStyles } from "@mui/material";
import { ThemeProviderCustom, useThemeContext } from "./context/ThemeContext";

import App from "./App.jsx";

function ThemedApp() {
  const { theme: activeTheme } = useThemeContext();
  return (
    <ThemeProvider theme={activeTheme}>
      <CssBaseline />
      <GlobalStyles
        styles={{
          "html, body, #root": {
            height: "100%",
            margin: 0,
            padding: 0,
            backgroundColor: activeTheme.palette.background.default,
            transition: "background-color 0.5s ease-in-out",
          },
        }}
      />
      <App />
    </ThemeProvider>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProviderCustom>
      <ThemedApp />
    </ThemeProviderCustom>
  </StrictMode>
);
