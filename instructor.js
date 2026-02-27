import React from 'react';
import PropTypes from 'prop-types';
import './instructor.css';
import { Link } from 'react-router-dom';
import { Button ,TextField} from '@mui/material';
import IconButton from '@mui/material/IconButton';
import { MdEmail } from "react-icons/md";
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube'; 


const InstructorProfileCard = ({ instructor }) => {
  const {
    name,
    title,
    bio,
    subjectExpertise,
    experience,
    qualifications,
    rating,
    
  } = instructor;

  return (
    <div className="instructor-card">
      <h3 className="instructor-name">{name}</h3>
      <p className="instructor-title">{title}</p>
      <p className="instructor-bio">{bio}</p>

      <div className="expertise-section">
        <h4>Expertise:</h4>
        <ul className="expertise-list">
          {subjectExpertise.map((subject, index) => (
            <li key={index}>{subject}</li>
          ))}
        </ul>
      </div>

      <div className="qualifications-section">
        <h4>Qualifications & Experience:</h4>
        <p>{experience}</p>
        <p>{qualifications}</p>
      </div>

      {rating && <p className="instructor-rating">⭐ {rating}</p>}

      <button className="view-profile-button">View Full Profile</button>
    </div>
  );
};

InstructorProfileCard.propTypes = {
  instructor: PropTypes.shape({
    name: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    bio: PropTypes.string.isRequired,
    subjectExpertise: PropTypes.arrayOf(PropTypes.string).isRequired,
    experience: PropTypes.string.isRequired,
    qualifications: PropTypes.string.isRequired,
    rating: PropTypes.string,
    photoUrl: PropTypes.string.isRequired,
  }).isRequired,
};

export default function Review() {
  const instructors = [{
      name: "Dr. Anya Sharma",
      title: "Lead AI Instructor",
      bio: "Passionate about AI education with deep research experience.",
      subjectExpertise: ["Machine Learning", "Deep Learning", "Python"],
      experience: "12 years teaching experience",
      qualifications: "Ph.D. in AI - Stanford",
      rating: "4.9/5 (250+ Reviews)",
      
    },
    {
      name: "Mr. Rohan Mehta",
      title: "Cloud Computing Expert",
      bio: "AWS certified instructor with hands-on cloud deployment experience.",
      subjectExpertise: ["AWS", "Azure", "DevOps"],
      experience: "8 years experience",
      qualifications: "AWS Certified Solutions Architect",
      rating: "4.8/5 (180+ Reviews)",
      photoUrl: "https://via.placeholder.com/150/0000FF/FFFFFF?text=Rohan",
    },
    {
      name: "Ms. Priya Desai",
      title: "Full Stack Developer Trainer",
      bio: "Specializes in frontend/backend web development training.",
      subjectExpertise: ["React", "Node.js", "MongoDB", "HTML/CSS"],
      experience: "6 years experience",
      qualifications: "M.Tech in Computer Science",
      rating: "4.7/5 (210 Reviews)",
      photoUrl: "https://via.placeholder.com/150/008000/FFFFFF?text=Priya",
    },
    {
      name: "Mr. James Wilson",
      title: "Cybersecurity Analyst",
      bio: "Focused on ethical hacking and securing digital infrastructure.",
      subjectExpertise: ["Ethical Hacking", "Network Security", "Linux"],
      experience: "9 years industry experience",
      qualifications: "Certified Ethical Hacker (CEH)",
      rating: "4.6/5 (175 Reviews)",
      photoUrl: "https://via.placeholder.com/150/FF0000/FFFFFF?text=James",
    },
    {
      name: "Ms. Alisha Khan",
      title: "Data Analyst Mentor",
      bio: "Teaches data analysis techniques using real-world datasets.",
      subjectExpertise: ["Excel", "Power BI", "SQL", "Python"],
      experience: "5 years teaching experience",
      qualifications: "PG in Data Science - IIM Bangalore",
      rating: "4.9/5 (190 Reviews)",
      photoUrl: "https://via.placeholder.com/150/FFC107/000000?text=Alisha",
    },
    {
      name: "Dr. Vinod Patil",
      title: "Blockchain Instructor",
      bio: "Leads blockchain development courses and smart contract training.",
      subjectExpertise: ["Blockchain", "Solidity", "Ethereum"],
      experience: "7 years experience",
      qualifications: "Ph.D. in Distributed Computing",
      rating: "4.8/5 (130 Reviews)",
      photoUrl: "https://via.placeholder.com/150/6f42c1/FFFFFF?text=Vinod",
    },
    {
      name: "Ms. Neha Reddy",
      title: "Mobile App Development Trainer",
      bio: "Trains students in cross-platform app development using Flutter.",
      subjectExpertise: ["Flutter", "Dart", "Firebase"],
      experience: "4 years experience",
      qualifications: "B.Tech in IT",
      rating: "4.7/5 (110 Reviews)",
      photoUrl: "https://via.placeholder.com/150/17a2b8/FFFFFF?text=Neha",
    },
    {
      name: "Mr. Arjun Nair",
      title: "Backend Engineering Mentor",
      bio: "Backend system architect with scalable systems design experience.",
      subjectExpertise: ["Node.js", "Express.js", "PostgreSQL", "Docker"],
      experience: "10 years development experience",
      qualifications: "MCA from NIT Trichy",
      rating: "4.9/5 (220 Reviews)",
      photoUrl: "https://via.placeholder.com/150/343a40/FFFFFF?text=Arjun",
    },
    {
      name: "Mrs. Latha Srinivas",
      title: "UI/UX Design Instructor",
      bio: "Creative designer focusing on user-centric design approaches.",
      subjectExpertise: ["Figma", "Adobe XD", "UI/UX Research"],
      experience: "6 years experience",
      qualifications: "B.Des from NID",
      rating: "4.6/5 (95 Reviews)",
      photoUrl: "https://via.placeholder.com/150/FF69B4/000000?text=Latha",
    },
    {
      name: "Mr. Manish Gupta",
      title: "Java Programming Trainer",
      bio: "Core and advanced Java specialist with industry projects exposure.",
      subjectExpertise: ["Core Java", "Spring Boot", "Hibernate"],
      experience: "11 years experience",
      qualifications: "M.Tech in Software Engineering",
      rating: "4.8/5 (300+ Reviews)",
      photoUrl: "https://via.placeholder.com/150/007bff/FFFFFF?text=Manish",
    },
];

  return (
    <div>
    <div className="review-page">
      <h1 className="page-title">🌟 Meet Our Instructors</h1>
      <div className="instructor-grid">
        {instructors.map((instructor, index) => (
          <InstructorProfileCard key={index} instructor={instructor} />
        ))}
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