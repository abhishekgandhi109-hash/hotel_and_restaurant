
import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">

      {/* LOGO */}
      <Link to="/" className="logo-link">
        <img
          src="/Logo.png"
          alt="Elite Escape Hotel & Restaurant"
          className="header-logo"
        />
      </Link>

      {/* NAVIGATION LINKS */}
      <nav className="nav-links">

        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/facilities">Facilities</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/rooms">Rooms</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/testimonials">Testimonials</Link>
        <Link to="/faqs">FAQs</Link>
        <Link to="/why-choose-us">Why Choose Us</Link>
        <Link to="/contact">Contact</Link>

      </nav>

      {/* BOOK NOW BUTTON */}
      <Link to="/booking" className="book-btn">
        Book Now
      </Link>

    </header>
  );
};

export default Header;
