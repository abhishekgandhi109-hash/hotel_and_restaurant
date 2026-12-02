import React, { useState } from "react";
import { testimonialsData } from "../Data/siteData";
import "../innerPages.css";

export default function TestimonialsPage() {
  const [reviews, setReviews] = useState(testimonialsData);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [quote, setQuote] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    setReviews([{ name, city, tag: "Verified Guest", quote }, ...reviews]);
    setName("");
    setCity("");
    setQuote("");
  };

  return (
    <div>
      <section className="inner-banner">
        <div className="container">
          <p className="breadcrumb">Home / Testimonials</p>
          <h1>Guest Reviews &amp; Testimonials</h1>
        </div>
      </section>

      <section className="container page-section-pad">
        <div className="cards-3-grid">
          {reviews.map((r, i) => (
            <div key={i} className="info-luxury-card">
              <div>
                <span style={{ color: "#C88A2E" }}>★★★★★ • {r.tag}</span>
                <p className="review-quote">“{r.quote}”</p>
              </div>
              <div className="review-author">
                <strong>{r.name}</strong> — <span>{r.city}</span>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleAdd} className="review-form-box">
          <h2>Share Your Elite Escape Experience</h2>
          <div className="form-row-2">
            <input
              type="text"
              required
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="luxury-input"
            />
            <input
              type="text"
              required
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="luxury-input"
            />
          </div>
          <textarea
            rows="3"
            required
            placeholder="Write your review..."
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            className="luxury-input"
            style={{ marginBottom: "16px" }}
          />
          <button type="submit" className="btn-primary-dark" style={{ cursor: "pointer" }}>
            Publish Review
          </button>
        </form>
      </section>
    </div>
  );
}