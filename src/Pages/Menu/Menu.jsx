import React, { useState, useEffect, useRef } from "react";

import { Link } from "react-router-dom";

import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import {
  wholeTableMenu,
  luxuryMenuSlides,
  royalSpices,
} from "../Data/siteData";

import "./Menu.css";
export default function MenuPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredDish, setHoveredDish] = useState(wholeTableMenu[0]);
  const [selectedTab, setSelectedTab] = useState("All");
  const [jainOnly, setJainOnly] = useState(false);
  const menuListRef = useRef(null);

  const current = luxuryMenuSlides[activeIdx];

  const handleNext = () =>
    setActiveIdx((prev) => (prev + 1) % luxuryMenuSlides.length);

  const handlePrev = () =>
    setActiveIdx((prev) =>
      prev === 0 ? luxuryMenuSlides.length - 1 : prev - 1
    );

  // Keyboard Arrow Control (Video ke 00:01 - 00:15 jaisa)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const scrollToMenuTable = () => {
    menuListRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const tabs = [
    "All",
    "Mains & Biryani",
    "Tandoor & Kebabs",
    "Kathiyawadi Special",
    "Breads & Beverages",
  ];

  const filteredMenu = wholeTableMenu.filter((item) => {
    if (selectedTab !== "All" && item.category !== selectedTab) return false;
    if (jainOnly && !item.jain) return false;
    return true;
  });

  return (
    <div className="obsidian-menu-page">
      {/* =================================================================== */}
      {/* 1. FULL-SCREEN DARK LUXURY SHOWCASE (Video 00:01 - 00:15)            */}
      {/* =================================================================== */}
      <section className="obs-hero">
        {/* Giant Background Golden Watermark Word */}
        <div key={current.watermark} className="obs-watermark">
          {current.watermark}
        </div>

        <div className="obs-hero-inner">
          {/* Left Typography Column */}
          <div key={`info-${current.id}`} className="obs-left obs-fade-up">
            <span className="obs-num">{current.num}</span>
            <p className="obs-sub">{current.subtitle}</p>
            <h1 className="obs-title">{current.title}</h1>
            <p className="obs-desc">{current.desc}</p>

            <div className="obs-price-row">
              <span className="obs-price">{current.price}</span>
              <button onClick={scrollToMenuTable} className="obs-scroll-link">
                <span>TO THE MENU</span>
                <ArrowDown size={14} />
              </button>
            </div>
          </div>

          {/* Center Floating Dish Image */}
          <div className="obs-center">
            <div key={`dish-${current.id}`} className="obs-dish-frame obs-zoom-in">
              <img src={current.img} alt={current.title} />
              <div className="obs-dish-vignette" />
            </div>
          </div>

          {/* Right Slide Selector Dots */}
          <div className="obs-right-nav">
            {luxuryMenuSlides.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setActiveIdx(idx)}
                className={`obs-dot-btn ${idx === activeIdx ? "active" : ""}`}
                title={slide.title}
              >
                <span>{slide.num}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Prev / Next Controls & Hint */}
        <div className="obs-bottom-bar">
          <span className="obs-hint">SCROLL TO SAVOR THE MENU • 100% PURE VEG</span>
          <div className="obs-arrows">
            <button onClick={handlePrev} aria-label="Previous Dish">
              <ChevronLeft size={18} />
            </button>
            <button onClick={handleNext} aria-label="Next Dish">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. EDITORIAL CRAFT STORY & ELEVEN SPICES (Video 00:16 - 00:22)      */}
      {/* =================================================================== */}
      <section className="obs-story-section">
        <div className="obs-container">
          <p className="obs-story-quote">
            Every handi starts the night before.{" "}
            <span>
              Paneer rests in saffron yoghurt and Kashmiri chilli, aged basmati
              is washed until the water runs clear, and eleven whole spices are
              toasted until the kitchen smells like a royal wedding.
            </span>
          </p>

          <div className="obs-spices-grid">
            <div className="obs-spices-left">
              <span className="obs-gold-eyebrow">HAND-ROASTED AT DAWN</span>
              <h2>
                Eleven spices.
                <br />
                <span>Toasted every morning.</span>
              </h2>
              <div className="obs-spice-visual">
                <img
                  src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80"
                  alt="Whole Indian Spices"
                />
              </div>
            </div>

            <div className="obs-spices-list">
              {royalSpices.map((sp, i) => (
                <div key={sp.name} className="obs-spice-row">
                  <span className="obs-spice-idx">0{i + 1}</span>
                  <div>
                    <h3>{sp.name}</h3>
                    <p>{sp.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. "MADE FOR THE WHOLE TABLE." INTERACTIVE MENU (Video 00:23-00:24) */}
      {/* =================================================================== */}
      <section ref={menuListRef} className="obs-table-menu-section">
        <div className="obs-container">
          <div className="obs-table-head">
            <h2>
              Made for
              <br />
              <span>the whole table.</span>
            </h2>

            <div className="obs-table-filters">
              <div className="obs-tabs">
                {tabs.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTab(t)}
                    className={`obs-tab ${selectedTab === t ? "active" : ""}`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <label className="obs-jain-check">
                <input
                  type="checkbox"
                  checked={jainOnly}
                  onChange={(e) => setJainOnly(e.target.checked)}
                />
                <span>Jain-Friendly Only</span>
              </label>
            </div>
          </div>

          <div className="obs-interactive-split">
            {/* Left Interactive Dish List */}
            <div className="obs-dish-list">
              {filteredMenu.map((dish) => (
                <div
                  key={dish.name}
                  onMouseEnter={() => setHoveredDish(dish)}
                  onClick={() => setHoveredDish(dish)}
                  className={`obs-list-row ${
                    hoveredDish?.name === dish.name ? "active" : ""
                  }`}
                >
                  <div>
                    <div className="obs-list-title-wrap">
                      <h3>{dish.name}</h3>
                      {dish.jain && <span className="obs-jain-pill">JAIN</span>}
                    </div>
                    <p>{dish.desc}</p>
                  </div>
                  <span className="obs-list-price">{dish.price}</span>
                </div>
              ))}
            </div>

            {/* Right Sticky Preview Card */}
            {hoveredDish && (
              <div className="obs-preview-box">
                <div className="obs-preview-img">
                  <img src={hoveredDish.img} alt={hoveredDish.name} />
                </div>
                <div className="obs-preview-info">
                  <span className="obs-gold-eyebrow">{hoveredDish.category}</span>
                  <h3>{hoveredDish.name}</h3>
                  <p>{hoveredDish.desc}</p>
                  <div className="obs-preview-bottom">
                    <span className="obs-price">{hoveredDish.price}</span>
                    <Link
                      to="/contact"
                      onClick={() => window.scrollTo(0, 0)}
                      className="obs-reserve-btn"
                    >
                      <span>Reserve Table</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. 3-CARD SIGNATURE SHOWCASE & CLOSING BANNER (Video 00:25 - 00:27) */}
      {/* =================================================================== */}
      <section className="obs-cards-section">
        <div className="obs-container">
          <div className="obs-trio-grid">
            {luxuryMenuSlides.slice(1, 4).map((card) => (
              <div key={card.id} className="obs-trio-card">
                <img src={card.img} alt={card.title} />
                <div className="obs-trio-overlay">
                  <span>{card.num}</span>
                  <h3>{card.title}</h3>
                  <p>{card.price}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="obs-closing-banner">
            <Sparkles size={22} className="obs-sparkle" />
            <h2>
              Butter. <span>Ghee.</span> Patience.
            </h2>
            <p>Come lift the lid at Elite Escape Pure-Veg Restaurant.</p>
            <Link
              to="/contact"
              onClick={() => window.scrollTo(0, 0)}
              className="obs-reserve-btn"
            >
              <span>Book Your Dining Table</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}