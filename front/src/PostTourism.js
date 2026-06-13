import React, { useState } from "react";
import axios from "axios";

function PostTourism() {

  const [form, setForm] = useState({
    title: "",
    description: "",
    address: "",
    mapLink: "",
    price: "",
    details: "",
    placeType: "",
    hostName: "",
    hostMobile: "",
    facilities: "",
    checkIn: "",
    checkOut: "",
    maxGuests: ""
  });

  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Title is required");
      return;
    }

    if (!form.description.trim()) {
      alert("Description is required");
      return;
    }

    if (!form.placeType) {
      alert("Please select place type");
      return;
    }

    if (!form.hostName.trim()) {
      alert("Host Name is required");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.hostMobile)) {
      alert("Enter valid 10 digit mobile number");
      return;
    }

    if (images.length < 1) {
      alert("At least 1 image is required");
      return;
    }

    const allowedImages = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    const allowedVideos = [
      "video/mp4",
      "video/webm"
    ];

    for (let img of images) {
      if (img.size > 5 * 1024 * 1024) {
        alert(`${img.name} exceeds 5MB limit`);
        return;
      }

      if (!allowedImages.includes(img.type)) {
        alert(
          `${img.name}

Unsupported Image Format

Supported:
JPG
PNG
WEBP`
        );
        return;
      }
    }

    for (let vid of videos) {

      if (vid.size > 50 * 1024 * 1024) {
        alert(`${vid.name} exceeds 50MB limit`);
        return;
      }

      if (!allowedVideos.includes(vid.type)) {
        alert(
          `${vid.name}

Unsupported Video Format

Supported:
MP4
WEBM

Convert Here:
https://cloudconvert.com`
        );
        return;
      }
    }

    const data = new FormData();

    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    images.forEach((img) => {
      data.append("images", img);
    });

    videos.forEach((vid) => {
      data.append("videos", vid);
    });

    setLoading(true);

    try {

      await axios.post(
        "http://localhost:3009/post-tourism",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Tourism Spot Uploaded Successfully ✅");

      setForm({
        title: "",
        description: "",
        address: "",
        mapLink: "",
        price: "",
        details: "",
        placeType: "",
        hostName: "",
        hostMobile: "",
        facilities: "",
        checkIn: "",
        checkOut: "",
        maxGuests: ""
      });

      setImages([]);
      setVideos([]);

    } catch (err) {

      console.error(err);

      alert("Upload Failed ❌");

    } finally {

      setLoading(false);

    }
  };

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f4f6f9",
      padding: "40px"
    },

    container: {
      maxWidth: "1000px",
      margin: "auto",
      background: "#fff",
      borderRadius: "20px",
      padding: "30px",
      boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
    },

    title: {
      textAlign: "center",
      marginBottom: "25px"
    },

    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "12px",
      borderRadius: "10px",
      border: "1px solid #ddd",
      boxSizing: "border-box"
    },

    label: {
      fontWeight: "bold",
      display: "block",
      marginBottom: "5px",
      marginTop: "10px"
    },

    previewGrid: {
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
      marginTop: "10px",
      marginBottom: "20px"
    },

    img: {
      width: "120px",
      height: "120px",
      objectFit: "cover",
      borderRadius: "10px"
    },

    video: {
      width: "180px",
      height: "120px",
      borderRadius: "10px"
    },

    button: {
      width: "100%",
      padding: "15px",
      border: "none",
      borderRadius: "10px",
      background: "#007bff",
      color: "#fff",
      fontSize: "16px",
      cursor: "pointer"
    },

    helpBox: {
      background: "#fff3cd",
      padding: "15px",
      borderRadius: "10px",
      marginTop: "20px",
      marginBottom: "20px"
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <h2 style={styles.title}>
          🏡 Post Tourism Spot
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            name="title"
            placeholder="Tourism Title"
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
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="mapLink"
            placeholder="Google Map Link"
            value={form.mapLink}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            style={styles.input}
          />

          <textarea
            name="details"
            placeholder="Extra Details"
            value={form.details}
            onChange={handleChange}
            style={styles.input}
          />

          <select
            name="placeType"
            value={form.placeType}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="">Select Place Type</option>
            <option>Beach</option>
            <option>Hill Station</option>
            <option>Adventure</option>
            <option>Mountain</option>
            <option>Forest</option>
            <option>Heritage</option>
            <option>Spiritual</option>
            <option>Island</option>
            <option>Waterfall</option>
            <option>Luxury</option>
            <option>Camping</option>
            <option>Valley</option>
            <option>Wildlife</option>
            <option>Lake</option>
            <option>Desert</option>
            <option>Backwaters</option>
            <option>Rural</option>
            <option>Eco Tourism</option>
            <option>Honeymoon</option>
          </select>

          <h3>👤 Host Details</h3>

          <input
            name="hostName"
            placeholder="Host Name"
            value={form.hostName}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="hostMobile"
            placeholder="Host Mobile Number"
            value={form.hostMobile}
            onChange={handleChange}
            style={styles.input}
          />

          <textarea
            name="facilities"
            placeholder="WiFi, Parking, Food, Guide..."
            value={form.facilities}
            onChange={handleChange}
            style={styles.input}
          />

          <label style={styles.label}>
            Check In
          </label>

          <input
            type="time"
            name="checkIn"
            value={form.checkIn}
            onChange={handleChange}
            style={styles.input}
          />

          <label style={styles.label}>
            Check Out
          </label>

          <input
            type="time"
            name="checkOut"
            value={form.checkOut}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="number"
            name="maxGuests"
            placeholder="Maximum Guests"
            value={form.maxGuests}
            onChange={handleChange}
            style={styles.input}
          />

          <label style={styles.label}>
            Upload Images (Minimum 1 Required)
          </label>

          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) =>
              setImages(Array.from(e.target.files))
            }
          />

          <div style={styles.previewGrid}>
            {images.map((img, i) => (
              <img
                key={i}
                src={URL.createObjectURL(img)}
                alt=""
                style={styles.img}
              />
            ))}
          </div>

          <label style={styles.label}>
            Upload Videos (Optional)
          </label>

          <input
            type="file"
            multiple
            accept="video/mp4,video/webm"
            onChange={(e) =>
              setVideos(Array.from(e.target.files))
            }
          />

          <div style={styles.previewGrid}>
            {videos.map((vid, i) => (
              <video
                key={i}
                controls
                src={URL.createObjectURL(vid)}
                style={styles.video}
              />
            ))}
          </div>

          <div style={styles.helpBox}>
            <h4>⚠ Unsupported File?</h4>

            <p>
              Supported Images:
              JPG, PNG, WEBP
            </p>

            <p>
              Supported Videos:
              MP4, WEBM
            </p>

            <p>
              Convert Files Here:
            </p>

            <a
              href="https://cloudconvert.com"
              target="_blank"
              rel="noreferrer"
            >
              CloudConvert
            </a>

            <br />

            <a
              href="https://www.freeconvert.com"
              target="_blank"
              rel="noreferrer"
            >
              FreeConvert
            </a>
          </div>

          <button
            type="submit"
            style={styles.button}
            disabled={loading}
          >
            {loading
              ? "Uploading..."
              : "Submit Tourism Post"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default PostTourism;