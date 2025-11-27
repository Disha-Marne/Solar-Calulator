import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; 
import logo from "../pics/logo.jpg";

const Navbar = () => {
  return (
    <nav className="navbar-container-final">
       <section className="logo">
              <div className="logo-image">
                <img src={logo} alt="logo" />
              </div>
              </section>
      <ul className="navbar-links-final">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/calculator">Solar Calculator</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/scheme">Government Scheme</Link></li>
        <li><Link to="/services">Product and Services</Link></li>
        <li><Link to="/about">About us</Link></li>
      </ul>
      <Link to="/contact" className="contact-button-final">Contact</Link>
    </nav>
  );
};

export default Navbar;
