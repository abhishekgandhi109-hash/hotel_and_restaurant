import React, { useState } from "react";
import { Link } from "react-router-dom";
import { roomsData } from "../Data/siteData";
import "./Rooms.css";

export default function RoomsPage() {
  const [filter, setFilter] = useState('all');

  const visibleRooms =
    filter === 'all'
      ? roomsData
      : roomsData.filter((r) => r.category === filter);

  return (
    <div>
      <section className="inner-banner">
        <div className="container">
          <p className="breadcrumb">Home / Our Rooms</p>
          <h1>Premium Heritage Rooms &amp; Suites</h1>
          <p>
            Spacious air-conditioned rooms blending handcrafted Indian aesthetics
            with plush modern comfort.
          </p>
        </div>
      </section>

      <section className="container rooms-page-wrap">
        <div className="filter-tabs-bar">
          {[
            { id: 'all', label: 'All Rooms (5)' },
            { id: 'suites', label: 'Luxury Suites' },
            { id: 'family', label: 'Family & Group Stay' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`filter-tab-btn ${filter === tab.id ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="rooms-full-grid">
          {visibleRooms.map((room) => (
            <article key={room.id} className="room-preview-card">
              <div>
                <div className="room-preview-img">
                  <img src={room.img} alt={room.name} />
                  <span className="room-badge">{room.badge}</span>
                </div>
                <div className="room-preview-body">
                  <p className="room-meta-line">{room.size} • {room.guests}</p>
                  <h3>{room.name}</h3>
                  <p>{room.desc}</p>
                  <div className="room-amenities-list">
                    {room.amenities.map((a) => (
                      <span key={a} className="amenity-chip">✓ {a}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="room-preview-footer">
                <span className="room-price-tag">From {room.price}/night</span>
                <Link to="/contact" className="btn-small-book" onClick={() => window.scrollTo(0, 0)}>
                  Book Now
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}