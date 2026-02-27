// Keep your imports unchanged
import * as React from 'react';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import './Home.css';
import { Link } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import { MdEmail } from "react-icons/md";
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube'; 

const images = [
  'https://educationusa.state.gov/sites/default/files/styles/carousel-full-bleed_1220x505/public/homepage_carousel_images_09.28.2021.png?itok=YaKjNTSv',
  'image2.jpg',
  'image3.jpg',
];

const courses = [
  {
    title: 'Web Development',
    info: 'Build responsive and dynamic web applications using HTML, CSS, JavaScript, and modern frameworks...',
    img: 'web.jpg'
  },
  {
    title: 'App Development',
    info: 'Create mobile applications for Android and iOS using React Native and Flutter...',
    img: 'app1.jpg'
  },
  {
    title: 'Digital Marketing',
    info: 'Learn SEO, social media marketing, content strategies, and analytics to grow brands online...',
    img: 'digital.jpg'
  },
  {
    title: 'Graphic Designing',
    info: 'Master Adobe tools and create visual assets for print and digital platforms...',
    img: 'graphic.jpg'
  },
  {
    title: 'UI/UX Design',
    info: 'Design intuitive interfaces using Figma, Adobe XD. Learn wireframes, prototypes, and design systems...',
    img: 'uiux.jpg'
  },
  {
    title: 'Data Science',
    info: 'Understand data analysis, visualization, Python, and machine learning techniques...',
    img: 'data.jpg'
  },
];

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(i => (i + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      <div id="image"><img src={images[currentImageIndex]} alt="education" className="backgroundimg" /></div>

      <div className="hero-content">
        <Typography className="same" variant="h2">
          Choose the <br />right theme for education
        </Typography>
        <Typography className="same" variant="h5">
          "The function of education is to teach one to think intensively and to think critically..."
        </Typography>
        <Button className="same hero-btn" variant="contained">Know more</Button>
      </div>

      <div id="courses">
        <h1 className="section-heading">Course Details</h1>
        <div className="course-grid">
          {courses.map((c, idx) => (
            <div key={idx} className="course-section">
              <img src={c.img} alt={c.title} className="course-img" />
              <div className="course-text">
                <Typography variant="h4" className="course-title">{c.title}</Typography>
                <Typography className="course-info">{c.info}</Typography>
                <Link to="Courses"><Button variant="contained" size="small">know more</Button></Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div id="instructor" className="instructor-container">
        <h1 className="section-heading">Our Instructors</h1>
        <p className="instructor-description">
          Our team of instructors brings together years of industry experience in various domains...
        </p>
        <div className="instructor-grid">
          {[
            { name: "Aman Gupta", expertise: "Java, Backend Development", experience: "6 years", content: "Experienced in building robust server-side applications and APIs using Java, Spring Boot, and databases." },
            { name: "Priya Sharma", expertise: "HTML, CSS, JavaScript", experience: "5 years", content: "Frontend developer with passion for responsive designs and interactive user interfaces." },
            { name: "Rahul Verma", expertise: "React, Node.js", experience: "7 years", content: "Full-stack engineer developing scalable applications with modern JavaScript tools." },
            { name: "Sneha Mehta", expertise: "UI/UX Design", experience: "6 years", content: "Designs intuitive digital products with Figma and Adobe XD focusing on usability." },
            { name: "Anil Desai", expertise: "Python, Data Science", experience: "8 years", content: "Leads projects in data analysis, ML and data-driven decision making." },
            { name: "Neha Rajput", expertise: "Frontend & Mobile", experience: "5 years", content: "Skilled in React Native and Flutter for cross-platform mobile development." }
          ].map((ins, i) => (
            <div className="instructor-card" key={i}>
              <h3>{ins.name}</h3>
              <p><strong>Expertise:</strong> {ins.expertise}</p>
              <p><strong>Experience:</strong> {ins.experience}</p>
              <p>{ins.content}</p>
              <Link to="/Instructor"><Button variant="contained" size="small">Know more</Button></Link>
            </div>
          ))}
        </div>
      </div>

      <h1 className="section-heading">About Us</h1>
      <div id="about">
        <div id="about1">
          <h1>About us</h1>
          <p>Want to get in touch? We Love to Hear from you.<br />Here’s how to reach us….</p>
        </div>
        <div id="about2"><img src='work.jpg' alt='about-img' /></div>
      </div>

      <div id="about3">
        {/* all paragraphs and headings unchanged */}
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
