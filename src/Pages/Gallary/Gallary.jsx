import React, { useState } from "react";
import { galleryPhotos } from "../Data/siteData";
import "../innerPages.css";

export default function GalleryPage() {
  const [cat, setCat] = useState("all");
  const [selectedImg, setSelectedImg] = useState(null);

  const photos =
    cat === "all"
      ? galleryPhotos
      : galleryPhotos.filter((p) => p.category.toLowerCase() === cat);

  return (
    <div className="gallery-page-wrapper">
      {/* Minimalist Top Header */}
      <section className="inner-banner-clean">
        <div className="container">
          <p className="breadcrumb">Home / Gallery</p>
          <h1>Visual Gallery &amp; Ambience</h1>
        </div>
      </section>

      {/* Main Gallery Section */}
      <section className="container page-section-pad">
        {/* Centered Filter Tabs + View All Button */}
        <div className="filter-header-row">
          <div className="filter-spacer"></div>
          
          <div className="filter-pills-group">
            {["all", "rooms", "dining", "architecture"].map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`filter-pill-btn ${cat === c ? "active" : ""}`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="view-all-wrapper">
            {cat !== "all" && (
              <button
                onClick={() => setCat("all")}
                className="view-all-link"
              >
                View All <span>&rsaquo;</span>
              </button>
            )}
          </div>
        </div>

        {/* 3-Column Bento Grid */}
        <div className="gallery-grid-modern">
          {photos.map((item, i) => (
            <div
              key={i}
              className="gallery-card-modern"
              onClick={() => setSelectedImg(item)}
            >
              <img src={item.src} alt={item.title} loading="lazy" />
              <div className="gallery-gradient-overlay">
                <span className="gallery-tag">{item.category}</span>
                <h3 className="gallery-title">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal (Photo par click karne par badi image dikhane ke liye) */}
      {selectedImg && (
        <div className="lightbox-backdrop" onClick={() => setSelectedImg(null)}>
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedImg(null)}
            >
              &times;
            </button>
            <img src={selectedImg.src} alt={selectedImg.title} />
            <div className="lightbox-caption">
              <span>{selectedImg.category}</span>
              <h4>{selectedImg.title}</h4>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}