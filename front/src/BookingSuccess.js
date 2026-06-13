import React, { useState } from "react";
import { useLocation } from "react-router-dom";

function BookingSuccess() {
  const { state } = useLocation();

  const [userLocation, setUserLocation] = useState(null);

  if (!state) return <h2>No booking found</h2>;

  // 📍 GET USER LOCATION
  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
      },
      () => alert("Location permission denied ❌")
    );
  };

  // 🗺 OPEN ROUTE
  const openRoute = (mode) => {
    if (!userLocation) {
      alert("Please enable location first 📍");
      return;
    }

    const url = `https://www.google.com/maps/dir/?api=1
      &origin=${userLocation.lat},${userLocation.lng}
      &destination=${state.address}
      &travelmode=${mode}`;

    window.open(url, "_blank");
  };

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <h2>🎉 Booking Confirmed</h2>

        <img src={state.images?.[0]} style={styles.img} alt="" />

        <h3>{state.title}</h3>
        <p>{state.address}</p>
        <h3>₹ {state.price}</h3>

        <br/>

        {/* 📍 LOCATION */}
        <button style={styles.btn} onClick={getLocation}>
          📍 Get My Location
        </button>

        {/* 🗺 ROUTES */}
        <div style={styles.routes}>
          <button onClick={() => openRoute("driving")}>🚗 Drive</button>
          <button onClick={() => openRoute("walking")}>🚶 Walk</button>
          <button onClick={() => openRoute("transit")}>🚌 Bus</button>
        </div>

      </div>

    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a",
    color: "white"
  },
  card: {
    background: "#1e293b",
    padding: "25px",
    borderRadius: "15px",
    textAlign: "center",
    width: "350px"
  },
  img: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "10px"
  },
  btn: {
    marginTop: "10px",
    padding: "10px",
    width: "100%",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "8px"
  },
  routes: {
    display: "flex",
    gap: "10px",
    marginTop: "15px",
    justifyContent: "center"
  }
};

export default BookingSuccess;