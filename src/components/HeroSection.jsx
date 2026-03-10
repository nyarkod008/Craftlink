import React from "react";
import { Link } from "react-router-dom";
import "../styles/home.css";
import heroImage from "../assets/hero_image.png";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-bg-wrapper">
        <img src={heroImage} alt="Skilled artisan working" className="hero-bg-img" />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <h1>Connecting Customers with <span>Skilled Artisans</span></h1>
        <p>Post your job and find trusted artisans near you.</p>
        <div className="hero-buttons">
          <Link to="/login" className="btn-primary">Get Started</Link>
          <Link to="/about" className="btn-secondary">Learn More</Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
