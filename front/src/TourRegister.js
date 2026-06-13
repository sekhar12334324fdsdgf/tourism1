import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [role, setRole] = useState("tourist"); // 👈 role
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage("❌ Passwords do not match");
      return;
    }

    // 👇 dynamic API
    const url =
      role === "tourist"
        ? "http://localhost:3009/tourreg"
        : "http://localhost:3009/hostreg";

    axios
      .post(url, {
        name: formData.name,
        mobile: formData.mobile,
        email: formData.email,
        password: formData.password,
      })
      .then((res) => {
        setMessage(res.data.message || "✅ Registered successfully");

        // 👇 redirect based on role
        if (role === "tourist") {
          navigate("/");
        } else {
          navigate("/");
        }
      })
      .catch(() => {
        setMessage("❌ Registration failed");
      });
  };

  // 🌴 Styles
  const styles = {
    container: {
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background:
        "linear-gradient(to right, #00c6ff, #0072ff), url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
      backgroundSize: "cover",
      backgroundBlendMode: "overlay",
      fontFamily: "Poppins, sans-serif",
    },
    card: {
      background: "rgba(255, 255, 255, 0.2)",
      backdropFilter: "blur(20px)",
      padding: "40px",
      borderRadius: "20px",
      width: "350px",
      textAlign: "center",
      color: "white",
    },
    input: {
      width: "100%",
      padding: "12px",
      margin: "10px 0",
      borderRadius: "10px",
      border: "none",
      background: "rgba(255,255,255,0.6)",
      color: "#000",
    },
    button: {
      width: "100%",
      padding: "12px",
      marginTop: "15px",
      borderRadius: "10px",
      border: "none",
      background: "linear-gradient(to right, #ff7e5f, #feb47b)",
      color: "white",
      cursor: "pointer",
    },
    roleBtn: {
      margin: "5px",
      padding: "8px 15px",
      borderRadius: "20px",
      border: "none",
      cursor: "pointer",
    },
    active: {
      background: "#ff7e5f",
      color: "white",
    },
    inactive: {
      background: "#ddd",
      color: "#000",
    },
    message: {
      marginTop: "10px",
      color: "#ffd369",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Join the Journey ✈️</h2>

        {/* 👇 ROLE SELECTION */}
        <div>
          <button
            style={{
              ...styles.roleBtn,
              ...(role === "tourist" ? styles.active : styles.inactive),
            }}
            onClick={() => setRole("tourist")}
          >
            Tourist
          </button>

          <button
            style={{
              ...styles.roleBtn,
              ...(role === "host" ? styles.active : styles.inactive),
            }}
            onClick={() => setRole("host")}
          >
            Host
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            style={styles.input}
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
            required
          />

          <button style={styles.button} type="submit">
            Register as {role}
          </button>
        </form>

        <p style={styles.message}>{message}</p>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;