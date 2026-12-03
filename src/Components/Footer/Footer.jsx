import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Clock } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="un-footer">
      <div className="container">
        <div className="un-footer-grid">
          <div>
            <h3>Elite Escape</h3>
            <p className="un-footer-sub">HOTEL &amp; RESTAURANT</p>
            <p className="un-footer-desc">
              Authentic Indian heritage hospitality, serene air-conditioned family
              rooms, and a 100% pure-vegetarian multi-cuisine restaurant.
            </p>
          </div>

          <div>
            <h4>Explore Pages</h4>
            <ul className="un-footer-links">
              <li><Link to="/" onClick={() => window.scrollTo(0, 0)}>• Home</Link></li>
              <li><Link to="/about" onClick={() => window.scrollTo(0, 0)}>• About Us</Link></li>
              <li><Link to="/why-choose-us" onClick={() => window.scrollTo(0, 0)}>• Why Choose Us</Link></li>
              <li><Link to="/facilities" onClick={() => window.scrollTo(0, 0)}>• Facilities</Link></li>
              <li><Link to="/menu" onClick={() => window.scrollTo(0, 0)}>• Menu</Link></li>
              <li><Link to="/rooms" onClick={() => window.scrollTo(0, 0)}>• Rooms</Link></li>
              <li><Link to="/gallery" onClick={() => window.scrollTo(0, 0)}>• Gallery</Link></li>
              <li><Link to="/testimonials" onClick={() => window.scrollTo(0, 0)}>• Testimonials</Link></li>
              <li><Link to="/faqs" onClick={() => window.scrollTo(0, 0)}>• FAQs</Link></li>
              <li><Link to="/contact" onClick={() => window.scrollTo(0, 0)}>• Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact Details</h4>
            <ul className="un-footer-contact">
              <li>
                <MapPin size={17} className="un-footer-icon" />
                <span>National Highway 48, Near Golden Chowkdi, Vadodara, Gujarat 390019</span>
              </li>
              <li>
                <Phone size={17} className="un-footer-icon" />
                <span>+91 98250 74120 / +91 98250 74121</span>
              </li>
              <li>
                <Clock size={17} className="un-footer-icon" />
                <span>Restaurant: 11 AM – 11 PM • Hotel: 24 Hours</span>
              </li>
            </ul>
          </div>
        </div>

        <p className="un-footer-bottom">
          © 2026 Elite Escape Hotel &amp; Restaurant. All rights reserved.
        </p>
      </div>
    </footer>
  );
}