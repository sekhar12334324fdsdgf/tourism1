import React from "react";

function TouristSpots() {
  const places = [
    {
      name: "Goa Beach",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      desc: "Beautiful beaches with vibrant nightlife."
    },
    {
      name: "Taj Mahal",
      image: "https://images.unsplash.com/photo-1587135941948-670b381f08ce",
      desc: "Symbol of love and one of the 7 wonders."
    },
    {
      name: "Kerala Backwaters",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      desc: "Peaceful boat rides through nature."
    },
    {
      name: "Araku Valley",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      desc: "A beautiful hill station near Andhra Pradesh."
    },

    // NEW 15 PLACES 👇

    {
      name: "Manali",
      image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7",
      desc: "Snow-covered mountains and adventure activities."
    },
    {
      name: "Jaipur",
      image: "https://images.unsplash.com/photo-1599661046289-e31897846e41",
      desc: "The Pink City famous for forts and palaces."
    },
    {
      name: "Ooty",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      desc: "A scenic hill station with tea gardens."
    },
    {
      name: "Ladakh",
      image: "https://images.unsplash.com/photo-1599940824393-2f4b5e6c5e14",
      desc: "High-altitude desert with stunning landscapes."
    },
    {
      name: "Mysore Palace",
      image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3",
      desc: "Historic palace with royal architecture."
    },
    {
      name: "Rishikesh",
      image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482",
      desc: "Yoga capital of the world and river rafting hub."
    },
    {
      name: "Andaman Islands",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      desc: "Crystal clear beaches and marine life."
    },
    {
      name: "Darjeeling",
      image: "https://images.unsplash.com/photo-1549887534-1541e9326642",
      desc: "Famous for tea plantations and mountain views."
    },
    {
      name: "Hampi",
      image: "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e",
      desc: "Ancient ruins and UNESCO heritage site."
    },
    {
      name: "Kodaikanal",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      desc: "Princess of hill stations with lakes and greenery."
    },
    {
      name: "Varanasi",
      image: "https://images.unsplash.com/photo-1561361513-2d000a50f9b0",
      desc: "Spiritual city on the banks of Ganga river."
    },
    {
      name: "Shimla",
      image: "https://images.unsplash.com/photo-1597074866923-dc0589150358",
      desc: "Colonial hill station with cool climate."
    },
    {
      name: "Udaipur",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
      desc: "City of lakes with royal palaces."
    },
    {
      name: "Coorg",
      image: "https://images.unsplash.com/photo-1605538883669-825fd1e2ef38",
      desc: "Coffee plantations and misty hills."
    },
    {
      name: "Amritsar",
      image: "https://images.unsplash.com/photo-1589307004394-0c6e6a4f6ebb",
      desc: "Home to the Golden Temple and rich culture."
    }
  ];

  const styles = {
    container: {
      padding: "30px",
    },
    title: {
      textAlign: "center",
      marginBottom: "20px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "20px",
    },
    card: {
      borderRadius: "15px",
      overflow: "hidden",
      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
      cursor: "pointer",
      transition: "0.3s",
      background: "#fff",
    },
    image: {
      width: "100%",
      height: "180px",
      objectFit: "cover",
    },
    content: {
      padding: "15px",
    },
    name: {
      fontSize: "18px",
      fontWeight: "bold",
    },
    desc: {
      fontSize: "14px",
      color: "#555",
      marginTop: "5px",
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Tourist Places</h2>

      <div style={styles.grid}>
        {places.map((place, index) => (
          <div
            key={index}
            style={styles.card}
            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img src={place.image} alt={place.name} style={styles.image} />

            <div style={styles.content}>
              <div style={styles.name}>{place.name}</div>
              <div style={styles.desc}>{place.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TouristSpots;