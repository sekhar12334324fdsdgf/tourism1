import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import "./rural.css";

function RuralTourism() {
  const [data, setData] = useState([]);

  const navigate = useNavigate();
  const location = useLocation();

  const query = new URLSearchParams(location.search);

  const type = query.get("type") || "All";
  const searchTerm = query.get("search") || "";

  useEffect(() => {
    axios
      .get("http://localhost:3009/tourism")
      .then((res) => {
        console.log("Tourism Data:", res.data);
        setData(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  const predefined = [
    "Hill Station",
    "Beach",
    "Mountain",
    "Adventure",
    "Spiritual",
    "Forest",
    "Island",
    "Cool Weather",
    "Backwaters",
    "Heritage"
  ];

  let filteredData = data;

  // 🔍 Search Filter
  if (searchTerm) {
    filteredData = filteredData.filter(
      (item) =>
        item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.address?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.place_type?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // 🌍 Category Filter
  if (type !== "All") {
    if (type === "Others") {
      filteredData = filteredData.filter(
        (item) => !predefined.includes(item.place_type)
      );
    } else {
      filteredData = filteredData.filter(
        (item) => item.place_type === type
      );
    }
  }

  return (
    <div>

      <h2
        style={{
          textAlign: "center",
          margin: "20px 0"
        }}
      >
        🌍 {type} Places
      </h2>

      {searchTerm && (
        <h3
          style={{
            textAlign: "center",
            color: "#555"
          }}
        >
          Search: "{searchTerm}"
        </h3>
      )}

      {filteredData.length === 0 && (
        <p
          style={{
            textAlign: "center",
            marginTop: "20px"
          }}
        >
          No places found 😔
        </p>
      )}

      <div className="rural-container">

        {filteredData.map((item) => {

          let imageUrl =
            "https://via.placeholder.com/300x200?text=No+Image";

          if (
            item.images &&
            item.images.length > 0
          ) {
            if (
              item.images[0].startsWith("http")
            ) {
              imageUrl = item.images[0];
            } else {
              imageUrl =
                `http://localhost:3009/uploads/${item.images[0]}`;
            }
          }

          return (
            <div
              key={item.id}
              className="rural-card"
              onClick={() =>
                navigate(`/tourism/${item.id}`)
              }
            >
              <img
                src={imageUrl}
                alt={item.title}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/300x200?text=Image+Not+Found";
                }}
              />

              <div className="overlay">

                <h3>{item.title}</h3>

                <p>{item.address}</p>

                <span>
                  ₹ {item.price}
                </span>

                <p
                  style={{
                    fontSize: "12px",
                    marginTop: "5px"
                  }}
                >
                  {item.place_type}
                </p>

                <p
                  style={{
                    fontSize: "12px",
                    marginTop: "5px"
                  }}
                >
                  ⭐ {item.rating || 0}
                </p>

              </div>
            </div>
          );
        })}

      </div>

    </div>
  );
}

export default RuralTourism;