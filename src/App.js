import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";

// Pages
import HomePage from "./Pages/Home/Home";
import AboutPage from "./Pages/About/About";
import WhyChooseUsPage from "./Pages/Why Choose As/WhyChooseUsPage";
import FacilitiesPage from "./Pages/Facilities/Facilities";
import MenuPage from "./Pages/Menu/Menu";
import RoomsPage from "./Pages/Rooms/Rooms";
import GalleryPage from "./Pages/Gallary/Gallary";
import TestimonialsPage from "./Pages/Testimonial/Testimonials";
import FaqsPage from "./Pages/Faq/Faqs";
import ContactPage from "./Pages/Contact/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
             <Route path="/facilities" element={<FacilitiesPage />} />
              <Route path="/menu" element={<MenuPage />} />
               <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/faqs" element={<FaqsPage />} />
             <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}