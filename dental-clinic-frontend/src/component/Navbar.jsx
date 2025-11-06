/* eslint-disable no-unused-vars */



import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import MenuIcon from "@mui/icons-material/Menu";
import { motion } from "framer-motion";
import logo from "../assets/Logo.jpg"; // ✅ Your uploaded logo

export default function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  // const handleLogout = () => {
  //   localStorage.removeItem("user");
  //   navigate("/login");
  //   handleMenuClose();
  // };

  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: "#ffffff",
        color: "#1565c0",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        zIndex: 1200,
      }}
    >
      <Toolbar className="flex justify-between">
        {/* Left: Logo + Clinic Name */}
        <Box
          className="flex items-center cursor-pointer gap-3"
          onClick={() => navigate("/")}
        >
          {/* Animated Logo in Circle */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              boxShadow: [
                "0 0 0px rgba(21,101,192,0)",
                "0 0 12px rgba(21,101,192,0.4)",
                "0 0 0px rgba(21,101,192,0)",
              ],
            }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            whileHover={{
              scale: 1.1,
              rotate: 3,
              transition: { duration: 0.3 },
            }}
            className="flex items-center justify-center rounded-full overflow-hidden bg-white shadow-md"
            style={{
              width: "55px",
              height: "55px",
              border: "2px solid #1565c0",
            }}
          >
            <img
              src={logo}
              alt="Clinic Logo"
              style={{
                width: "85%",
                height: "85%",
                objectFit: "contain",
                borderRadius: "50%",
              }}
            />
          </motion.div>

          {/* Clinic Name */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              fontSize: { xs: "0.9rem", sm: "1.1rem", md: "1.25rem" },
              color: "#1565c0",
              whiteSpace: "nowrap",
              transition: "color 0.3s ease",
              "&:hover": { color: "#0d47a1" },
            }}
          >
            Dr. Abhijeet’s Superspeciality Dental Clinic
          </Typography>
        </Box>

        {/* Right: Menu Items */}
        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
          {[
            { label: "Home", path: "/" },
            { label: "About", path: "/about" },
            { label: "Services", path: "/services" },
            { label: "Gallery", path: "/gallery" },
            { label: "Contact", path: "/contact" },
          ].map((item) => (
            <Button
              key={item.path}
              component={Link}
              to={item.path}
              sx={{
                color: "#1565c0",
                textTransform: "none",
                fontWeight: 500,
                "&:hover": { color: "#0d47a1" },
              }}
            >
              {item.label}
            </Button>
          ))}

          {/* {user ? (
            <>
              <Button
                component={Link}
                to="/book-appointment"
                sx={{
                  color: "#1565c0",
                  textTransform: "none",
                  fontWeight: 500,
                  "&:hover": { color: "#0d47a1" },
                }}
              >
                Book Appointment
              </Button>
              <Button
                component={Link}
                to="/feedback"
                sx={{
                  color: "#1565c0",
                  textTransform: "none",
                  fontWeight: 500,
                  "&:hover": { color: "#0d47a1" },
                }}
              >
                Feedback
              </Button>
              <Button
                variant="contained"
                color="error"
                onClick={handleLogout}
                sx={{
                  textTransform: "none",
                  transition: "transform 0.2s",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 0 10px rgba(244, 67, 54, 0.5)",
                  },
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <Button
              variant="contained"
              component={Link}
              to="/login"
              sx={{
                background: "linear-gradient(45deg, #1565c0, #42a5f5)",
                textTransform: "none",
                transition: "transform 0.2s, box-shadow 0.3s",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0 0 15px rgba(21,101,192,0.5)",
                },
              }}
            >
              Login
            </Button>
          )} */}
        </Box>

        {/* Mobile Menu */}
        <Box sx={{ display: { xs: "flex", md: "none" } }}>
          <IconButton color="inherit" onClick={handleMenuOpen}>
            <MenuIcon />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            {[
              { label: "Home", path: "/" },
              { label: "About", path: "/about" },
              { label: "Services", path: "/services" },
              { label: "Gallery", path: "/gallery" },
              { label: "Contact", path: "/contact" },
            ].map((item) => (
              <MenuItem
                key={item.path}
                component={Link}
                to={item.path}
                onClick={handleMenuClose}
              >
                {item.label}
              </MenuItem>
            ))}
            <Divider />
            {user ? (
              <>
                <MenuItem
                  component={Link}
                  to="/book-appointment"
                  onClick={handleMenuClose}
                >
                  Book Appointment
                </MenuItem>
                <MenuItem
                  component={Link}
                  to="/feedback"
                  onClick={handleMenuClose}
                >
                  Feedback
                </MenuItem>
                {/* <MenuItem onClick={handleLogout} sx={{ color: "red" }}>
                  Logout
                </MenuItem> */}
              </>
            ) : (
              <MenuItem component={Link} to="/login" onClick={handleMenuClose}>
                Login
              </MenuItem>
            )}
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
