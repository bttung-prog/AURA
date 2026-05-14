import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
        },
      },
    },

    MuiCssBaseline: {
      styleOverrides: {
        "*::-webkit-scrollbar": {
          width: "4px",
          height: "4px",
        },
        "*::-webkit-scrollbar-track": {
          backgroundColor: "transparent",
        },
        "*::-webkit-scrollbar-thumb": {
          backgroundColor: "#888",
          borderRadius: "8px",
        },
        "*::-webkit-scrollbar-thumb:hover": {
          backgroundColor: "#555",
        },
      },
    },
  },

  colorSchemes: {
    light: {
      palette: {
        mode: "light",

        primary: {
          main: "#ec407a",
          light: "#ff77a9",
          dark: "#b4004e",
        },

        secondary: {
          main: "#f06292",
        },

        error: {
          main: "#d32f2f",
        },

        background: {
          default: "#fff0f5",
          paper: "#ffffff",
        },

        text: {
          primary: "#1a1a1a",
          secondary: "#555555",
        },
      },
    },

    dark: {
      palette: {
        mode: "dark",

        primary: {
          main: "#ff4081",
          light: "#ff79b0",
          dark: "#c60055",
        },

        secondary: {
          main: "#f48fb1",
        },

        error: {
          main: "#ef5350",
        },

        background: {
          default: "#121212",
          paper: "#1e1e1e",
        },

        text: {
          primary: "#ffffff",
          secondary: "#bbbbbb",
        },
      },
    },
  },
});

export default theme;
