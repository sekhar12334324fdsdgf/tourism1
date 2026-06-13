import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const [input, setInput] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [role, setRole] = useState("tourist");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const url =
      role === "tourist"
        ? "http://localhost:3009/tourlogin"
        : "http://localhost:3009/hostlogin";

    axios
      .post(url, { input, password })
      .then((res) => {
        const userData = res.data.user;

        // ✅ attach role
        userData.role = role;

        // ✅ store full user
        localStorage.setItem("user", JSON.stringify(userData));

        navigate("/");
      })
      .catch(() => {
        alert("Login failed ❌");
      });
  };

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
      width: "320px",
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
    activeRole: {
      background: "#ff7e5f",
      color: "white",
    },
    inactiveRole: {
      background: "#ddd",
      color: "#000",
    },
    passwordWrapper: {
      position: "relative",
    },
    eyeBtn: {
      position: "absolute",
      right: "10px",
      top: "50%",
      transform: "translateY(-50%)",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Welcome Back 🌍</h2>

        {/* Role Selection */}
        <div>
          <button
            style={{
              ...styles.roleBtn,
              ...(role === "tourist"
                ? styles.activeRole
                : styles.inactiveRole),
            }}
            onClick={() => setRole("tourist")}
          >
            Tourist
          </button>

          <button
            style={{
              ...styles.roleBtn,
              ...(role === "host"
                ? styles.activeRole
                : styles.inactiveRole),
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
            placeholder="Email or Mobile"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            required
          />

          <div style={styles.passwordWrapper}>
            <input
              style={styles.input}
              type={show ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span style={styles.eyeBtn} onClick={() => setShow(!show)}>
              {show ? "🙈" : "👁"}
            </span>
          </div>

          <button style={styles.button} type="submit">
            Login as {role}
          </button>
        </form>

        <p>
          New user? <Link to="/register">Create account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;