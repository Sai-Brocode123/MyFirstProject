import { Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { useState } from 'react';
import './contact.css';
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { MdLocationOn } from "react-icons/md";
import { FaFacebook } from "react-icons/fa6";
import { AiFillTwitterCircle } from "react-icons/ai";
import { GrYoutube } from "react-icons/gr";
import { FaInstagramSquare } from "react-icons/fa";
import { AiOutlineCopyrightCircle } from "react-icons/ai";






export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [dialogOpen, setDialogOpen] = useState(false);

  const validate = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)) {
      errors.email = 'Invalid email format';
    }
    if (!formData.contact || !/^\d{10}$/.test(formData.contact)) {
      errors.contact = 'Valid 10-digit contact number required';
    }
    if (!formData.message.trim()) errors.message = 'Message is required';
    return errors;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errors = validate();
    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      console.log('Form submitted:', formData);
      setDialogOpen(true);
      setFormData({ name: '', email: '', contact: '', message: '' });
    }
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
  };

  return (
    <div>
      <div id="imagespace">
        <img
          src="imagecontact.jpg"
          height="350px"
          width="100%"
          alt="img"
          style={{ position: 'absolute', zIndex: '-1' }}
        />
        <center>
          <h1 style={{ color: 'white', fontSize: '45px', marginTop: '-10px' }}>
            Contact us
          </h1>
        </center>
      </div>

      <div id="user">
        <div id="one">
          <img
            src="contactimgs.jpg"
            alt="contactimg"
            style={{ height: '100%', width: '100%', borderRadius: '5px' }}
          />
        </div>

        <div id="two">
          <img
            src="https://account.localiq.com/static/media/logo-localiq.42244804.svg"
            alt="logo"
            height={50}
            width={100}
            style={{ marginLeft: '120px' }}
          />
          <p style={{ marginLeft: '20px', fontSize: '18px', color: 'rgb(8, 161, 250)' }}>
            We Are Here To Help ...??
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <TextField
              name="name"
              type="text"
              label="Name"
              variant="outlined"
              required
              value={formData.name}
              onChange={handleChange}
              error={!!formErrors.name}
              helperText={formErrors.name}
              style={{ marginTop: '5px', marginLeft: '25px', width: '300px' }}
            />

            <TextField
              name="email"
              type="email"
              label="Email"
              variant="outlined"
              required
              value={formData.email}
              onChange={handleChange}
              error={!!formErrors.email}
              helperText={formErrors.email}
              style={{ marginTop: '20px', marginLeft: '25px', width: '300px' }}
            />

            <TextField
              name="contact"
              type="tel"
              label="Contact Number"
              variant="outlined"
              required
              value={formData.contact}
              onChange={handleChange}
              error={!!formErrors.contact}
              helperText={formErrors.contact}
              style={{ marginTop: '20px', marginLeft: '25px', width: '300px' }}
            />

            <textarea
              name="message"
              placeholder="Type Your Message here.."
              value={formData.message}
              onChange={handleChange}
              style={{
                marginLeft: '25px',
                height: '100px',
                width: '300px',
                marginTop: '18px',
                borderColor: formErrors.message ? 'red' : '#c4c4c4',
                padding: '10px',
                borderRadius: '4px',
                fontFamily: 'Arial'
              }}
            />
            {formErrors.message && (
              <div style={{ color: 'red', marginLeft: '25px', fontSize: '12px' }}>
                {formErrors.message}
              </div>
            )}

            <Button
              type="submit"
              variant="contained"
              style={{
                marginTop: '10px',
                marginLeft: '80px',
                height: '30px',
                width: '200px'
              }}
            >
              Submit
            </Button>
          </form>
        </div>
      </div>

      <div id="map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.155171663514!2d83.33183087494325!3d17.737326283210773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3943727cc09ab7%3A0xabce0c649c21216a!2sVidhuras%20AI%20Soft%20Technologies!5e0!3m2!1sen!2sin!4v1752129077786!5m2!1sen!2sin"
          title="vidhuras"
          width="100%"
          height="100%"
          style={{ border: '0' }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* Success Dialog */}
      <Dialog open={dialogOpen} onClose={handleCloseDialog}>
        <DialogTitle>Message Sent</DialogTitle>
        <DialogContent>
          Thank you for contacting us! Our staff will respond within 24 hours.
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} autoFocus>
            OK
          </Button>
        </DialogActions>
      </Dialog>
      <div id='footer'>
             
         <div id='one1'>
            
            <IoCall style={{height:'50px',width:'50px',marginTop:'10px', color:'rgba(10, 11, 11, 1)'}}/><br/>
            <p><b>+918639547950</b></p>
            <p><b>+918637289333</b></p>
         </div>
         <div id='two2'>
             <MdEmail style={{height:'50px',width:'50px',marginTop:'10px',color:'rgba(8, 9, 9, 1)'}} />
             <p><b>@ mollisurendrasai@gmail.com</b></p>
         </div>
         <div id='three3'>
            <MdLocationOn style={{height:'50px',width:'50px',color:'rgba(7, 11, 11, 1)'}} />
            <p style={{fontSize:'15px'}}><b> Adress:</b>Plot No 148, near Ushodaya Jn, Ushodaya Junction, Sector 8, MVP Colony, Visakhapatnam, Andhra Pradesh 530017</p>

         </div>
      </div>
      <div id='kin'>
        <FaFacebook style={{height:'25px', width:'25px', marginTop:'10px',marginLeft:'200px'}} /><span style={{color:'white', marginTop:'1px'}}>Facebook</span>
        <AiFillTwitterCircle style={{height:'25px', width:'25px', marginTop:'10px',marginLeft:'50px'}}/><span style={{color:'white', marginTop:'15px',}}>Twitter</span>
        <GrYoutube style={{height:'25px', width:'25px', marginTop:'10px',marginLeft:'50px'}}/><span style={{color:'white', marginTop:'15px',}}>TouTube</span>
        <FaInstagramSquare style={{height:'25px', width:'25px', marginTop:'15px',marginLeft:'50px'}}/><span style={{color:'white', marginTop:'15px',}}>Instagram</span>
        <AiOutlineCopyrightCircle style={{marginLeft:'320px'}} /><span style={{color:'white'}}> 2025 Nicepage Free Website Builder Software-All Rights Reserved</span>

      </div>
    </div>
  );
}