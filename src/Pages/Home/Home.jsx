import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  BedDouble,
  Utensils,
  Sparkles,
  Check,
  MapPin,
} from "lucide-react";

import { videoShowcaseDishes, roomsData } from "../Data/siteData";
import "./Home.css";

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStartX = useRef(0);

  const current = videoShowcaseDishes[activeSlide];

  const handleNext = () =>
    setActiveSlide((prev) => (prev + 1) % videoShowcaseDishes.length);

  const handlePrev = () =>
    setActiveSlide((prev) =>
      prev === 0 ? videoShowcaseDishes.length - 1 : prev - 1
    );

  // Keyboard Arrow Navigation (Video ke Step 2 jaisa)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Swipe / Drag Support
  const onPointerDown = (e) => {
    touchStartX.current = e.clientX || (e.touches && e.touches[0].clientX) || 0;
  };

  const onPointerUp = (e) => {
    const endX =
      e.clientX || (e.changedTouches && e.changedTouches[0].clientX) || 0;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  const isHotel = current.category.includes("HOTEL");

  return (
    <div className="un-video-home">
      {/* =================================================================== */}
      {/* 1. VIDEO-STYLE FULL-SCREEN INTERACTIVE HERO SHOWCASE (00:00-00:05)  */}
      {/* =================================================================== */}
      <section
        className="un-stage"
        style={{ background: current.bgGradient }}
        onMouseDown={onPointerDown}
        onMouseUp={onPointerUp}
        onTouchStart={onPointerDown}
        onTouchEnd={onPointerUp}
      >
        {/* Giant Background Watermark Word */}
        <div key={current.bgWord} className="un-stage-watermark">
          {current.bgWord}
        </div>

        {/* 3-Column Interactive Grid */}
        <div className="un-stage-grid">
          {/* Left Content */}
          <div key={`left-${current.id}`} className="un-stage-left un-fade-in">
            <div
              className="un-stage-pill"
              style={{ color: current.accent, borderColor: current.accent }}
            >
              {isHotel ? <BedDouble size={14} /> : <Utensils size={14} />}
              <span>
                {current.number} / {current.category}
              </span>
            </div>

            <h1 className="un-stage-title">{current.title}</h1>
            <p className="un-stage-tagline" style={{ color: current.accent }}>
              {current.tagline}
            </p>
            <p className="un-stage-desc">{current.desc}</p>

            <div className="un-stage-cta-row">
              <div>
                <span className="un-stage-price">{current.price}</span>
                <span className="un-stage-unit">{current.unit}</span>
              </div>

              <Link
                to={current.ctaLink}
                onClick={() => window.scrollTo(0, 0)}
                className="un-stage-btn"
                style={{ backgroundColor: current.accent }}
              >
                <span>{current.ctaText}</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Center Floating Image */}
          <div className="un-stage-center">
            <div
              key={`img-${current.id}`}
              className="un-floating-visual un-pop-in"
              style={{ boxShadow: `0 0 90px ${current.accent}44` }}
            >
              <img src={current.img} alt={current.title} draggable="false" />
            </div>
          </div>

          {/* Right Glass Details Panel */}
          <div key={`right-${current.id}`} className="un-stage-right un-fade-in">
            <div className="un-glass-box">
              <div className="un-glass-head">
                <Sparkles size={15} style={{ color: current.accent }} />
                <span>HIGHLIGHTS &amp; SPECS</span>
              </div>

              {current.specs.map((item) => (
                <div key={item.label} className="un-glass-row">
                  <span className="un-glass-label">{item.label}</span>
                  <span className="un-glass-val">{item.value}</span>
                </div>
              ))}

              <div className="un-glass-foot">
                <Check size={15} style={{ color: current.accent }} />
                <span>100% Pure-Veg &amp; Heritage Comfort</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Circular Thumbnails + Progress Bar */}
        <div className="un-dock-wrap">
          <div className="un-dock-controls">
            <button
              onClick={handlePrev}
              className="un-dock-arrow"
              aria-label="Previous"
            >
              <ChevronLeft size={19} />
            </button>

            <div className="un-dock-thumbs">
              {videoShowcaseDishes.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSlide(idx)}
                  className={`un-dock-thumb ${
                    idx === activeSlide ? "active" : ""
                  }`}
                  style={{
                    borderColor:
                      idx === activeSlide
                        ? item.accent
                        : "rgba(255,255,255,0.22)",
                  }}
                  title={item.title}
                >
                  <img src={item.img} alt={item.title} />
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              className="un-dock-arrow"
              aria-label="Next"
            >
              <ChevronRight size={19} />
            </button>
          </div>

          <div className="un-dock-progress">
            <div
              className="un-dock-fill"
              style={{
                width: `${
                  ((activeSlide + 1) / videoShowcaseDishes.length) * 100
                }%`,
                backgroundColor: current.accent,
              }}
            />
          </div>
          <span className="un-swipe-hint">SWIPE OR USE ARROWS TO EXPLORE</span>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. EDITORIAL "THE EXPERIENCE" + COLORED CARDS (Video 00:06 - 00:07) */}
      {/* =================================================================== */}
      <section className="un-editorial-section">
        <div className="container">
          <div className="un-editorial-header">
            <h2 className="un-big-editorial-title">
              THE
              <br />
              <span>EXPERIENCE</span>
            </h2>
            <div className="un-editorial-right">
              <p>
                Welcome to <strong>Elite Escape — Hotel &amp; Restaurant</strong>.
                Where handcrafted heritage suites and a 100% pure-vegetarian
                multi-cuisine kitchen meet under one golden roof.
              </p>
              <div className="un-editorial-links">
                <Link
                  to="/rooms"
                  onClick={() => window.scrollTo(0, 0)}
                  className="btn-primary-dark"
                >
                  All Heritage Rooms
                </Link>
                <Link
                  to="/menu"
                  onClick={() => window.scrollTo(0, 0)}
                  className="btn-secondary-gold"
                >
                  Full 28-Course Menu
                </Link>
              </div>
            </div>
          </div>

          {/* 3 Colored Signature Showcase Cards (Video ke 00:07 frame jaisa) */}
          <div className="un-colored-cards-grid">
            <div
              className="un-color-card"
              style={{
                background: "linear-gradient(155deg, #4A2E1B 0%, #24140B 100%)",
              }}
            >
              <span className="un-card-tag" style={{ color: "#E5B24C" }}>
                HERITAGE SUITES
              </span>
              <div className="un-card-img-box">
                <img src={roomsData[0].img} alt={roomsData[0].name} />
              </div>
              <div className="un-card-bottom">
                <div>
                  <h3>{roomsData[0].name}</h3>
                  <p>From {roomsData[0].price} / night</p>
                </div>
                <Link
                  to="/rooms"
                  onClick={() => window.scrollTo(0, 0)}
                  className="un-card-circle-btn"
                  style={{ backgroundColor: "#E5B24C" }}
                >
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            <div
              className="un-color-card"
              style={{
                background: "linear-gradient(155deg, #5E3812 0%, #291605 100%)",
              }}
            >
              <span className="un-card-tag" style={{ color: "#F6C95E" }}>
                PURE-VEG THALI
              </span>
              <div className="un-card-img-box">
                <img
                  src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80"
                  alt="Maharaja Punjabi Thali"
                />
              </div>
              <div className="un-card-bottom">
                <div>
                  <h3>Maharaja Thali</h3>
                  <p>₹340 • 9 Royal Courses</p>
                </div>
                <Link
                  to="/menu"
                  onClick={() => window.scrollTo(0, 0)}
                  className="un-card-circle-btn"
                  style={{ backgroundColor: "#F6C95E" }}
                >
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            <div
              className="un-color-card"
              style={{
                background: "linear-gradient(155deg, #1E422E 0%, #0D1F15 100%)",
              }}
            >
              <span className="un-card-tag" style={{ color: "#8EE3AC" }}>
                GROUP &amp; FAMILY STAY
              </span>
              <div className="un-card-img-box">
                <img src={roomsData[2].img} alt={roomsData[2].name} />
              </div>
              <div className="un-card-bottom">
                <div>
                  <h3>8 Bed AC Room</h3>
                  <p>From {roomsData[2].price} / night</p>
                </div>
                <Link
                  to="/rooms"
                  onClick={() => window.scrollTo(0, 0)}
                  className="un-card-circle-btn"
                  style={{ backgroundColor: "#8EE3AC" }}
                >
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. GIANT HORIZONTAL MARQUEE TICKER (Video 00:08 frame jaisa)        */}
      {/* =================================================================== */}
      <section className="un-giant-ticker">
        <div className="un-ticker-track">
          <span>ROYAL SUITES</span>
          <span className="un-ticker-dot">✦</span>
          <span>PUNJABI THALI</span>
          <span className="un-ticker-dot">✦</span>
          <span>KATHIYAWADI</span>
          <span className="un-ticker-dot">✦</span>
          <span>TANDOORI KHAJANA</span>
          <span className="un-ticker-dot">✦</span>
          <span>8 BED FAMILY ROOM</span>
          <span className="un-ticker-dot">✦</span>
          <span>ROYAL SUITES</span>
          <span className="un-ticker-dot">✦</span>
          <span>PUNJABI THALI</span>
          <span className="un-ticker-dot">✦</span>
          <span>KATHIYAWADI</span>
          <span className="un-ticker-dot">✦</span>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. QUICK LOCATION & DIRECT RESERVATION STRIP                        */}
      {/* =================================================================== */}
      <section className="container un-bottom-cta">
        <div className="un-bottom-banner">
          <div>
            <span className="un-banner-eyebrow">
              <MapPin size={14} /> NH-48 HIGHWAY • GOLDEN CHOWKDI, VADODARA
            </span>
            <h2>Ready for a Royal Stay or Family Feast?</h2>
          </div>
          <Link
            to="/contact"
            onClick={() => window.scrollTo(0, 0)}
            className="btn-primary-dark"
          >
            <span>Book Room or Table</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}