
import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact">
      <h1>Contact Us</h1>
      <input type="text" placeholder="Name" />
      <input type="text" placeholder="Number" />
      <input type="email" placeholder="Email" />
      <textarea placeholder="Message"></textarea>
      <button>Submit</button>
    </div>
  );
}

export default Contact;
