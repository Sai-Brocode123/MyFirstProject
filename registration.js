import { Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useState } from 'react';
import './registration.css';
import { Link } from 'react-router-dom';
import IconButton from '@mui/material/IconButton';
import { MdEmail } from "react-icons/md";
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube'; 


export default function Registration() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    phone: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [dialogOpen, setDialogOpen] = useState(false);

  const validate = () => {
    const errors = {};

    if (!formData.username.trim()) {
      errors.username = 'Username is required';
    }

    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)) {
      errors.email = 'Invalid email format';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    if (!formData.phone) {
      errors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      errors.phone = 'Phone number must be 10 digits';
    }

    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate();
    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      console.log('Registration successful:', formData);
      setDialogOpen(true);
      setFormData({ username: '', email: '', password: '', phone: '' });
    }
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
  };

  return (
    <div>
    <div id="hibi">
      <form onSubmit={handleSubmit} noValidate>
         <img
        src="https://account.localiq.com/static/media/logo-localiq.42244804.svg"
        alt="logo"
        height={70}
        width={150}
        style={{ marginLeft: '130px' }}
      /><br/>
        <AccountCircleIcon style={{ height: '50px', width: '50px', marginLeft: '195px' }} />
        <h2 style={{ marginLeft: '75px', color: 'rgb(22, 157, 246)' }}>Welcome to Registration</h2>

        <TextField
          name="username"
          label="Username *"
          variant="outlined"
          required
          value={formData.username}
          onChange={handleChange}
          error={!!formErrors.username}
          helperText={formErrors.username}
          style={{ marginTop: '10px', marginLeft: '75px', width: '300px' }}
        />

        <TextField
          name="email"
          label="Email *"
          type="email"
          variant="outlined"
          required
          value={formData.email}
          onChange={handleChange}
          error={!!formErrors.email}
          helperText={formErrors.email}
          style={{ marginTop: '10px', marginLeft: '75px', width: '300px' }}
        />

        <TextField
          name="password"
          label="Password *"
          type="password"
          variant="outlined"
          required
          value={formData.password}
          onChange={handleChange}
          error={!!formErrors.password}
          helperText={formErrors.password}
          style={{ marginTop: '10px', marginLeft: '75px', width: '300px' }}
        />

        <TextField
          name="phone"
          label="Phone Number *"
          type="tel"
          variant="outlined"
          required
          value={formData.phone}
          onChange={handleChange}
          error={!!formErrors.phone}
          helperText={formErrors.phone}
          style={{ marginTop: '10px', marginLeft: '75px', width: '300px' }}
        />

        <Button
          type="submit"
          variant="contained"
          style={{ marginTop: '10px', marginLeft: '130px', height: '40px', width: '200px' }}
        >
          Register
        </Button>

        <a href="/Login" style={{ color: 'rgb(8, 161, 250)', textDecoration: 'none' }}>
          <p style={{ marginLeft: '120px' }}>Already have an account? Login</p>
        </a>
      </form>

      {/* Success Dialog */}
      <Dialog open={dialogOpen} onClose={handleCloseDialog}>
        <DialogTitle>Registration Successful</DialogTitle>
        <DialogContent>
          You have successfully registered!
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary" autoFocus>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>

     <div id="end">
              <div className="footer-logo-section">
                <img src="https://account.localiq.com/static/media/logo-localiq.42244804.svg" alt="logo" />
                <p>Cloud Technologies Transform your business<br/>a leading force in innovative software solutions<br/>in Visakhapatnam.</p>
              </div>
      
              <div className="footer-links">
                <h2>Useful Links</h2>
                <div className="footer-link-columns">
                  <p className="bubu">Courses</p>
                  <p className="bubu1">Instructor</p>
                  <p className="bubu">Registration</p>
                  <p className="bubu1">Login</p>
                  <p className="bubu">Contact</p>
                  <p className="bubu1">About</p>
                </div>
              </div>
      
              <div className="footer-contact">
                <Button variant="contained" size="large" id='but'>Contact Us</Button>
                <p id='pep'>Don’t miss our future updates! Get in touch!</p>
                <div className="email-subscribe">
                  <MdEmail className="email-icon" />
                  <TextField
                    id="input"
                    label="Enter Email"
                    variant="outlined"
                    slotProps={{ htmlInput: { sx: { color: "white" } } }}
                  />
                </div>
              </div>
      
              <div className="footer-socials">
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
              </div>
            </div>


    </div>
  );
}