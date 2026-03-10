import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-title">CraftLink</Link>
      
      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/#features">Features</Link>
        <Link to="/categories">Services</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="navbar-auth">
        <Link to="/login" className="login-btn">Login</Link>
        <Link to="/login" className="signup-btn">Sign Up</Link>
      </div>
    </header>
  );
};

export default Navbar;

