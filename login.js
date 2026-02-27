import { Button, Dialog, DialogTitle, TextField,DialogContent, DialogActions } from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useState } from 'react';
import './login.css';
import { Link } from 'react-router-dom';
import IconButton from '@mui/material/IconButton';
import { MdEmail } from "react-icons/md";
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube'; 


export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [formErrors, setFormErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validateField = (name, value) => {
    let error = '';
    if (name === 'email') {
      if (!value) error = 'Email is required';
      else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) error = 'Invalid email format';
    } else if (name === 'password') {
      if (!value) error = 'Password is required';
      else if (value.length < 6) error = 'Password must be at least 6 characters';
    }
    return error;
  };
 const [dialogOpen, setDialogOpen] = useState(false);
  const validateForm = () => {
    const errors = {};
    Object.entries(formData).forEach(([key, value]) => {
      const error = validateField(key, value);
      if (error) errors[key] = error;
    });
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Live error cleanup after submit
    if (submitted) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value)
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const errors = validateForm();
    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      console.log('Logging in with:', formData);
      // Perform login action here (e.g., API call)
      setDialogOpen(true);
      setFormData({ email: '', password: '' });
      setSubmitted(false);
    }
  };
    const handleCloseDialog = () => {
    setDialogOpen(false);
    
  };

  return (
    <div>
      <img
        src="https://account.localiq.com/static/media/logo-localiq.42244804.svg"
        alt="logo"
        height={70}
        width={150}
        style={{ marginLeft: '700px',marginTop:'-50px' }}
      />
      <div style={{ display: 'flex' }}>
        <img
          src="loginimg.jpg"
          alt="login visual"
          height="480"
          width="400"
          style={{  marginLeft: '350px' }}
        />

        <div id="demo">
          <form noValidate onSubmit={handleSubmit}>
            <AccountCircleIcon
              style={{ height: '80px', width: '50px', marginLeft: '130px' }}
            />
            <h2 style={{ marginLeft: '130px' }}>Login</h2>

            <TextField
              name="email"
              label="Email *"
              type="email"
              variant="outlined"
              style={{ marginTop: '20px', marginLeft: '30px', width: '300px' }}
              value={formData.email}
              onChange={handleChange}
              error={Boolean(formErrors.email)}
              helperText={formErrors.email}
            />

            <TextField
              name="password"
              label="Password *"
              type="password"
              variant="outlined"
              style={{ marginTop: '30px', marginLeft: '30px', width: '300px' }}
              value={formData.password}
              onChange={handleChange}
              error={Boolean(formErrors.password)}
              helperText={formErrors.password}
            />

            <Button
              variant="contained"
              type="submit"
              style={{
                marginTop: '40px',
                marginLeft: '30px',
                width: '300px'
              }}
            >
              Login
            </Button>
          </form>

          <div>
            <a href="/Registration" style={{ color: 'rgb(8, 161, 250)', textDecoration:'none' }}>
              <p style={{ marginLeft: '65px' }}>
                Don't have an account? Sign up…
              </p>
            </a>
            {/* Success Dialog */}
                  <Dialog  open={dialogOpen} onClose={handleCloseDialog}>
                    <DialogTitle >Login successful</DialogTitle>
                    <DialogContent >
                      You have successfully Login..!
                    </DialogContent >
                    <DialogActions>
                      <Button onClick={handleCloseDialog} autoFocus>
                        OK
                      </Button>
                    </DialogActions>
                  </Dialog>
          </div>
        </div>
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