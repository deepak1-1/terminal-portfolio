import { createTheme } from "@mui/material";

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#1a202c",
      paper: "rgba(0, 0, 0, 0.5)",
    },
    primary: {
      main: "#4caf50",
    },
    info: {
      main: "#2196f3",
    },
    text: {
      primary: "#e0e0e0",
      secondary: "#b0bec5",
    },
  },
  typography: {
    fontFamily: '"Fira Code", "Roboto Mono", monospace',
    h4: {
      fontWeight: 700,
    },
    body1: {
      lineHeight: 1.6,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: "none",
        },
      },
    },
  },
});

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#f0f2f5",
      paper: "rgba(255, 255, 255, 0.9)",
    },
    primary: {
      main: "#1976d2",
    },
    info: {
      main: "#d32f2f",
    },
    text: {
      primary: "#333333",
      secondary: "#555555",
    },
  },
  typography: {
    fontFamily: '"Fira Code", "Roboto Mono", monospace',
    h4: {
      fontWeight: 700,
    },
    body1: {
      lineHeight: 1.6,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: "none",
        },
      },
    },
  },
});
