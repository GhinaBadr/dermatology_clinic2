// 
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#f36e3a",
      contrastText: "#ffffff",
    },

    secondary: {
      main: "#FFF1F0",
     
    },

    grey: {
      100: "#F5F7FA",
      300: "#E0E0E0",
      700: "#616161",
    },

    background: {
      default: "#FFF1F0",
      paper: "#FFFFFF",
    },
  },

  shape: {
    borderRadius: 20,
  },

  typography: {
    fontFamily: "Inter, Roboto, sans-serif",

    h4: {
      fontWeight: 700,
    },

    h5: {
      fontWeight: 600,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "10px 18px",
        },
      },
    },
  },
});

export default theme;