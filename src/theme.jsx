import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    background: {
      default: "#EEE4DA",
      paper: "#F8F3EC",
    },

    primary: {
      main: "#4D0E13",
    },

    secondary: {
      main: "#C8A49F",
    },

    text: {
      primary: "#4D0E13",
      secondary: "#5E4B46",
    },
  },

  typography: {
    fontFamily: "'Poppins', sans-serif",

    h1: {
      fontFamily: "'Playfair Display', serif",
      fontWeight: 700,
      fontSize: "5rem",
      lineHeight: 1.1,
      color: "#4D0E13",
    },

    h2: {
      fontFamily: "'Playfair Display', serif",
      fontWeight: 700,
      fontSize: "4rem",
      color: "#4D0E13",
    },

    h3: {
      fontFamily: "'Playfair Display', serif",
      fontWeight: 600,
      fontSize: "3rem",
      color: "#4D0E13",
    },

    h4: {
      fontFamily: "'Playfair Display', serif",
      fontWeight: 600,
      fontSize: "2.2rem",
      color: "#4D0E13",
    },

    h5: {
      fontFamily: "'Playfair Display', serif",
      fontWeight: 600,
      color: "#4D0E13",
    },

    h6: {
      fontFamily: "'Playfair Display', serif",
      fontWeight: 600,
      color: "#4D0E13",
    },

    body1: {
      fontSize: "1rem",
      lineHeight: 1.9,
      color: "#5E4B46",
    },

    body2: {
      fontSize: ".95rem",
      lineHeight: 1.8,
      color: "#5E4B46",
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
      fontSize: "1rem",
    },
  },

  shape: {
    borderRadius: 18,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#EEE4DA",
          overflowX: "hidden",
        },

        "*": {
          boxSizing: "border-box",
        },

        html: {
          scrollBehavior: "smooth",
        },

        a: {
          textDecoration: "none",
          color: "inherit",
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "40px",
          padding: "14px 34px",
          boxShadow: "none",
          transition: ".35s ease",

          "&:hover": {
            boxShadow: "0 12px 30px rgba(77,14,19,.18)",
            transform: "translateY(-2px)",
          },
        },

        contained: {
          backgroundColor: "#4D0E13",

          "&:hover": {
            backgroundColor: "#3B090D",
          },
        },

        outlined: {
          borderColor: "#4D0E13",
          color: "#4D0E13",

          "&:hover": {
            borderColor: "#4D0E13",
            backgroundColor: "rgba(77,14,19,.05)",
          },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "28px",
          backgroundColor: "#F8F3EC",
          boxShadow: "0 15px 40px rgba(0,0,0,.06)",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: "28px",
          boxShadow: "0 10px 30px rgba(0,0,0,.05)",
        },
      },
    },

    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: "40px",
          paddingRight: "40px",
        },
      },
    },
  },
});

export default theme;