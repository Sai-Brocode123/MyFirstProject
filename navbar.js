import React, { useState } from "react";
import "./navbar.css";
import WhatsappIcon from '@mui/icons-material/WhatsApp';
import InstagramIcon from '@mui/icons-material/Instagram';
import TelegramIcon from '@mui/icons-material/Telegram';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SearchIcon from '@mui/icons-material/Search';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import { Link } from "react-router-dom";

const Navbar = () => {
  const [active, setActive] = useState("MEN");
  const [open, setOpen] = useState(false);
  const menuItems = [
    { label: "MEN" },
    { label: "COLLECTIONS"},
    { label: "NEW IN" },
    { label: "CASUAL WEAR" },
    { label: "MASTER" },
  ];

  const dropDowns = {
    MEN: ["T-Shirts", "Shirts", "Jeans"],
    COLLECTIONS: ["Frenzy Exclusive", "Everyday Essentials", "Formal Wear"],
    "NEW IN": ["Latest Drops", "Trending Now", "Just Arrived"],
    "CASUAL WEAR": ["Tees", "Shorts", "Lounge Pants"],
    MASTER:["Category" , "Sub-Category"]
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleSubmit = () => {
    /* you can process address value */
    handleClose();
  };

  const [dialog, setDialog] = useState({ open: false, title: "" });

  const openDialog = (title) => () => setDialog({ open: true, title });
  const closeDialog = () => setDialog({ open: false, title: "" });

  return (
    <>
      <div className="top-bar">
        <div className="socials">
          <a
            href="https://www.whatsapp.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsappIcon />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon />
          </a>
          <a
            href="https://web.telegram.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            <TelegramIcon />
          </a>
        </div>
        <div className="scroll-text">
          <marquee behavior="scroll" direction="left" scrollamount="6">
            🎉 First time? Get 10% off with code PENEW10 only on the app! Explore
            our latest drop 🎉
          </marquee>
        </div>
        <div className="top-icons">
           <Link to="/seller" id="link">
            <span style={{ color: "white" }}>
              <AccountCircleIcon /> Seller
            </span>
          </Link>
          <Link to="/login" id="link">
            <span style={{ color: "white" }}>
              <AccountCircleIcon /> Login
            </span>
          </Link>
          <span onClick={openDialog("Wishlist")}>
            <FavoriteBorderIcon /> Wishlist
          </span>
          <span onClick={openDialog("Cart")}>
            <ShoppingCartIcon /> Cart
          </span>
        </div>
      </div>

      <Dialog open={dialog.open} onClose={closeDialog}>
        <DialogTitle>{dialog.title}</DialogTitle>
        <DialogActions>
          <Button onClick={closeDialog}>Close</Button>
        </DialogActions>
      </Dialog>

      <nav className="main-navbar">
        <div className="logo-title-search">
          <div className="logo-container">
            <Link to="/">
              <img src="/logo.jpg" alt="logo" className="site-logo" />
            </Link>
          </div>
          <div className="title-search">
            <div className="search-container">
              <SearchIcon className="search-icon"/>
              <input
                type="text"
                placeholder="Search for products, brands and more"
                className="search-input"
              />
            </div>
          </div>
        </div>

        <ul className="nav-menu">
          {Array.isArray(menuItems) &&
            menuItems.map((item) => (
              <li
                key={item.label}
                className={`nav-item ${active === item.label ? "active" : ""}`}
                onMouseEnter={() => setActive(item.label)}
                onMouseLeave={() => setActive("")}
              >
                {item.label}
                <div
                  className={`dropdown ${
                    active === item.label ? "show" : ""
                  }`}
                >
                  <ul>
                    {Array.isArray(dropDowns?.[item.label]) &&
                      dropDowns[item.label].map((sub) => {
                        const subPath =
                          "/" +
                          item.label.toLowerCase().replace(/\s+/g, "-") +
                          "/" +
                          sub.toLowerCase().replace(/\s+/g, "-");
                        return (
                          <li key={sub}>
                            <Link to={subPath} className="nav-link">{sub}</Link>
                          </li>
                        );
                      })}
                  </ul>
                </div>
              </li>
            ))}
        </ul>

        <Button
          variant="contained"
          className="express-btn"
          onClick={handleOpen}
        >
          🚚 EXPRESS DELIVERY
          <br />
          <span>Select nearest store</span>
        </Button>
      </nav>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Welcome to Frienzy Ware Everyday Fashion!</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Delivery address"
            fullWidth
            variant="outlined"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            Submit
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Navbar;
