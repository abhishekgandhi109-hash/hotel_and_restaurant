
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Heart,
  Utensils,
  Hotel,
  Sparkles,
} from "lucide-react";

import "../innerPages.css";
import "./About.css";

export default function AboutPage() {
  return (
    <div className="about-page">

      {/* HERO BANNER */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">
            <Sparkles size={15} />
            THE STORY OF ELITE ESCAPE
          </span>

          <p className="about-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            About Us
          </p>

          <h1>
            Our Heritage &
            <span> Hospitality Philosophy</span>
          </h1>

          <p className="about-hero-desc">
            Where timeless Indian traditions meet modern comfort
            and heartfelt hospitality.
          </p>
        </div>
      </section>

      {/* MAIN ABOUT SECTION */}
      <section className="about-main-section">

        <div className="about-main-container">

          {/* LEFT IMAGE */}
          <div className="about-image-column">

            <div className="about-main-image">
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85"
                alt="Luxury heritage hotel architecture"
              />
            </div>

            <div className="about-experience-card">
              <Award size={32} />

              <div>
                <strong>10+</strong>
                <span>Years of Excellence</span>
              </div>
            </div>

            <div className="about-image-caption">
              <span>ELITE ESCAPE</span>
              <p>A place to relax, reconnect and experience.</p>
            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="about-content">

            <span className="about-section-label">
              ATITHI DEVO BHAVA
            </span>

            <h2>
              A Sanctuary Built Around
              <span> Warmth, Purity & Tradition.</span>
            </h2>

            <div className="about-gold-line"></div>

            <p>
              Founded with a vision to redefine highway and
              destination hospitality in Gujarat,{" "}
              <strong>Elite Escape — Hotel & Restaurant</strong>{" "}
              embodies the harmony of a welcoming home and
              fine culinary artistry.
            </p>

            <p>
              We believe that every journey deserves a beautiful
              experience. From comfortable family accommodation
              to authentic vegetarian dining, every detail is
              thoughtfully designed to make our guests feel at home.
            </p>

            <p>
              Our dedicated 100% pure-vegetarian kitchen celebrates
              authentic Kathiyawadi comfort food, royal North Indian
              curries, South Indian classics and contemporary
              multi-cuisine favourites.
            </p>

            {/* FEATURES */}
            <div className="about-feature-list">

              <div className="about-feature">
                <div className="about-feature-icon">
                  <Hotel size={23} />
                </div>

                <div>
                  <h3>Comfortable Stays</h3>
                  <p>Peaceful rooms for families and travellers.</p>
                </div>
              </div>

              <div className="about-feature">
                <div className="about-feature-icon">
                  <Utensils size={23} />
                </div>

                <div>
                  <h3>100% Pure Vegetarian</h3>
                  <p>Authentic flavours prepared with care.</p>
                </div>
              </div>

              <div className="about-feature">
                <div className="about-feature-icon">
                  <Heart size={23} />
                </div>

                <div>
                  <h3>Heartfelt Hospitality</h3>
                  <p>Warm service that makes every guest special.</p>
                </div>
              </div>

            </div>

            {/* BUTTONS */}
            <div className="about-cta-group">

              <Link
                to="/rooms"
                className="about-primary-btn"
                onClick={() => window.scrollTo(0, 0)}
              >
                Explore Our Rooms
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/menu"
                className="about-secondary-btn"
                onClick={() => window.scrollTo(0, 0)}
              >
                Discover Our Menu
                <ArrowRight size={17} />
              </Link>

            </div>

          </div>

        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section className="about-philosophy">

        <div className="about-philosophy-inner">

          <span className="about-section-label">
            THE ELITE ESCAPE EXPERIENCE
          </span>

          <h2>
            More Than a Stay.
            <span> A Feeling of Belonging.</span>
          </h2>

          <p>
            Whether you are travelling with family, enjoying a
            delicious meal or taking a peaceful break on your
            journey, Elite Escape welcomes you with comfort,
            purity and traditional Indian warmth.
          </p>

          <Link
            to="/contact"
            className="about-philosophy-btn"
            onClick={() => window.scrollTo(0, 0)}
          >
            Get in Touch
            <ArrowRight size={17} />
          </Link>

        </div>

      </section>

    </div>
  );
}
