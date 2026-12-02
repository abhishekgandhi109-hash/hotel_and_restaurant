import React, { useState } from "react";
import { faqsData } from "../Data/siteData";
import "../innerPages.css";

export default function FaqsPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div>
      <section className="inner-banner">
        <div className="container">
          <p className="breadcrumb">Home / FAQs</p>
          <h1>Frequently Asked Questions</h1>
        </div>
      </section>

      <section className="container page-section-pad">
        <div className="faq-container">
          {faqsData.map((item, idx) => (
            <div key={idx} className="faq-item">
              <button
                onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
                className="faq-question-btn"
              >
                <span>{item.q}</span>
                <span className="faq-toggle-icon">{openIdx === idx ? "−" : "+"}</span>
              </button>
              {openIdx === idx && <div className="faq-answer">{item.a}</div>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}