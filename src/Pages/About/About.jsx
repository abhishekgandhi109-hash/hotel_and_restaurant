import React from "react";
import { Link } from "react-router-dom";
import "../InnerPages.css";

export default function AboutPage() {
  return (
    <div>
      <section className="inner-banner">
        <div className="container">
          <p className="breadcrumb">Home / About Us</p>
          <h1>Our Heritage &amp; Hospitality Philosophy</h1>
        </div>
      </section>

      <section className="container page-section-pad about-grid">
        <div className="home-emblem-wrap">
          <div className="home-emblem-circle">
            <h1><span className="home-emblem-letters">Elite Escape</span></h1>
            <h2></h2>
            <p>10+ YEARS OF EXCELLENCE</p>
          </div>
        </div>

        <div className="about-content">
          <span className="section-eyebrow">Atithi Devo Bhava</span>
          <h2>A Sanctuary Built Around Warmth, Purity &amp; Tradition</h2>
          <p>
            Founded with a vision to redefine highway and destination hospitality
            in Gujarat, <strong>Elite Escape — Hotel &amp; Restaurant</strong>{' '}
            embodies the harmony of a welcoming home and fine culinary artistry.
          </p>
          <p>
            Our dedicated 100% pure-vegetarian kitchen celebrates authentic
            Kathiyawadi comfort food, royal North Indian curries, crisp South
            Indian classics, and contemporary global platters.
          </p>
          <div className="home-cta-group">
            <Link to="/rooms" className="btn-primary-dark" onClick={() => window.scrollTo(0, 0)}>
              View Our Rooms
            </Link>
            <Link to="/menu" className="btn-secondary-gold" onClick={() => window.scrollTo(0, 0)}>
              Explore Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}