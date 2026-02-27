import * as React from 'react';
import './Navbar.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AppBar,
  Avatar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Toolbar,
  Menu,
  MenuItem,
  InputBase,
  Button,
} from '@mui/material';
import DehazeIcon from '@mui/icons-material/Dehaze';
import SearchIcon from '@mui/icons-material/Search';
import { alpha, styled } from '@mui/material/styles';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorElContact, setAnchorElContact] = useState(null);
  const [anchorElProfile, setAnchorElProfile] = useState(null);

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerOpen(open);
  };

  const handleContactMouseEnter = (event) => setAnchorElContact(event.currentTarget);
  const handleContactMouseLeave = () => setAnchorElContact(null);

  const handleProfileHover = (event) => setAnchorElProfile(event.currentTarget);
  const handleProfileClose = () => setAnchorElProfile(null);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Courses', path: '/Courses' },
    { label: 'Registration', path: '/Registration' },
    { label: 'Instructors', path: '/Instructor' },
  ];

  const Search = styled('form')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha('#ffffff', 0.15),
    '&:hover': {
      backgroundColor: alpha('#ffffff', 0.25),
    },
    width: '100%',
    maxWidth: '250px',
    border: '1px solid #ccc',
    display: 'flex',
    alignItems: 'center',
    padding: '2px 8px',
  }));

  const SearchIconWrapper = styled('div')(() => ({
    padding: '0 12px',
    color: '#999',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }));

  const StyledInputBase = styled(InputBase)(() => ({
    color: 'inherit',
    width: '100%',
    paddingLeft: '30px',
  }));

  const drawerList = (
    <Box
      className="drawer"
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
    >
      <List>
        {navItems.map((item) => (
          <Link to={item.path} key={item.label} className="drawer-link">
            <ListItem button>
              <ListItemText primary={item.label} />
            </ListItem>
          </Link>
        ))}
        <ListItem button>
          <ListItemText primary="Contact" sx={{ color: 'white' }} />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <Box className="topbar">
        <Box className="social-icons">
          <IconButton onClick={() => window.open('https://facebook.com')} aria-label="Facebook">
            <FacebookIcon />
          </IconButton>
          <IconButton onClick={() => window.open('https://twitter.com')} aria-label="Twitter">
            <TwitterIcon />
          </IconButton>
          <IconButton onClick={() => window.open('https://instagram.com')} aria-label="Instagram">
            <InstagramIcon />
          </IconButton>
          <IconButton onClick={() => window.open('https://youtube.com/')} aria-label="YouTube">
            <YouTubeIcon />
          </IconButton>
        </Box>

        <Button
          variant="contained"
          color="primary"
          size="small"
          onClick={() => (window.location.href = '/Login')}
        >
          Login
        </Button>
      </Box>

      <AppBar id="color" className="navbar">
        <Toolbar className="navbar-toolbar">
          <Box className="logo">
            <img
              src="https://account.localiq.com/static/media/logo-localiq.42244804.svg"
              alt="logo"
              height={60}
              width={140}
            />
          </Box>

          <Box className="nav-links">
            {navItems.map((item) => (
              <Link to={item.path} key={item.label} className="nav-link">
                <Button variant="text">{item.label}</Button>
              </Link>
            ))}

            <Box
              onMouseEnter={handleContactMouseEnter}
              onMouseLeave={handleContactMouseLeave}
              className="nav-link"
            >
              <Button variant="text">Contact</Button>
              <Menu
                anchorEl={anchorElContact}
                open={Boolean(anchorElContact)}
                onClose={handleContactMouseLeave}
                MenuListProps={{ onMouseLeave: handleContactMouseLeave }}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                disableScrollLock
              >
                <MenuItem onClick={handleContactMouseLeave}>
                  <Link to="/Login" className="dropdown">Login</Link>
                </MenuItem>
                <MenuItem onClick={handleContactMouseLeave}>
                  <Link to="/Registration" className="dropdown">Sign Up</Link>
                </MenuItem>
                <MenuItem onClick={handleContactMouseLeave}>
                  <Link to="/Contact" className="dropdown">Contact</Link>
                </MenuItem>
              </Menu>
            </Box>
          </Box>

          <Box className="search-avatar">
            <Search className="searchbar">
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase placeholder="Search…" inputProps={{ 'aria-label': 'search' }} />
            </Search>

            <IconButton edge="end" aria-label="menu" onClick={toggleDrawer(true)}>
              <DehazeIcon />
            </IconButton>

            <Box
              onMouseEnter={handleProfileHover}
              onMouseLeave={handleProfileClose}
              className="avatar-container"
            >
              <Avatar sx={{ width: 32, height: 32  }}>M</Avatar>
              <Menu
                anchorEl={anchorElProfile}
                open={Boolean(anchorElProfile)}
                onClose={handleProfileClose}
                MenuListProps={{ onMouseLeave: handleProfileClose }}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                disableScrollLock
              >
                <MenuItem onClick={handleProfileClose}>
                  <Link to="/" className="dropdown-link">Account</Link>
                </MenuItem>
              </Menu>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      <Toolbar />
      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        {drawerList}
      </Drawer>
    </>
  );
}
