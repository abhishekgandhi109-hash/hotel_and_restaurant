import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <Link to="/" className="logo-link">
  <img 
    src="/logo1.jpeg" 
    alt="Elite Escape Hotel & Restaurant" 
    className="header-logo" 
  />
</Link>

      {/* Baaki aapke navigation links aur Book Now button */}
    </header>
  );
};

export default Header;