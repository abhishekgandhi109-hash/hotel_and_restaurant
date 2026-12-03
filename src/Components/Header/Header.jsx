import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <Link to="/" className="logo-link">
        <img
          src="/Logo.png"
          alt="Elite Escape Hotel & Restaurant"
          className="header-logo"
        />
      </Link>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/rooms">Rooms</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Link to="/booking" className="book-btn">
        Book Now
      </Link>

    </header>
  );
};

export default Header;