import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function BookingPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // 🔹 BASIC STATES
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [date, setDate] = useState("");
  const [people, setPeople] = useState(1);

  const [upi, setUpi] = useState("");
  const [card, setCard] = useState("");

  // 🔥 OTP STATES
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [verified, setVerified] = useState(false);

  const [paid, setPaid] = useState(false);

  if (!state) return <h2>No booking data</h2>;

  const total = state.price * people;

  // 📲 SEND OTP (REAL BACKEND)
  const sendOtp = async () => {
    if (!mobile || mobile.length !== 10) {
      return alert("Enter valid mobile number 📱");
    }

    try {
      await axios.post("http://localhost:3009/send-otp", { mobile });

      setShowOtp(true);
      alert("OTP sent to your mobile 📲");

    } catch (err) {
      alert("OTP failed ❌");
    }
  };

  // 🔐 VERIFY OTP (REAL BACKEND)
  const verifyOtp = async () => {
    try {
      await axios.post("http://localhost:3009/verify-otp", {
        mobile,
        otp
      });

      setVerified(true);
      setShowOtp(false);

      alert("Mobile Verified ✅");

    } catch {
      alert("Invalid OTP ❌");
    }
  };

  // 💳 PAYMENT
  const handlePayment = () => {
    if (!date) return alert("Select travel date 📅");

    if (!verified) {
      return alert("Verify mobile number first 📱");
    }

    if (paymentMethod === "UPI" && !upi) {
      return alert("Enter UPI ID ❗");
    }

    if (paymentMethod === "Card" && !card) {
      return alert("Enter Card details ❗");
    }

    setTimeout(() => {
      setPaid(true);
      alert("Payment Successful ✅");
    }, 1200);
  };

  // ✅ CONFIRM BOOKING
  const confirmBooking = () => {
    if (!paid) return alert("Complete payment first ❗");

    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.push({
      ...state,
      date,
      people,
      total,
      paymentMethod,
      mobile
    });

    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("Booking Confirmed 🎉");

   navigate("/booking-success", { state });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        {/* LEFT SIDE */}
        <div style={styles.left}>
          <img src={state.images?.[0]} style={styles.img} alt="" />
          <h2>{state.title}</h2>
          <p style={{ opacity: 0.7 }}>{state.address}</p>
        </div>

        {/* RIGHT SIDE */}
        <div style={styles.right}>

          <h2 style={styles.heading}>Secure Booking</h2>

          {/* 📱 MOBILE */}
          <label>Mobile Number</label>
          <input
            type="number"
            placeholder="Enter mobile"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            style={styles.input}
          />

          <button style={styles.payBtn} onClick={sendOtp}>
            Send OTP 📲
          </button>

          {/* OTP */}
          {showOtp && (
            <div style={styles.otpBox}>
              <input
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                style={styles.input}
              />

              <button onClick={verifyOtp} style={styles.payBtn}>
                Verify OTP
              </button>
            </div>
          )}

          {verified && (
            <p style={{ color: "#22c55e" }}>✅ Mobile Verified</p>
          )}

          {/* DATE */}
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={styles.input}
          />

          {/* PEOPLE */}
          <label>People</label>
          <input
            type="number"
            min="1"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            style={styles.input}
          />

          <h3 style={styles.price}>₹ {total}</h3>

          {/* PAYMENT */}
          <div style={styles.paymentOptions}>
            {["UPI", "Card", "Cash"].map((m) => (
              <button
                key={m}
                onClick={() => setPaymentMethod(m)}
                style={{
                  ...styles.optionBtn,
                  background: paymentMethod === m ? "#ffffff" : "#f3f3f3"
                }}
              >
                {m}
              </button>
            ))}
          </div>

          {paymentMethod === "UPI" && (
            <input
              placeholder="Enter UPI ID"
              value={upi}
              onChange={(e) => setUpi(e.target.value)}
              style={styles.input}
            />
          )}

          {paymentMethod === "Card" && (
            <input
              placeholder="Enter Card Number"
              value={card}
              onChange={(e) => setCard(e.target.value)}
              style={styles.input}
            />
          )}

          {paymentMethod === "Cash" && (
            <p style={{ marginTop: "10px" }}>Pay at location</p>
          )}

          {/* PAY */}
          <button style={styles.payBtn} onClick={handlePayment}>
            Pay Now
          </button>

          {paid && (
            <p style={{ color: "#22c55e" }}>✅ Payment Completed</p>
          )}

          {/* CONFIRM */}
          <button style={styles.confirmBtn} onClick={confirmBooking}>
            Confirm Booking
          </button>

        </div>
      </div>
    </div>
  );
}

// 🎨 CLEAN CSS
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#ffffff",
    fontFamily: "Poppins"
  },
  card: {
    display: "flex",
    width: "900px",
    borderRadius: "15px",
    overflow: "hidden",
    background: "#76768e"
  },
  left: {
    width: "45%",
    padding: "20px",
    color: "#fff"
  },
  right: {
    width: "55%",
    padding: "25px",
    color: "#fff"
  },
  img: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "10px"
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "8px",
    border: "none",
    background: "#1f2937",
    color: "#fff"
  },
  payBtn: {
    width: "100%",
    padding: "10px",
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    marginBottom: "10px"
  },
  confirmBtn: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    background: "#22c55e",
    color: "#fff",
    border: "none",
    borderRadius: "8px"
  },
  otpBox: {
    background: "#1f2937",
    padding: "10px",
    borderRadius: "8px"
  },
  paymentOptions: {
    display: "flex",
    gap: "10px"
  },
  optionBtn: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    color: "#fff"
  },
  heading: {
    marginBottom: "10px"
  },
  price: {
    marginBottom: "10px"
  }
};

export default BookingPage;