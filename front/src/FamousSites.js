import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function FamousSites() {
  const [allSites, setAllSites] = useState([]);
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("All");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3009/famous-sites")
      .then((res) => {
        setAllSites(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const countries = [
    "All",
    "India",
    "USA",
    "France",
    "Italy",
    "China",
    "Japan",
    "Australia",
    "Brazil",
    "Egypt",
    "Canada",
    "Germany",
    "Greece",
    "United Kingdom",
    "Singapore",
    "Nepal",
    "Turkey",
    "Vietnam",
    "Mexico"
  ];

  const filteredSites = allSites.filter((site) => {
    const query = search.trim().toLowerCase();

    const matchesCountry =
      country === "All" ||
      site.country === country;

    if (!query) {
      return matchesCountry;
    }

    const searchString = `
      ${site.title || ""}
      ${site.city || ""}
      ${site.country || ""}
      ${site.state_region || ""}
      ${site.category || ""}
      ${site.recognition_type || ""}
      ${site.description || ""}
      ${site.best_time || ""}
      ${site.entry_fee || ""}
      ${site.visitors_per_year || ""}
      ${site.established_year || ""}
    `.toLowerCase();

    return (
      matchesCountry &&
      searchString.includes(query)
    );
  });

  return (
    <div
      style={{
        padding: "30px",
        background: "#f4f6f9",
        minHeight: "100vh"
      }}
    >
      {/* HEADER */}

      <div
        style={{
          textAlign: "center",
          marginBottom: "30px"
        }}
      >
        <h1
          style={{
            fontSize: "40px",
            color: "#1f2937"
          }}
        >
          🌎 Famous Sites Around The World
        </h1>

        <p
          style={{
            color: "#6b7280",
            marginTop: "10px"
          }}
        >
          Discover UNESCO Heritage Sites, Wonders,
          National Parks and Famous Attractions
        </p>
      </div>

      {/* SEARCH */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "15px"
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search place, city, country, UNESCO, monument, park..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          style={{
            width: "600px",
            maxWidth: "90%",
            padding: "14px",
            borderRadius: "12px",
            border: "1px solid #ccc",
            fontSize: "16px",
            outline: "none"
          }}
        />
      </div>

      {/* QUICK SEARCH */}

      <div
        style={{
          textAlign: "center",
          marginBottom: "20px"
        }}
      >
        <span
          style={{
            cursor: "pointer",
            color: "#2563eb",
            marginRight: "15px"
          }}
          onClick={() => setSearch("UNESCO")}
        >
          UNESCO
        </span>

        <span
          style={{
            cursor: "pointer",
            color: "#2563eb",
            marginRight: "15px"
          }}
          onClick={() => setSearch("India")}
        >
          India
        </span>

        <span
          style={{
            cursor: "pointer",
            color: "#2563eb",
            marginRight: "15px"
          }}
          onClick={() => setSearch("National Park")}
        >
          National Park
        </span>

        <span
          style={{
            cursor: "pointer",
            color: "#2563eb"
          }}
          onClick={() => setSearch("World Wonder")}
        >
          World Wonder
        </span>
      </div>

      {/* COUNTRY FILTER */}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "30px"
        }}
      >
        {countries.map((c) => (
          <button
            key={c}
            onClick={() => setCountry(c)}
            style={{
              padding: "10px 15px",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              background:
                country === c
                  ? "#2563eb"
                  : "#e5e7eb",
              color:
                country === c
                  ? "#fff"
                  : "#000",
              fontWeight: "600"
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* RESULTS */}

      <h3
        style={{
          textAlign: "center",
          marginBottom: "25px"
        }}
      >
        Found {filteredSites.length} Sites
      </h3>

      {/* LOADING */}

      {loading ? (
        <h2 style={{ textAlign: "center" }}>
          Loading Famous Sites...
        </h2>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(320px,1fr))",
            gap: "25px"
          }}
        >
          {filteredSites.map((site) => (
            <div
              key={site.id}
              style={{
                background: "#fff",
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow:
                  "0 5px 15px rgba(0,0,0,0.1)",
                transition: "0.3s",
                cursor: "pointer"
              }}
              onClick={() =>
                navigate(`/famous-site/${site.id}`)
              }
            >
              <img
                src={site.image}
                alt={site.title}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/600x400?text=No+Image";
                }}
                style={{
                  width: "100%",
                  height: "230px",
                  objectFit: "cover"
                }}
              />

              <div
                style={{
                  padding: "15px"
                }}
              >
                <h2
                  style={{
                    marginBottom: "10px"
                  }}
                >
                  {site.title}
                </h2>

                <p>
                  📍 {site.city},{" "}
                  {site.country}
                </p>

                <p>
                  ⭐ {site.rating}
                </p>

                <p>
                  🏆 {site.recognition_type}
                </p>

                <p>
                  📂 {site.category}
                </p>

                <p
                  style={{
                    color: "#6b7280",
                    marginTop: "10px"
                  }}
                >
                  {site.description?.substring(
                    0,
                    100
                  )}
                  ...
                </p>

                <button
                  style={{
                    marginTop: "15px",
                    width: "100%",
                    padding: "12px",
                    border: "none",
                    borderRadius: "10px",
                    background: "#2563eb",
                    color: "#fff",
                    cursor: "pointer",
                    fontWeight: "600"
                  }}
                >
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading &&
        filteredSites.length === 0 && (
          <div
            style={{
              textAlign: "center",
              marginTop: "50px"
            }}
          >
            <h2>No Famous Sites Found 😔</h2>
          </div>
        )}
    </div>
  );
}

export default FamousSites;