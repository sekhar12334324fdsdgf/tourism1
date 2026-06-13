import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditTourism() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    address: "",
    map_link: "",
    price: "",
    extra_details: "",
    place_type: "",
    host_name: "",
    host_mobile: "",
    facilities: "",
    check_in: "",
    check_out: "",
    max_guests: ""
  });

  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);

  const [newImages, setNewImages] = useState([]);
  const [newVideos, setNewVideos] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:3009/tourism/${id}`)
      .then((res) => {
        const data = res.data;

        setForm({
          title: data.title || "",
          description: data.description || "",
          address: data.address || "",
          map_link: data.map_link || "",
          price: data.price || "",
          extra_details: data.extra_details || "",
          place_type: data.place_type || "",
          host_name: data.host_name || "",
          host_mobile: data.host_mobile || "",
          facilities: data.facilities || "",
          check_in: data.check_in || "",
          check_out: data.check_out || "",
          max_guests: data.max_guests || ""
        });

        setImages(data.images || []);
        setVideos(data.videos || []);
      })
      .catch(console.error);
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const removeVideo = (index) => {
    setVideos(videos.filter((_, i) => i !== index));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    data.append(
      "remainingImages",
      JSON.stringify(images)
    );

    data.append(
      "remainingVideos",
      JSON.stringify(videos)
    );

    newImages.forEach((img) => {
      data.append("images", img);
    });

    newVideos.forEach((vid) => {
      data.append("videos", vid);
    });

    try {
      await axios.put(
        `http://localhost:3009/tourism/${id}`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Updated Successfully ✅");
      navigate("/host-dashboard");

    } catch (err) {
      console.error(err);
      alert("Update Failed ❌");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2>Edit Tourism Spot</h2>

        <form onSubmit={handleUpdate}>

          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Title"
            style={styles.input}
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            style={styles.input}
          />

          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            style={styles.input}
          />

          <input
            name="map_link"
            value={form.map_link}
            onChange={handleChange}
            placeholder="Map Link"
            style={styles.input}
          />

          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="Price"
            style={styles.input}
          />

          <input
            name="place_type"
            value={form.place_type}
            onChange={handleChange}
            placeholder="Place Type"
            style={styles.input}
          />

          <textarea
            name="extra_details"
            value={form.extra_details}
            onChange={handleChange}
            placeholder="Extra Details"
            style={styles.input}
          />

          <h3>Host Details</h3>

          <input
            name="host_name"
            value={form.host_name}
            onChange={handleChange}
            placeholder="Host Name"
            style={styles.input}
          />

          <input
            name="host_mobile"
            value={form.host_mobile}
            onChange={handleChange}
            placeholder="Host Mobile"
            style={styles.input}
          />

          <textarea
            name="facilities"
            value={form.facilities}
            onChange={handleChange}
            placeholder="Facilities"
            style={styles.input}
          />

          <label>Check In</label>

          <input
            type="time"
            name="check_in"
            value={form.check_in}
            onChange={handleChange}
            style={styles.input}
          />

          <label>Check Out</label>

          <input
            type="time"
            name="check_out"
            value={form.check_out}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="number"
            name="max_guests"
            value={form.max_guests}
            onChange={handleChange}
            placeholder="Maximum Guests"
            style={styles.input}
          />

          <h3>Existing Images</h3>

          <div style={styles.mediaGrid}>
            {images.map((img, index) => (
              <div key={index}>
                <img
                  src={`http://localhost:3009/uploads/${img}`}
                  alt=""
                  style={styles.preview}
                />

                <button
                  type="button"
                  onClick={() => removeImage(index)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <h3>Add New Images</h3>

          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) =>
              setNewImages(
                Array.from(e.target.files)
              )
            }
          />

          <h3>Existing Videos</h3>

          <div style={styles.mediaGrid}>
            {videos.map((vid, index) => (
              <div key={index}>
                <video
                  controls
                  src={`http://localhost:3009/uploads/${vid}`}
                  style={styles.preview}
                />

                <button
                  type="button"
                  onClick={() => removeVideo(index)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <h3>Add New Videos</h3>

          <input
            type="file"
            multiple
            accept="video/*"
            onChange={(e) =>
              setNewVideos(
                Array.from(e.target.files)
              )
            }
          />

          <button
            type="submit"
            style={styles.button}
          >
            Update Tourism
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
    padding: "10px",
    marginBottom: "10px"
  },
  mediaGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "20px"
  },
  preview: {
    width: "120px",
    height: "120px",
    objectFit: "cover"
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "green",
    color: "#fff",
    border: "none",
    marginTop: "20px"
  }
};

export default EditTourism;