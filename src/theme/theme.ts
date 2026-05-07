"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#6C63FF",
      light: "#9D97FF",
      dark: "#4B44CC",
    },
    secondary: {
      main: "#FF6584",
      light: "#FF8FA3",
      dark: "#CC516A",
    },
    background: {
      default: "#0A0E27",
      paper: "#131740",
    },
    success: {
      main: "#00D9A6",
    },
    warning: {
      main: "#FFB830",
    },
    error: {
      main: "#FF4757",
    },
    text: {
      primary: "#E8E8F0",
      secondary: "#9E9EB8",
    },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', -apple-system, sans-serif",
    h1: {
      fontWeight: 800,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },
    h3: {
      fontWeight: 700,
    },
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "10px 24px",
          fontSize: "0.95rem",
        },
        contained: {
          boxShadow: "0 4px 14px rgba(108, 99, 255, 0.4)",
          "&:hover": {
            boxShadow: "0 6px 20px rgba(108, 99, 255, 0.6)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          borderRadius: 16,
          border: "1px solid rgba(108, 99, 255, 0.15)",
          backdropFilter: "blur(20px)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            border: "1px solid rgba(108, 99, 255, 0.35)",
            transform: "translateY(-2px)",
            boxShadow: "0 8px 30px rgba(108, 99, 255, 0.15)",
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 10,
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#6C63FF",
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: "rgba(10, 14, 39, 0.85)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(108, 99, 255, 0.15)",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: 3,
          borderRadius: 0,
        },
        bar: {
          background: "linear-gradient(90deg, #6C63FF, #FF6584, #00D9A6)",
          backgroundSize: "200% 100%",
          animation: "gradient-shift 2s ease infinite",
        },
      },
    },
  },
});

export default theme;
