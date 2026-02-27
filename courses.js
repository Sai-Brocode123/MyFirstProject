// src/components/Courses.jsx
import { useEffect } from 'react';
import { Avatar, Button } from '@mui/material';
import './courses.css';
import IconButton from '@mui/material/IconButton';
import './Home.css';
import { Link } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import { MdEmail } from "react-icons/md";
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube'; 

export default function Courses() {
  useEffect(() => {
    setTimeout(() => {
      if (window.Swiper) {
        new window.Swiper('.swiper', {
          slidesPerView: 'auto',
          spaceBetween: 20,
          loop: true,
          speed: 3000,
          autoplay: { delay: 0, disableOnInteraction: false },
          freeMode: true,
          grabCursor: true,
          pagination: { el: '.swiper-pagination', clickable: true },
        });
      } else console.warn('Swiper not loaded');
    }, 0);
  }, []);

  const slides = [
    {
      title: 'HTML & CSS For User Interface',
      desc: 'HTML and CSS are scripting languages used to create a web page  applications. HTML provides web page structure,.',
      img: 'https://hippoclouds.com/wp-content/uploads/2024/02/course_img.jpeg',
      author: 'Jessica Chen',
      mentor: 'Dr. Emma Reed',
      experience: '8 years in frontend development and UI/UX design.'
    },
    {
      title: 'Frontend Frameworks 2025',
      desc: 'In front‑end development ... Vue.',
      img: 'https://hippoclouds.com/wp-content/uploads/2024/02/course_img-5.jpeg',
      author: 'Alex Smith',
      mentor: 'Mr. Raj Patel',
      experience: '10 years working with React, Angular, and Vue in enterprise projects.'
    },
    {
      title: 'JavaScript Essentials',
      desc: 'JavaScript is the backbone ... Node. js,.',
      img: 'https://hippoclouds.com/wp-content/uploads/2024/02/course_img-4.jpeg',
      author: 'Maria Lopez',
      mentor: 'Ms. Maria Gonzales',
      experience: '7 years as a full-stack JS engineer and instructor.'
    },
    {
      title: 'Responsive Web Design',
      desc: 'Responsive web design ... multi-device web.',
      img: 'https://hippoclouds.com/wp-content/uploads/2024/02/course_img.jpeg',
      author: 'Nina Patel',
      mentor: 'Dr. Lucy Wang',
      experience: '9 years crafting responsive and accessible web experiences.'
    },
    {
      title: 'React with Hooks',
      desc: 'A React Hook is a special function ... within components..',
      img: 'https://hippoclouds.com/wp-content/uploads/2024/02/course_img.jpeg',
      author: 'Daniel Kim',
      mentor: 'Mr. David Kim',
      experience: '6 years building scalable React applications.'
    },
    {
      title: 'Node.js & Backend',
      desc: 'Learn server‑side JavaScript, building REST APIs, working with Express, databases, and deployment.',
      img: 'https://hippoclouds.com/wp-content/uploads/2024/02/course_img-4.jpeg',
      author: 'Priya Desai',
      mentor: 'Ms. Aisha Khan',
      experience: '8 years architecting backend systems with Node.js.'
    },
    {
      title: 'UI/UX Design Fundamentals',
      desc: 'Understand layout, accessibility, color theory, and prototyping.',
      img: 'https://hippoclouds.com/wp-content/uploads/2024/02/course_img.jpeg',
      author: 'Jordan Davis',
      mentor: 'Prof. Michael Lee',
      experience: '12 years teaching design and running UX projects.'
    },
  ];

  return (
    <div className="main">
      <h2 className="ani">FEATURED COURSES</h2>
      <h1 className="ani1">Welcome to our Skill Development Program</h1>

      <div id="main2">
        <div className="info">
          <h3 className="text">100% Job Assistance</h3>
          <p style={{padding:'15px'}}>We have an excellent placement record. Every year we create around 10,000 new job opportunities across the country.</p>
        </div>
        <div className="info">
          <h3 className="text">Skilled Lecturers</h3>
          <p style={{padding:'15px'}}>We focus on quality teaching, learning, research, discovery, and engagement aiming to create impact.</p>
        </div>
        <div className="info">
          <h3 className="text">Real-Time Projects</h3>
          <p style={{padding:'15px'}}>We provide real-time projects by expert trainers with in-depth implementation and usage.</p>
        </div>
      </div>

      <div className="swiper">
        <div className="swiper-wrapper">
          {slides.map((slide, i) => (
            <div className="swiper-slide" key={i}>
              <div className="card">
                <img src={slide.img} alt={slide.title} />
                <div className="card-content">
                  <p><b>{slide.title}</b></p>
                  <p className="desc">{slide.desc}</p>
                  <hr />
                  <div className="author">
                    <Avatar alt={slide.author} />
                    <span><b>{slide.author}</b></span>
                  </div>
                  <Button size="small" variant="contained" style={{backgroundColor:'rgb(8,161,250)',borderRadius:'10px',marginTop:'10px'}}>Read More</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* <div className="swiper-pagination"></div> */}
      </div>

      <div className="course-details">
        <h2>About Each Course</h2>
        {slides.map((c, i) => (
          <div className="course-detail" key={i}>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
            <p><strong>Mentored by:</strong> {c.mentor}</p>
            <p><strong>Experience:</strong> {c.experience}</p>
            <Button variant="contained" size="large" style={{marginLeft:'720px', borderRadius:'5px'}}>Contact</Button>
          </div>
        ))}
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
