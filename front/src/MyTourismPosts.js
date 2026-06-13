import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MyTourismPosts() {

  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {

    const user =
      JSON.parse(localStorage.getItem("user"));

    if (!user) return;

    axios
      .get(
        `http://localhost:3009/host-tourism/${user.mobile}`
      )
      .then((res) => {

        setPosts(res.data);

      })
      .catch(console.error);

  }, []);

  return (
    <div style={styles.page}>

      <h1 style={styles.heading}>
        My Tourism Posts
      </h1>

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

            <div
              key={item.id}
              style={styles.card}
            >

              <img
                src={
                  images?.[0]?.startsWith("http")
                    ? images[0]
                    : `http://localhost:3009/uploads/${images?.[0]}`
                }
                alt=""
                style={styles.image}
              />

              <div style={styles.content}>

                <h2>{item.title}</h2>

                <p>
                  📍 {item.address}
                </p>

                <p>
                  ₹ {item.price}
                </p>

                <button
                  style={styles.button}
                  onClick={() =>
                    navigate(
                      `/edit-tourism/${item.id}`
                    )
                  }
                >
                  Edit Post
                </button>

              </div>

            </div>

          );
        })}

      </div>

    </div>
  );
}

const styles = {
  page: {
    padding: "30px",
    minHeight: "100vh",
    background: "#f4f6f9"
  },

  heading: {
    textAlign: "center",
    marginBottom: "30px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(300px,1fr))",
    gap: "20px"
  },

  card: {
    background: "#fff",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow:
      "0 4px 12px rgba(0,0,0,0.1)"
  },

  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover"
  },

  content: {
    padding: "15px"
  },

  button: {
    width: "100%",
    padding: "10px",
    border: "none",
    borderRadius: "10px",
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer"
  }
};

export default MyTourismPosts;