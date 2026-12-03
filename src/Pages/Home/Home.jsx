
import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  MapPin,
  Utensils,
  BedDouble,
  Wifi,
  Coffee,
  Car,
  Star,
  CheckCircle,
} from "lucide-react";

import { roomsData } from "../Data/siteData";
import "./Home.css";

// FOOD DATA
const foodImages = [
  {
    name: "Royal Punjabi Thali",
    category: "SIGNATURE DISH",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85",
    description: "A delicious traditional Indian dining experience.",
  },
  {
    name: "Indian Cuisine",
    category: "AUTHENTIC FLAVOURS",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=85",
    description: "Discover the rich taste of Indian food.",
  },
  {
    name: "Fine Dining",
    category: "RESTAURANT SPECIAL",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85",
    description: "Enjoy wonderful moments with great food.",
  },
];

export default function HomePage() {
  const roomList = roomsData.slice(0, 3);

  return (
    <div className="elite-home">

      {/* =====================================
          1. HERO SECTION WITH VIDEO
      ===================================== */}

      <section className="elite-hero">

        <video
          className="elite-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source
            src="/videos/hotel-hero.mp4"
            type="video/mp4"
          />
        </video>

        <div className="elite-hero-overlay"></div>

        <div className="elite-hero-content">

          <span className="elite-eyebrow">
            WELCOME TO ELITE ESCAPE
          </span>

          <h1>
            Experience Luxury.
            <br />
            <span>Discover Comfort.</span>
          </h1>

          <p>
            Experience exceptional hospitality, beautiful rooms
            and unforgettable dining moments.
          </p>

          <div className="elite-hero-buttons">

            <Link to="/rooms" className="elite-btn-gold">
              EXPLORE OUR ROOMS
              <ArrowRight size={17} />
            </Link>

            <Link to="/menu" className="elite-btn-outline">
              EXPLORE MENU
            </Link>

          </div>

          <div className="elite-hero-bottom">
            <span>PREMIUM HOSPITALITY</span>
            <span>✦</span>
            <span>FINE DINING</span>
            <span>✦</span>
            <span>ROYAL COMFORT</span>
          </div>

        </div>
      </section>


      {/* =====================================
          2. INTRODUCTION / LOCATION
      ===================================== */}

      <section className="elite-intro section-padding">

        <div className="elite-container">

          <div className="elite-section-heading">

            <span>THE ART OF HOSPITALITY</span>

            <h2>
              A Destination for
              <br />
              <i>Beautiful Experiences</i>
            </h2>

          </div>

          <p className="elite-intro-description">
            Welcome to Elite Escape — Hotel &amp; Restaurant.
            Discover a perfect combination of comfort, elegance,
            delicious food and memorable hospitality.
            Every detail is designed to make your experience special.
          </p>

          <Link to="/about" className="elite-text-link">
            DISCOVER OUR STORY
            <ArrowRight size={17} />
          </Link>

          <div className="elite-feature-grid">

            <div className="elite-feature">

              <MapPin size={30} />

              <h3>Prime Location</h3>

              <p>
                Convenient location with easy access to nearby
                destinations and attractions.
              </p>

            </div>

            <div className="elite-feature">

              <Utensils size={30} />

              <h3>Multi-Cuisine Restaurant</h3>

              <p>
                Enjoy delicious food and a wonderful dining
                experience with family and friends.
              </p>

            </div>

            <div className="elite-feature">

              <BedDouble size={30} />

              <h3>Luxury Rooms</h3>

              <p>
                Beautifully designed rooms with modern comfort
                and relaxing interiors.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================
          3. RESTAURANT EXPERIENCE
      ===================================== */}

      <section className="elite-restaurant section-padding">

        <div className="elite-container elite-split">

          <div className="elite-restaurant-image">

            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85"
              alt="Luxury restaurant interior"
            />

            <div className="elite-image-label">
              <span>ELITE ESCAPE</span>
              <strong>Fine Dining Experience</strong>
            </div>

          </div>

          <div className="elite-restaurant-content">

            <span className="elite-gold-label">
              CULINARY EXCELLENCE
            </span>

            <h2>
              The Art of
              <br />
              <i>Exceptional Dining</i>
            </h2>

            <p>
              Experience an unforgettable culinary journey.
              From authentic Indian flavours to delicious
              multi-cuisine specialties, every meal is
              prepared to make your dining experience special.
            </p>

            <ul className="elite-check-list">

              <li>
                <CheckCircle size={17} />
                Delicious Multi-Cuisine Food
              </li>

              <li>
                <CheckCircle size={17} />
                Elegant Dining Atmosphere
              </li>

              <li>
                <CheckCircle size={17} />
                Memorable Family Dining
              </li>

            </ul>

            <Link to="/menu" className="elite-btn-dark">
              EXPLORE OUR MENU
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>
      </section>


      {/* =====================================
          4. MENU SPECIALTIES
      ===================================== */}

      <section className="elite-food section-padding">

        <div className="elite-container">

          <div className="elite-section-heading center-heading">

            <span>OUR SIGNATURE COLLECTION</span>

            <h2>
              Discover Our
              <br />
              <i>Menu Specialties</i>
            </h2>

            <p>
              A wonderful selection of delicious dishes
              made for every occasion.
            </p>

          </div>

          <div className="elite-food-grid">

            {foodImages.map((food) => (

              <div className="elite-food-card" key={food.name}>

                <div className="elite-food-image">

                  <img
                    src={food.image}
                    alt={food.name}
                  />

                  <span>{food.category}</span>

                </div>

                <div className="elite-food-info">

                  <h3>{food.name}</h3>

                  <p>{food.description}</p>

                  <Link to="/menu">
                    VIEW MENU
                    <ArrowRight size={16} />
                  </Link>

                </div>

              </div>

            ))}

          </div>

        </div>
      </section>


      {/* =====================================
          5. HOTEL FACILITIES
      ===================================== */}

      <section className="elite-facilities section-padding">

        <div className="elite-container">

          <div className="elite-section-heading">

            <span>COMFORT IN EVERY DETAIL</span>

            <h2>
              Facilities &amp;
              <br />
              <i>Experiences</i>
            </h2>

          </div>

          <div className="elite-facility-grid">

            <div className="elite-facility">
              <Wifi size={30} />
              <h3>Free Wi-Fi</h3>
              <p>Stay connected throughout your visit.</p>
            </div>

            <div className="elite-facility">
              <Car size={30} />
              <h3>Parking</h3>
              <p>Convenient parking for your vehicle.</p>
            </div>

            <div className="elite-facility">
              <Coffee size={30} />
              <h3>Dining</h3>
              <p>Enjoy wonderful food and hospitality.</p>
            </div>

            <div className="elite-facility">
              <BedDouble size={30} />
              <h3>Comfortable Stay</h3>
              <p>Relax in beautifully designed rooms.</p>
            </div>

          </div>

        </div>
      </section>


      {/* =====================================
          6. PREMIUM ROOMS
      ===================================== */}

      <section className="elite-rooms section-padding">

        <div className="elite-container">

          <div className="elite-room-heading">

            <div className="elite-section-heading">

              <span>STAY IN STYLE</span>

              <h2>
                Premium
                <br />
                <i>Luxury Rooms</i>
              </h2>

            </div>

            <Link to="/rooms" className="elite-text-link">
              VIEW ALL ROOMS
              <ArrowRight size={17} />
            </Link>

          </div>

          <div className="elite-room-grid">

            {roomList.map((room, index) => (

              <div
                className="elite-room-card"
                key={room.id || index}
              >

                <div className="elite-room-image">

                  <img
                    src={room.img}
                    alt={room.name}
                  />

                  <span className="elite-room-number">
                    0{index + 1}
                  </span>

                </div>

                <div className="elite-room-info">

                  <span>ELITE ESCAPE COLLECTION</span>

                  <h3>{room.name}</h3>

                  <div className="elite-room-bottom">

                    <p>
                      From <strong>{room.price}</strong> / night
                    </p>

                    <Link
                      to="/rooms"
                      aria-label={`View ${room.name}`}
                    >
                      <ArrowRight size={20} />
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>
      </section>


      {/* =====================================
          7. EXPERIENCE BANNER
      ===================================== */}

      <section className="elite-experience">

        <div className="elite-experience-overlay"></div>

        <div className="elite-experience-content">

          <span>YOUR EXPERIENCE BEGINS HERE</span>

          <h2>
            Make Every Moment
            <br />
            <i>Extraordinary</i>
          </h2>

          <p>
            Escape the ordinary. Enjoy luxury, comfort
            and unforgettable hospitality.
          </p>

          <Link to="/contact" className="elite-btn-gold">
            BOOK YOUR EXPERIENCE
            <ArrowRight size={17} />
          </Link>

        </div>
      </section>


      {/* =====================================
          8. GALLERY PREVIEW
      ===================================== */}

      <section className="elite-gallery section-padding">

        <div className="elite-container">

          <div className="elite-section-heading center-heading">

            <span>CAPTURE THE MOMENTS</span>

            <h2>
              Explore Our
              <br />
              <i>Gallery</i>
            </h2>

          </div>

          <div className="elite-gallery-grid">

            <img
              src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85"
              alt="Luxury hotel bedroom"
            />

            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85"
              alt="Restaurant"
            />

            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=85"
              alt="Hotel exterior"
            />

            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85"
              alt="Fine dining"
            />

          </div>

          <div className="elite-gallery-link">

            <Link to="/gallery" className="elite-text-link">
              VIEW FULL GALLERY
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>
      </section>


      {/* =====================================
          9. CUSTOMER EXPERIENCE
      ===================================== */}

      <section className="elite-testimonial section-padding">

        <div className="elite-container">

          <div className="elite-section-heading center-heading">

            <span>GUEST EXPERIENCES</span>

            <h2>
              Moments That
              <br />
              <i>Matter</i>
            </h2>

          </div>

          <div className="elite-review-card">

            <div className="elite-stars">

              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={20}
                  fill="currentColor"
                />
              ))}

            </div>

            <h3>Hospitality Beyond Expectations</h3>

            <p>
              We believe every guest deserves a memorable
              experience. Your comfort and satisfaction
              are at the heart of everything we do.
            </p>

            <span>THE ELITE ESCAPE EXPERIENCE</span>

          </div>

        </div>
      </section>


      {/* =====================================
          10. BOOKING CTA
          LAST SECTION OF HOMEPAGE
      ===================================== */}

      <section className="elite-booking">

        <div className="elite-container elite-booking-inner">

          <div>

            <span>PLAN YOUR NEXT EXPERIENCE</span>

            <h2>
              Ready for a
              <i> Royal Escape?</i>
            </h2>

          </div>

          <Link to="/contact" className="elite-btn-dark">
            BOOK NOW
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

      {/* NO FOOTER HERE */}
      {/* Footer will come from App.jsx */}

    </div>
  );
}
