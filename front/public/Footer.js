import React from "react";
import "./footer.css";

// ✅ Import image correctly
import farmerImg from "./farmer1.jpeg";

export default function Footer() {
  return (
    <footer className="footer">

      {/* TOP SECTION */}
      <div className="footer-top">

        {/* LEFT SIDE */}
        <div className="footer-left">
          <h3>Discover</h3>
          <ul>
            <li>Corporate Profile</li>
            <li>Business & Innovation</li>
            <li>Brand</li>
            <li>Sustainability</li>
            <li>Investors</li>
            <li>Newsroom</li>
          </ul>
        </div>

        {/* MIDDLE */}
        <div className="footer-middle">
          <h3>World Links</h3>
          <ul>
            <li>Motorsports</li>
            <li>Global</li>
            <li>日本語</li>
          </ul>
        </div>

        {/* RIGHT SIDE (CARD) */}
        <div className="footer-right">
          <h3>FARMERING LIFESTYLES</h3>
          <div className="story-card">
            {/* ✅ Fixed image */}
            <img src={farmerImg} alt="story" />
            <p>FARMING IN ORGANIC & TRADITIONAL FOR SUSTAINABLE FUTURE</p>
          </div>
        </div>

      </div>

      {/* BOTTOM LINKS */}
      <div className="footer-bottom">
        <p>Site Map</p>
        <p>Terms and Conditions</p>
        <p>Privacy Policy</p>
        <p>Cookie Policy</p>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-copy">
        © 2026 AgriCultural. All Rights Reserved.
      </div>

    </footer>
  );
}