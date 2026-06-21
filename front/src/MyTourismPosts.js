import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MyTourismPosts() {
  const [posts, setPosts] = useState([]);
  const [famousPosts, setFamousPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;

    // Tourism Posts
    axios
      .get(`http://localhost:3009/host-tourism/${user.mobile}`)
      .then((res) => setPosts(res.data))
      .catch(console.error);

    // Famous Sites
    axios
      .get(`http://localhost:3009/host-famous-sites/${user.mobile}`)
      .then((res) => setFamousPosts(res.data))
      .catch(console.error);
  }, []);

  // DELETE BOTH TOURISM & FAMOUS SITES
  const handleDelete = async (id, type) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    try {
      if (type === "tourism") {
        await axios.delete(`http://localhost:3009/tourism/${id}`);
        setPosts(posts.filter((post) => post.id !== id));
      } else {
        await axios.delete(`http://localhost:3009/famous-sites/${id}`);
        setFamousPosts(famousPosts.filter((site) => site.id !== id));
      }
      alert("Deleted Successfully ✅");
    } catch (err) {
      console.error(err);
      alert("Delete Failed ❌");
    }
  };

  return (
    <div style={styles.page}>
      {/* TOURISM POSTS */}
      <h1 style={styles.heading}>🏡 My Tourism Posts</h1>

      {posts.length === 0 ? (
        <div style={styles.emptyBox}>
          <h2>No Tourism Posts Found</h2>
          <p>Start posting your tourism places 🚀</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {posts.map((item) => {
            let images = [];
            try {
              images =
                typeof item.images === "string"
                  ? JSON.parse(item.images)
                  : item.images;
            } catch {
              images = [];
            }

            return (
              <div key={item.id} style={styles.card}>
                <img
                  src={
                    images?.[0]?.startsWith("http")
                      ? images[0]
                      : `http://localhost:3009/uploads/${images?.[0]}`
                  }
                  alt={item.title}
                  style={styles.image}
                />
                <div style={styles.content}>
                  <h2>{item.title}</h2>
                  <p>📍 {item.address}</p>
                  <p>💰 ₹ {item.price}</p>
                  <p>⭐ {item.rating || 0}</p>
                  <div style={styles.btnContainer}>
                    <button
                      style={styles.editButton}
                      onClick={() => navigate(`/edit-tourism/${item.id}`)}
                    >
                      ✏ Edit
                    </button>
                    <button
                      style={styles.deleteButton}
                      onClick={() => handleDelete(item.id, "tourism")}
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* FAMOUS SITES */}
      <h1 style={{ ...styles.heading, marginTop: "60px" }}>
        🌍 My Famous Sites
      </h1>

      {famousPosts.length === 0 ? (
        <div style={styles.emptyBox}>
          <h2>No Famous Sites Found</h2>
          <p>Add your first famous site 🌍</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {famousPosts.map((item) => (
            <div key={item.id} style={styles.card}>
              <img src={item.image} alt={item.title} style={styles.image} />
              <div style={styles.content}>
                <h2>{item.title}</h2>
                <p>🌎 {item.country}</p>
                <p>🏆 {item.recognition_type}</p>
                <div style={styles.btnContainer}>
                  <button
                    style={styles.editButton}
                    onClick={() => navigate(`/edit-famous-site/${item.id}`)}
                  >
                    ✏ Edit
                  </button>
                  <button
                    style={styles.deleteButton}
                    onClick={() => handleDelete(item.id, "famous")}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Example styles object (you can customize)
const styles = {
  page: { padding: "20px", fontFamily: "Arial, sans-serif" },
  heading: { fontSize: "28px", fontWeight: "bold" },
  emptyBox: { textAlign: "center", padding: "20px", background: "#f5f5f5" },
  grid: { display: "flex", flexWrap: "wrap", gap: "20px" },
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    overflow: "hidden",
    width: "300px",
    background: "#fff",
  },
  image: { width: "100%", height: "200px", objectFit: "cover" },
  content: { padding: "15px" },
  btnContainer: { display: "flex", justifyContent: "space-between", marginTop: "10px" },
  editButton: { background: "#4caf50", color: "#fff", padding: "8px 12px", border: "none", borderRadius: "4px" },
  deleteButton: { background: "#f44336", color: "#fff", padding: "8px 12px", border: "none", borderRadius: "4px" },
};

export default MyTourismPosts;
