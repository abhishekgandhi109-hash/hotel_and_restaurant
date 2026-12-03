
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ChevronDown,
  MessageCircle,
  ArrowRight,
  Clock,
  Utensils,
  BedDouble,
  Car,
  Sparkles
} from "lucide-react";

import { faqsData } from "../Data/siteData";
import "./Faqs.css";

const categories = [
  { name: "All Questions", icon: Sparkles },
  { name: "Hotel & Rooms", icon: BedDouble },
  { name: "Restaurant & Dining", icon: Utensils },
  { name: "Facilities", icon: Car }
];

const FAQPage = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [search, setSearch] = useState("");

  const faqItems = useMemo(() => {
    return faqsData.map((item, index) => ({
      ...item,
      id: index,
      category: index === 0 || index === 2
        ? "Hotel & Rooms"
        : index === 1
        ? "Restaurant & Dining"
        : "Facilities"
    }));
  }, []);

  const filteredFAQs = faqItems.filter((item) => {
    const matchesCategory =
      activeCategory === "All Questions" ||
      item.category === activeCategory;

    const matchesSearch =
      item.q.toLowerCase().includes(search.toLowerCase()) ||
      item.a.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="faq-page">

      {/* HERO SECTION */}
      <section className="faq-hero">
        <div className="faq-hero-overlay"></div>

        <div className="faq-hero-content">
          <span className="faq-eyebrow">
            <Sparkles size={15} />
            WE ARE HERE TO HELP
          </span>

          <p className="faq-breadcrumb">
            <Link to="/">Home</Link> / Frequently Asked Questions
          </p>

          <h1>
            Everything You
            <br />
            <span>Need to Know.</span>
          </h1>

          <p className="faq-hero-description">
            Find answers to common questions about your stay,
            dining experience and facilities at Elite Escape.
          </p>

          <div className="faq-hero-line"></div>
        </div>

        <div className="faq-hero-number">
          <span>EE</span>
          <p>ELITE ESCAPE</p>
        </div>
      </section>

      {/* FAQ MAIN SECTION */}
      <section className="faq-main-section">

        <div className="faq-heading">
          <span className="faq-section-label">GUEST INFORMATION</span>

          <h2>
            Frequently Asked
            <span> Questions</span>
          </h2>

          <p>
            Everything is taken care of. Explore our answers
            and plan your perfect experience with us.
          </p>
        </div>

        {/* SEARCH */}
        <div className="faq-search-box">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search your questions here..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveIndex(null);
            }}
          />

          <span>SEARCH</span>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="faq-categories">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.name}
                className={
                  activeCategory === category.name
                    ? "faq-category active"
                    : "faq-category"
                }
                onClick={() => {
                  setActiveCategory(category.name);
                  setActiveIndex(0);
                }}
              >
                <Icon size={16} />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* FAQ CONTENT */}
        <div className="faq-content-layout">

          <div className="faq-left-info">
            <span className="faq-section-label">
              YOUR COMFORT MATTERS
            </span>

            <h3>
              A little clarity.
              <br />
              <span>A lot of comfort.</span>
            </h3>

            <p>
              From comfortable rooms to authentic vegetarian
              dining, we want every moment of your Elite Escape
              experience to be effortless.
            </p>

            <div className="faq-info-card">
              <div className="faq-info-icon">
                <Clock size={23} />
              </div>

              <div>
                <h4>24/7 Guest Assistance</h4>
                <p>We are always available for your comfort.</p>
              </div>
            </div>

            <div className="faq-info-card">
              <div className="faq-info-icon">
                <Utensils size={23} />
              </div>

              <div>
                <h4>100% Pure Vegetarian</h4>
                <p>Authentic flavours with traditional hospitality.</p>
              </div>
            </div>

            <div className="faq-side-decoration">EE</div>
          </div>

          <div className="faq-accordion-area">

            <div className="faq-result-heading">
              <span>HELP CENTER</span>
              <span>{filteredFAQs.length} QUESTIONS</span>
            </div>

            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((item, index) => {
                const isOpen = activeIndex === index;

                return (
                  <div
                    className={`faq-item ${isOpen ? "opened" : ""}`}
                    key={item.id}
                  >
                    <button
                      className="faq-question"
                      onClick={() =>
                        setActiveIndex(isOpen ? null : index)
                      }
                      aria-expanded={isOpen}
                    >
                      <span className="faq-question-number">
                        0{index + 1}
                      </span>

                      <span className="faq-question-text">
                        {item.q}
                      </span>

                      <span className="faq-toggle">
                        <ChevronDown size={19} />
                      </span>
                    </button>

                    <div
                      className={`faq-answer-wrapper ${
                        isOpen ? "show" : ""
                      }`}
                    >
                      <div className="faq-answer">
                        <p>{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="faq-empty">
                <Search size={32} />
                <h3>No questions found</h3>
                <p>Try another search or select a different category.</p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All Questions");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="faq-contact-section">
        <div className="faq-contact-inner">

          <div className="faq-contact-icon">
            <MessageCircle size={30} />
          </div>

          <div className="faq-contact-text">
            <span>NEED PERSONAL ASSISTANCE?</span>

            <h2>
              Still have a question?
              <br />
              <i>We would love to help.</i>
            </h2>

            <p>
              Our team is always happy to assist you
              with your stay and dining enquiries.
            </p>
          </div>

          <Link
            to="/contact"
            className="faq-contact-button"
            onClick={() => window.scrollTo(0, 0)}
          >
            Contact Our Team
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
};

export default FAQPage;
