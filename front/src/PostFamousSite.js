import React, { useState } from "react";
import axios from "axios";

function PostFamousSite() {

    const user =
  JSON.parse(localStorage.getItem("user"));
    

  const [form, setForm] = useState({
    title: "",
    description: "",
    country: "",
    state_region: "",
    city: "",
    category: "",
    recognition_type: "",
    image: "",
    video: "",
    map_link: "",
    latitude: "",
    longitude: "",
    entry_fee: "",
    best_time: "",
    established_year: "",
    visitors_per_year: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const data = {

      ...form,

      host_name: user?.name,

      host_mobile: user?.mobile

    };

    await axios.post(
      "http://localhost:3009/post-famous-site",
      data
    );

    alert(
      "Famous Site Added Successfully ✅"
    );

    setForm({
      title: "",
      description: "",
      country: "",
      state_region: "",
      city: "",
      category: "",
      recognition_type: "",
      image: "",
      video: "",
      map_link: "",
      latitude: "",
      longitude: "",
      entry_fee: "",
      best_time: "",
      established_year: "",
      visitors_per_year: ""
    });

  } catch (err) {

    console.error(err);

    alert("Failed ❌");

  }

};

  return (
    <div style={styles.page}>

      <div style={styles.container}>

        <h1>🌍 Post Famous Site</h1>

        <form onSubmit={handleSubmit}>

          <input
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            style={styles.input}
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="country"
            placeholder="Country"
            value={form.country}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="state_region"
            placeholder="State / Region"
            value={form.state_region}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="recognition_type"
            placeholder="Recognition Type"
            value={form.recognition_type}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="image"
            placeholder="Image URL"
            value={form.image}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="video"
            placeholder="Video URL"
            value={form.video}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="map_link"
            placeholder="Google Map Link"
            value={form.map_link}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="latitude"
            placeholder="Latitude"
            value={form.latitude}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="longitude"
            placeholder="Longitude"
            value={form.longitude}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="entry_fee"
            placeholder="Entry Fee"
            value={form.entry_fee}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="best_time"
            placeholder="Best Time to Visit"
            value={form.best_time}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="established_year"
            placeholder="Established Year"
            value={form.established_year}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="visitors_per_year"
            placeholder="Visitors Per Year"
            value={form.visitors_per_year}
            onChange={handleChange}
            style={styles.input}
          />

          <button
            type="submit"
            style={styles.button}
          >
            Add Famous Site
          </button>

        </form>

      </div>

    </div>
  );
}

const styles = {

  page: {
    minHeight: "100vh",
    background: "#f4f6f9",
    padding: "30px"
  },

  container: {
    maxWidth: "900px",
    margin: "auto",
    background: "#fff",
    padding: "30px",
    borderRadius: "15px"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "12px"
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer"
  }

};

export default PostFamousSite;