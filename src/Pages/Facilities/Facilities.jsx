import React from "react";
import "../innerPages.css";

const facilities = [
  { title: '24/7 Front Desk', desc: 'Round-the-clock reception assistance for express check-ins and late-night highway arrivals.' },
  { title: 'Pure-Veg Multi-Cuisine Dining', desc: 'Air-conditioned family dining salon serving 28+ pure-vegetarian culinary categories.' },
  { title: 'Ample Free Parking', desc: 'Expansive paved, 24-hour CCTV-monitored parking compound for cars, SUVs & buses.' },
  { title: 'High-Speed Fiber Wi-Fi', desc: 'Seamless high-bandwidth complimentary fiber internet across all heritage suites and lounges.' },
  { title: 'Banquet & Celebration Hall', desc: 'Elegantly appointed event venue ideal for birthdays, anniversaries & corporate events.' },
  { title: 'Daily Sanitized Housekeeping', desc: 'Hospitality-grade room sanitization, crisp fresh linens daily, and express laundry.' },
  { title: 'Travel & Sightseeing Desk', desc: 'Chauffeur-driven cab arrangements and Vadodara railway/airport transfers.' },
  { title: 'Power Backup & EV Charging', desc: '100% silent generator power backup and dedicated EV charging bays.' },
];

export default function FacilitiesPage() {
  return (
    <div>
      <section className="inner-banner">
        <div className="container">
          <p className="breadcrumb">Home / Facilities</p>
          <h1>Hotel Facilities &amp; Guest Amenities</h1>
        </div>
      </section>

      <section className="container page-section-pad cards-4-grid">
        {facilities.map((f) => (
          <div key={f.title} className="info-luxury-card">
            <h2>{f.title}</h2>
            <p>{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}