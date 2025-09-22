/**
 * Header.js
 * - Responsive AppBar with logo, menus
 * - If user NOT logged in: show default avatar (redirects to /login)
 * - If user logged in: show avatar (photo or initials) with dropdown menu
 */

import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Avatar,
  Box,
  Menu,
  MenuItem,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../../images/logo2.jpg";
import topMenuItems from "../../../config/TopMenuItems";
import "./Header.css";
import { useAuth } from "../../../hooks/useAuth";

function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const isMobile = useMediaQuery("(max-width:768px)");

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  // Avatar rendering logic
  const getAvatarContent = () => {
    const avatarSx = { cursor: "pointer" };

    if (user?.photoURL) {
      return <Avatar src={user.photoURL} onClick={handleMenuOpen} sx={avatarSx} />;
    }
    if (user?.displayName) {
      const initials = user.displayName.slice(0, 2).toUpperCase();
      return <Avatar onClick={handleMenuOpen} sx={avatarSx}>{initials}</Avatar>;
    }

    // Default avatar (not logged in) → redirects to /login
    return <Avatar onClick={() => navigate("/login")} sx={avatarSx} />;
  };

  return (
    <AppBar position="static" className="header">
      <Toolbar>
        {isMobile ? (
          <>
            {/* Mobile View */}
            <IconButton
              edge="start"
              color="inherit"
              onClick={toggleDrawer(true)}
              aria-label="menu"
            >
              <MenuIcon />
            </IconButton>

            <Box sx={{ flexGrow: 1, textAlign: "center" }}>
              <Link to="/">
                <img src={logo} alt="Logo" className="logo-mobile" />
              </Link>
            </Box>

            {getAvatarContent()}

            {/* Drawer */}
            <Drawer
              anchor="left"
              open={drawerOpen}
              onClose={toggleDrawer(false)}
              PaperProps={{
                sx: { width: "75%" },
              }}
            >
              <Box sx={{ p: 2, textAlign: "right" }}>
                <IconButton onClick={toggleDrawer(false)}>
                  <CloseIcon />
                </IconButton>
              </Box>

              <List>
                {topMenuItems.map((item) => (
                  <ListItem
                    button
                    key={item.label}
                    component={Link}
                    to={item.path}
                    onClick={toggleDrawer(false)}
                  >
                    <ListItemText primary={item.label} />
                  </ListItem>
                ))}
              </List>
            </Drawer>
          </>
        ) : (
          <>
            {/* Desktop View */}
            <Link to="/">
              <img src={logo} alt="Logo" className="logo-desktop" />
            </Link>

            <Box
              sx={{
                flexGrow: 1,
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
              }}
            >
              <Box sx={{ display: "flex", gap: 3 }}>
                {topMenuItems.map((item) => (
                  <Typography
                    key={item.label}
                    component={Link}
                    to={item.path}
                    className="nav-link"
                  >
                    {item.label}
                  </Typography>
                ))}
              </Box>

              <Box sx={{ ml: 3 }}>{getAvatarContent()}</Box>
            </Box>
          </>
        )}
      </Toolbar>

      {/* Avatar Dropdown Menu → only if logged in */}
      {user && (
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <MenuItem
            component={Link}
            to="/profile"
            onClick={handleMenuClose}
          >
            Profile
          </MenuItem>

          <MenuItem
            onClick={() => {
              logout?.();
              handleMenuClose();
            }}
          >
            Logout
          </MenuItem>
        </Menu>
      )}
    </AppBar>
  );
}

export default Header;
