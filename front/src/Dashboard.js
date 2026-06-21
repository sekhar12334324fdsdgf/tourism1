import React, { useEffect, useState } from "react";
import axios from "axios";
import "./dashboard.css";
import Header from "./Header";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [topReviewed, setTopReviewed] = useState([]);
  const [topWishlist, setTopWishlist] = useState([]);

  const navigate = useNavigate();

  // 🔥 FIX IMAGE FUNCTION
  const getImage = (images) => {
    if (!images) return "";

    try {
      return JSON.parse(images)[0]; // if stored as string
    } catch {
      return images?.[0] || images; // fallback
    }
  };

  useEffect(() => {
    // ⭐ TOP REVIEWED
    axios.get("http://localhost:3009/top-reviewed")
      .then(res => setTopReviewed(res.data))
      .catch(err => console.error(err));

    // ❤️ TOP WISHLIST
    axios.get("http://localhost:3009/top-wishlist")
      .then(res => setTopWishlist(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="dashboard">

      {/* HEADER */}
      <div style={{ marginLeft: "20px", marginTop: "25px" }}>
        <Header />
      </div>

      {/* VIDEO */}
      
<div className="video-section">

  <iframe
    className="background-video"
    src="https://www.youtube.com/embed/C6671CL5fFg?autoplay=1&mute=1&loop=1&playlist=C6671CL5fFg&controls=0"
    title="TripGenie Tourism Video"
    frameBorder="0"
    allow="autoplay; encrypted-media"
    allowFullScreen
  ></iframe>

  <div className="video-overlay">
    <h1>Explore Incredible Destinations 🌍</h1>
    <p>Discover Hidden Gems, Rural Tourism & Famous Sites</p>
  </div>

</div>

<br/>
<br/>
<br/>
      {/* ⭐ TOP REVIEWED */}
      <div className="section">
       <center> <h2 style={{color:'yellowgreen'}}>⭐ Top Reviewed Places</h2> </center>

        <div className="card-row">
          {topReviewed.map(item => (
            <div
              key={item.id}
              className="card"
              onClick={() => navigate(`/tourism/${item.id}`)}
            >
              <img src={getImage(item.images)} alt="tour" />

              <div className="card-content">
                <h3>{item.title}</h3>
                <p>⭐ {item.rating?.toFixed(1) || 0} ({item.review_count || 0})</p>
              </div>
            </div>
          ))}
        </div>
      </div>
<br/>
<br/>
      {/* ❤️ MOST WISHLISTED */}
      <div className="section">
       <center> <h2 style={{color:'red'}}>❤️ Most Wishlisted</h2> </center>

        <div className="card-row">
          {topWishlist.map(item => (
            <div
              key={item.id}
              className="card"
              onClick={() => navigate(`/tourism/${item.id}`)}
            >
              <img src={getImage(item.images)} alt="tour" />

              <div className="card-content">
                <h3>{item.title}</h3>
                <p>❤️ {item.wishlist_count || 0}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
<br/>
<br/>
<br/>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default Dashboard;