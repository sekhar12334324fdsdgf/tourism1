import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function FamousSiteDetails() {

  const { id } = useParams();

  const [item, setItem] = useState(null);

  useEffect(() => {

    axios
      .get(`http://localhost:3009/famous-sites/${id}`)
      .then((res) => {
        setItem(res.data);
      })
      .catch((err) => {
        console.error(err);
      });

  }, [id]);

  if (!item) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={styles.page}>

      <div style={styles.container}>

        {/* LEFT SIDE */}

        <div style={styles.left}>

          <img
            src={item.image}
            alt={item.title}
            style={styles.image}
          />

          {item.video && (
            <video
              controls
              width="100%"
              style={styles.video}
            >
              <source
                src={item.video}
                type="video/mp4"
              />
            </video>
          )}

        </div>

        {/* RIGHT SIDE */}

        <div style={styles.right}>

          <h1 style={styles.title}>
            {item.title}
          </h1>

          <p style={styles.description}>
            {item.description}
          </p>

          <hr />

          <h2>📍 Basic Information</h2>

          <p>
            🌎 <b>Country:</b> {item.country}
          </p>

          <p>
            🏙 <b>City:</b> {item.city}
          </p>

          <p>
            🏆 <b>Recognition:</b>{" "}
            {item.recognition_type}
          </p>

          <p>
            📂 <b>Category:</b>{" "}
            {item.category}
          </p>

          <p>
            ⭐ <b>Rating:</b>{" "}
            {item.rating}
          </p>

          <p>
            🎟 <b>Entry Fee:</b>{" "}
            {item.entry_fee}
          </p>

          <p>
            📅 <b>Best Time:</b>{" "}
            {item.best_time}
          </p>

          <p>
            🏗 <b>Established:</b>{" "}
            {item.established_year}
          </p>

          <p>
            👥 <b>Visitors Per Year:</b>{" "}
            {item.visitors_per_year}
          </p>

          <hr />

          <h2>🧳 Travel Information</h2>

          <p>
            ⏳ <b>Recommended Duration:</b>{" "}
            {item.recommended_duration}
          </p>

          <p>
            ✈ <b>Nearest Airport:</b>{" "}
            {item.nearest_airport}
          </p>

          <p>
            🚆 <b>Nearest Railway Station:</b>{" "}
            {item.nearest_railway_station}
          </p>

          <hr />

          <h2>🏢 Agency Information</h2>

          <p>
            🏢 <b>Agency Name:</b>{" "}
            {item.agency_name}
          </p>

          <p>
            📞 <b>Agency Mobile:</b>{" "}
            {item.agency_mobile}
          </p>

          <p>
            📧 <b>Agency Email:</b>{" "}
            {item.agency_email}
          </p>

          {item.agency_website && (
            <p>
              🌐 <b>Agency Website:</b>{" "}
              <a
                href={item.agency_website}
                target="_blank"
                rel="noreferrer"
              >
                Visit Agency Website
              </a>
            </p>
          )}

          <hr />

          <div style={styles.buttonContainer}>

            <a
              href={item.map_link}
              target="_blank"
              rel="noreferrer"
              style={styles.mapButton}
            >
              📍 Open In Google Maps
            </a>

          </div>

        </div>

      </div>

    </div>
  );
}

const styles = {

  page: {
    background: "#f4f6f9",
    minHeight: "100vh",
    padding: "30px"
  },

  container: {
    maxWidth: "1400px",
    margin: "auto",
    display: "flex",
    gap: "30px",
    background: "#fff",
    padding: "30px",
    borderRadius: "20px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
  },

  left: {
    flex: 1
  },

  right: {
    flex: 1
  },

  image: {
    width: "100%",
    height: "500px",
    objectFit: "cover",
    borderRadius: "15px"
  },

  video: {
    marginTop: "15px",
    borderRadius: "15px"
  },

  title: {
    marginBottom: "15px"
  },

  description: {
    lineHeight: "1.7"
  },

  buttonContainer: {
    marginTop: "25px"
  },

  mapButton: {
    display: "inline-block",
    padding: "12px 20px",
    background: "#2563eb",
    color: "#fff",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "bold"
  }

};

export default FamousSiteDetails;