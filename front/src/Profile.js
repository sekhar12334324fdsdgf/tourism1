import React, { useEffect, useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const loggedUser = JSON.parse(localStorage.getItem("user"));

  const [wishlistCount, setWishlistCount] = useState(0);
  const [bookingCount, setBookingCount] = useState(0);

  useEffect(() => {
    const wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    const bookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    setWishlistCount(wishlist.length);
    setBookingCount(bookings.length);
  }, []);

  if (!loggedUser) {
    return <Navigate to="/login" />;
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* HEADER */}
        <div style={styles.header}>
          <div style={styles.avatar}>
            {loggedUser?.name?.charAt(0)?.toUpperCase()}
          </div>

          <h2 style={styles.name}>
            {loggedUser?.name}
          </h2>

          <p style={styles.role}>
            {loggedUser?.role === "host"
              ? "🏡 Tourism Host"
              : "✈ Tourist"}
          </p>
        </div>

        {/* DETAILS */}
        <div style={styles.content}>

          <div style={styles.infoCard}>
            <span>📧 Email</span>
            <strong>{loggedUser?.email}</strong>
          </div>

          <div style={styles.infoCard}>
            <span>📱 Mobile</span>
            <strong>{loggedUser?.mobile}</strong>
          </div>

          <div style={styles.infoCard}>
            <span>👤 Role</span>
            <strong>{loggedUser?.role}</strong>
          </div>

          {/* STATS */}
          <div style={styles.statsContainer}>
            <div style={styles.statCard}>
              <h2>{wishlistCount}</h2>
              <p>❤️ Wishlist</p>
            </div>

            <div style={styles.statCard}>
              <h2>{bookingCount}</h2>
              <p>📅 Bookings</p>
            </div>
          </div>

          {/* ACTIONS */}
          <button
            style={styles.actionBtn}
            onClick={() => navigate("/wishlist")}
          >
            ❤️ View Wishlist
          </button>

          <button
            style={styles.actionBtn}
            onClick={() => navigate("/my-bookings")}
          >
            📅 My Bookings
          </button>

          {loggedUser?.role === "host" && (
            <>
              <button
                style={styles.actionBtn}
                onClick={() => navigate("/post-tourism")}
              >
                🏡 Post Tourism
              </button>

              <button
                style={styles.actionBtn}
                onClick={() => navigate("/rural")}
              >
                ✏ Manage Tourism Posts
              </button>
            </>
          )}

          <button
            style={styles.logoutBtn}
            onClick={() => {
              localStorage.removeItem("user");
              navigate("/");
            }}
          >
            🚪 Logout
          </button>

        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f3f4f6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px",
    fontFamily: "Inter, sans-serif"
  },

  card: {
    width: "450px",
    background: "#ffffff",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
  },

  header: {
    textAlign: "center",
    padding: "30px",
    background: "#2563eb",
    color: "white"
  },

  avatar: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    background: "white",
    color: "#2563eb",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "35px",
    fontWeight: "bold",
    margin: "auto",
    marginBottom: "10px"
  },

  name: {
    margin: 0
  },

  role: {
    marginTop: "5px"
  },

  content: {
    padding: "20px"
  },

  infoCard: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px",
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    marginBottom: "10px"
  },

  statsContainer: {
    display: "flex",
    gap: "10px",
    margin: "20px 0"
  },

  statCard: {
    flex: 1,
    textAlign: "center",
    padding: "15px",
    background: "#f9fafb",
    borderRadius: "10px",
    border: "1px solid #e5e7eb"
  },

  actionBtn: {
    width: "100%",
    padding: "12px",
    marginBottom: "10px",
    border: "none",
    borderRadius: "10px",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
    fontWeight: "600"
  },

  logoutBtn: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    background: "#ef4444",
    color: "white",
    cursor: "pointer",
    fontWeight: "600"
  }
};

export default Profile;