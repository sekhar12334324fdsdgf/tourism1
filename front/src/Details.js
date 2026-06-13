import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./details.css";

function TourismDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);

  // 🔥 REVIEW STATES
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = () => {
    axios.get(`http://localhost:3009/tourism/${id}`)
      .then(res => {
        const data = res.data;

        // 🔥 HANDLE HOST
        let host = { name: "Not Available", mobile: "N/A" };

        if (data.host_details) {
          try {
            host = JSON.parse(data.host_details);
          } catch {}
        } else if (data.host_name || data.host_mobile) {
          host = {
            name: data.host_name || "Not Available",
            mobile: data.host_mobile || "N/A"
          };
        }

        data.host = host;
        setItem(data);
      });

    // 🔥 FETCH REVIEWS
    axios.get(`http://localhost:3009/reviews/${id}`)
      .then(res => setReviews(res.data))
      .catch(() => setReviews([]));
  };

  if (!item) return <h2>Loading...</h2>;

  // ❤️ WISHLIST
  const handleWishlist = () => {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find(w => w.id === item.id);

    if (!exists) {
      wishlist.push(item);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      alert("Added to Wishlist ❤️");
    } else {
      alert("Already in Wishlist 😎");
    }

    navigate("/wishlist");
  };

  // 📅 BOOKING
  const handleBooking = () => {
    navigate("/booking", { state: item });
  };

  // ⭐ SUBMIT REVIEW
  const submitReview = async () => {
    try {
      await axios.post("http://localhost:3009/add-review", {
        tourism_id: item.id,
        user_name: "User",
        rating,
        comment
      });

      alert("Review Added ⭐");

      setComment("");
      fetchData(); // 🔥 refresh

    } catch {
      alert("Failed to add review ❌");
    }
  };

  return (
    <div className="details-container">

      <div className="gallery">

  {/* Images */}
  {item.images?.length > 0 ? (
    item.images.map((img, i) => (
      <img
        key={i}
        src={
          img.startsWith("http")
            ? img
            : `http://localhost:3009/uploads/${img}`
        }
        alt={item.title}
        onError={(e) => {
          e.target.src =
            "https://via.placeholder.com/600x400?text=No+Image";
        }}
      />
    ))
  ) : (
    <img
      src="https://via.placeholder.com/600x400?text=No+Image"
      alt="No Image"
    />
  )}

  {/* Videos */}
  {item.videos?.length > 0 &&
    item.videos.map((vid, i) => (
      <video
        key={i}
        controls
        width="100%"
        style={{
          borderRadius: "10px",
          marginTop: "10px"
        }}
      >
        <source
          src={
            vid.startsWith("http")
              ? vid
              : `http://localhost:3009/uploads/${vid}`
          }
          type="video/mp4"
        />
      </video>
    ))}
</div>

      {/* RIGHT */}
      <div className="details-right">

        <h1>{item.title}</h1>

        <p>{item.description}</p>

        <p><b>📍 Address:</b> {item.address}</p>

        {/* ⭐ RATING DISPLAY */}
        <h3>
          ⭐ {item.rating?.toFixed(1) || 0} ({item.review_count || 0} reviews)
        </h3>

        <h2>₹ {item.price}</h2>

        <p>{item.extra_details}</p>

        <a href={item.map_link} target="_blank" rel="noreferrer">
          📍 View Location
        </a>

        <br/><br/>

        {/* 👤 HOST */}
        <div className="host-box">
          <h3>👤 Host Details</h3>
          <p><b>Name:</b> {item.host.name}</p>
          <p><b>Mobile:</b> {item.host.mobile}</p>

          {item.host.mobile !== "N/A" && (
            <a href={`tel:${item.host.mobile}`}>
              <button className="call-btn">📞 Call Now</button>
            </a>
          )}
        </div>

        <br/>

        {/* 🔥 ACTIONS */}
        <div className="action-buttons">
          <button onClick={handleBooking}>
            Book Trip
          </button>

          <button onClick={handleWishlist}>
            ❤️ Wishlist
          </button>
        </div>

        <br/>

        {/* ⭐ ADD REVIEW */}
        <div className="review-box">
          <h3>Add Review</h3>

          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            {[5,4,3,2,1].map(r => (
              <option key={r} value={r}>{r} ⭐</option>
            ))}
          </select>

          <textarea
            className="review-textarea"
            placeholder="Write your review..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <button onClick={submitReview}>
            Submit Review
          </button>
        </div>

        {/* 📝 SHOW REVIEWS */}
        <div className="reviews-list">
          <h3>User Reviews</h3>

          {reviews.length === 0 ? (
            <p>No reviews yet 😔</p>
          ) : (
            reviews.map((r, i) => (
              <div key={i} className="review-item">
                <p><b>{r.user_name}</b></p>
                <p>⭐ {r.rating}</p>
                <p>{r.comment}</p>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default TourismDetails;