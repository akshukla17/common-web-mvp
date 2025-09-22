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
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Link } from "react-router-dom";
import logo from "../../../images/logo2.jpg";
import topMenuItems from '../../../config/TopMenuItems';
import "./Header.css";

function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width:768px)");

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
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

            <Avatar alt="User Profile" src="/static/images/avatar/1.jpg" />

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
                  <ListItem button key={item.label} component={Link} to={item.path}
                    onClick={toggleDrawer(false)}
                  >
                    <ListItemText primary={item.label} />
                  </ListItem>
                ))
                }
              </List>
            </Drawer>
          </>
        ) : (
          <>
            {/* Desktop View */}
            <Link to="/">
              <img src={logo} alt="Logo" className="logo-desktop" />
            </Link>
            <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
              <Box sx={{ display: "flex", gap: 3 }}>

                {topMenuItems.map((item) => (
                  <Typography key={item.label} component={Link} to={item.path}
                    className="nav-link"
                  >
                    {item.label}
                  </Typography>
                ))
                }
              </Box>
              <Avatar
                alt="User Profile"
                src="/static/images/avatar/1.jpg"
                sx={{ ml: 3 }}
              />
            </Box>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Header;
