import React from "react";
import { useNavigate } from "react-router-dom";
import "./category.css";

function Categories() {
  const navigate = useNavigate();

  const categories = [
  {
    name: "All",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },
  {
    name: "Hill Station",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
  },
  {
    name: "Beach",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },
  {
    name: "Mountain",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },
  {
    name: "Adventure",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"
  },
  {
    name: "Spiritual",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e"
  },
  {
    name: "Forest",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
  },
  {
    name: "Island",
    image: "https://images.unsplash.com/photo-1493558103817-58b2924bce98"
  },
  {
    name: "Cool Weather",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
  },
  {
    name: "Backwaters",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },
  {
    name: "Heritage",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },

  {
  name: "Others",
  image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
 }

];

  return (
    <div className="category-container">
      <h2> Explore Experience  Engage Entertain </h2>

      <div className="category-grid">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="category-card"
            onClick={() => navigate(`/rural?type=${cat.name}`)}
          >
            <img src={cat.image} alt={cat.name} />

            <div className="category-overlay">
              <h3>{cat.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;