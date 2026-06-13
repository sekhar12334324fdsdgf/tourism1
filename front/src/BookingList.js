import React, { useEffect, useState } from "react";

function BookingList() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const bookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    setData(bookings);
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>
        📅 My Bookings
      </h1>

      {data.length === 0 ? (
        <div style={styles.emptyBox}>
          <h2>No Bookings Found 😔</h2>
          <p>
            Book your first trip and it will appear here.
          </p>
        </div>
      ) : (
        <div style={styles.grid}>
          {data.map((item, i) => (
            <div
              key={i}
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-5px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform =
                  "translateY(0px)";
              }}
            >
              <img
                src={
                  item.images?.[0]?.startsWith("http")
                    ? item.images[0]
                    : `http://localhost:3009/uploads/${item.images?.[0]}`
                }
                alt={item.title}
                style={styles.img}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/400x250?text=No+Image";
                }}
              />

              <div style={styles.content}>
                <span style={styles.badge}>
                  ✅ Confirmed Booking
                </span>

                <h2 style={styles.title}>
                  {item.title}
                </h2>

                <p style={styles.info}>
                  📍 {item.address}
                </p>

                <p style={styles.info}>
                  📅 {item.date}
                </p>

                <p style={styles.info}>
                  💳 {item.paymentMethod}
                </p>

                <p style={styles.info}>
                  👤 {item.host?.name || "Host"}
                </p>

                <p style={styles.info}>
                  👥 {item.people || 1} People
                </p>

                <div style={styles.price}>
                  ₹ {item.total || item.price}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f8fafc",
    padding: "40px"
  },

  heading: {
    textAlign: "center",
    color: "#0f172a",
    marginBottom: "40px",
    fontSize: "38px",
    fontWeight: "700"
  },

  emptyBox: {
    background: "#ffffff",
    padding: "50px",
    borderRadius: "20px",
    textAlign: "center",
    maxWidth: "600px",
    margin: "auto",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
  },

  grid: {
    display: "flex",
    flexDirection: "column",
    gap: "25px",
    maxWidth: "1200px",
    margin: "auto"
  },

  card: {
    display: "flex",
    background: "#ffffff",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    transition: "all 0.3s ease",
    cursor: "pointer"
  },

  img: {
    width: "320px",
    height: "230px",
    objectFit: "cover"
  },

  content: {
    flex: 1,
    padding: "25px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  },

  badge: {
    alignSelf: "flex-start",
    background: "#dcfce7",
    color: "#16a34a",
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
    marginBottom: "12px"
  },

  title: {
    color: "#0f172a",
    fontSize: "26px",
    marginBottom: "12px"
  },

  info: {
    color: "#475569",
    marginBottom: "8px",
    fontSize: "15px"
  },

  price: {
    marginTop: "15px",
    fontSize: "30px",
    color: "#2563eb",
    fontWeight: "700"
  }
};

export default BookingList;