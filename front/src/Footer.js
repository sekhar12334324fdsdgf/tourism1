import React from "react";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      {/* TOP SECTION */}
      <div className="footer-top">

        {/* LEFT SIDE */}
        <div className="footer-left">
          <h3>Explore</h3>
          <ul>
            <li>Famous Places</li>
            <li>Rural Tourism</li>
            <li>Hill Stations</li>
            <li>Adventure Trips</li>
            <li>Beach Destinations</li>
            <li>Travel Guides</li>
          </ul>
        </div>

        {/* MIDDLE */}
        <div className="footer-middle">
          <h3>Quick Links</h3>
          <ul>
            <li>About Us</li>
            <li>Contact</li>
            <li>Become a Host</li>
            <li>Support</li>
            <li>FAQs</li>
          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div className="footer-right">
          <h3>TRIPGENIE</h3>
          <div className="story-card">
            <p>
              Explore hidden gems, experience local culture, and create unforgettable journeys across India.
            </p>
          </div>
        </div>

      </div>

      {/* BOTTOM LINKS */}
      <div className="footer-bottom">
        <p>Site Map</p>
        <p>Terms & Conditions</p>
        <p>Privacy Policy</p>
        <p>Help Center</p>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-copy">
        © 2026 TripGenie. All Rights Reserved.
      </div>

    </footer>
  );
}