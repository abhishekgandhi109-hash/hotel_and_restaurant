import React from "react";
import "../innerPages.css";

const pillars = [
  { num: '01', tag: 'Culinary Purity', title: '100% Pure-Veg & Jain Kitchen', desc: 'Strictly pure-vegetarian kitchen with dedicated utensils and separate prep zones for Jain and Swaminarayan meals.' },
  { num: '02', tag: 'Strategic Location', title: 'Prime NH-48 Connectivity', desc: 'Located right on National Highway 48 near Golden Chowkdi, Vadodara—offering effortless entry without city congestion.' },
  { num: '03', tag: 'Restful Comfort', title: 'Spacious Heritage Rooms', desc: 'Thoughtfully designed rooms from 290 sq.ft to 680 sq.ft featuring handcrafted warm wood interiors and split air-conditioning.' },
  { num: '04', tag: 'Togetherness', title: 'Family & Group Friendly', desc: 'Home to our signature 8 Bed AC Family Room with dual attached washrooms—ideal for joint families and yatra groups.' },
  { num: '05', tag: 'Safety & Ease', title: 'Ample Secured Parking', desc: 'Expansive paved parking compound with 24/7 CCTV surveillance and EV charging bays for cars, SUVs, and tourist buses.' },
  { num: '06', tag: 'Trusted Legacy', title: '10+ Years of Excellence', desc: 'Over a decade of warm Gujarati hospitality, earning a 4.9/5 guest satisfaction rating across thousands of family stays.' },
];

export default function WhyChooseUsPage() {
  return (
    <div>
      <section className="inner-banner">
        <div className="container">
          <p className="breadcrumb">Home / Why Choose Us</p>
          <h1>Why Choose Elite Escape</h1>
        </div>
      </section>

      <section className="container page-section-pad cards-3-grid">
        {pillars.map((p) => (
          <div key={p.num} className="info-luxury-card">
            <span className="section-eyebrow">{p.num} • {p.tag}</span>
            <h2>{p.title}</h2>
            <p>{p.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}