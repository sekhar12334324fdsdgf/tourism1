import React, { useEffect, useState } from "react";

function WishlistPage() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(data);
  }, []);

  const removeItem = (id) => {
    const updated = wishlist.filter(item => item.id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>❤️ My Wishlist</h2>

      {wishlist.length === 0 ? (
        <p style={styles.empty}>No items in wishlist 😔</p>
      ) : (
        <div style={styles.grid}>
          {wishlist.map((item) => (
            <div key={item.id} style={styles.card}>

              {/* IMAGE */}
              <img
                src={item.images?.[0]}
                alt="tour"
                style={styles.img}
              />

              {/* DETAILS */}
              <div style={styles.content}>
                <h3>{item.title}</h3>
                <p>{item.address}</p>
                <h4>₹ {item.price}</h4>

                <button
                  onClick={() => removeItem(item.id)}
                  style={styles.btn}
                >
                  ❌ Remove
                </button>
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
    padding: "30px",
    background: "#0f172a",
    minHeight: "100vh",
    color: "white"
  },

  heading: {
    textAlign: "center",
    marginBottom: "20px"
  },

  empty: {
    textAlign: "center",
    marginTop: "40px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px"
  },

  card: {
    background: "#1e293b",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
    transition: "0.3s"
  },

  img: {
    width: "100%",
    height: "180px",
    objectFit: "cover"
  },

  content: {
    padding: "15px"
  },

  btn: {
    marginTop: "10px",
    padding: "8px 12px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default WishlistPage;