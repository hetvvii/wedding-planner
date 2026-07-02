import { Box, Button, Typography } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const pages = [
  { name: "Home", path: "/" },
  { name: "Weddings", path: "/weddings" },
  { name: "Gallery", path: "/gallery" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <motion.div
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <Box
        sx={{
          width: "96%",
          mx: "auto",
          position: "absolute",
          top: 20,
          left: 0,
          right: 0,
          zIndex: 1000,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",

            padding: "18px 32px",

            background: "rgba(238,228,218,0.45)",

            backdropFilter: "blur(18px)",

            border: "1px solid rgba(77,14,19,.08)",

            borderRadius: "18px",

            boxShadow: "0 8px 30px rgba(0,0,0,.08)",
          }}
        >
          {/* Logo */}

          <Typography
            component={Link}
            to="/"
            sx={{
              textDecoration: "none",
              color: "#4D0E13",

              fontFamily: "'Playfair Display', serif",

              fontWeight: 700,

              fontSize: "1.8rem",

              letterSpacing: ".5px",
            }}
          >
            The Royal Knot
          </Typography>

          {/* Menu */}

          <Box
            sx={{
              display: "flex",
              gap: 2,
            }}
          >
            {pages.map((page) => (
              <Button
                key={page.name}
                component={Link}
                to={page.path}
                disableRipple
                sx={{
                  position: "relative",

                  px: 2,

                  color:
                    location.pathname === page.path
                      ? "#4D0E13"
                      : "#5C4A46",

                  fontWeight:
                    location.pathname === page.path
                      ? 600
                      : 500,

                  fontSize: "15px",

                  textTransform: "none",

                  borderRadius: "8px",

                  "&::after": {
                    content: '""',

                    position: "absolute",

                    left: "20%",

                    bottom: 6,

                    width:
                      location.pathname === page.path
                        ? "60%"
                        : "0%",

                    height: "2px",

                    backgroundColor: "#C8A49F",

                    transition: ".35s",
                  },

                  "&:hover": {
                    background: "transparent",

                    color: "#4D0E13",
                  },

                  "&:hover::after": {
                    width: "60%",
                  },
                }}
              >
                {page.name}
              </Button>
            ))}
          </Box>
        </Box>
      </Box>
    </motion.div>
  );
};

export default Navbar;