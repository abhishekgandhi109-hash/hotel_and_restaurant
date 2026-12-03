import React, { useState } from "react";
import { galleryPhotos } from "../Data/siteData";
import "../innerPages.css";

export default function GalleryPage() {
  const [cat, setCat] = useState('all');

  const photos =
    cat === 'all'
      ? galleryPhotos
      : galleryPhotos.filter((p) => p.category === cat);

  return (
    <div>
      <section className="inner-banner">
        <div className="container">
          <p className="breadcrumb">Home / Gallery</p>
          <h1>Visual Gallery &amp; Ambience</h1>
        </div>
      </section>

      <section className="container page-section-pad">
        <div className="filter-tabs-bar">
          {['all', 'rooms', 'dining', 'architecture'].map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`filter-tab-btn ${cat === c ? 'active' : ''}`}
              style={{ textTransform: 'capitalize' }}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {photos.map((item, i) => (
            <div key={i} className="gallery-card">
              <img src={item.src} alt={item.title} />
              <div className="gallery-overlay">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}