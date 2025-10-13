import React, { useState, useEffect } from "react";

const NearbyHospitals = () => {
  const DEFAULT_LAT = 13.1782837;
  const DEFAULT_LNG = 74.9341312;

  const [coords, setCoords] = useState({ lat: DEFAULT_LAT, lng: DEFAULT_LNG });
  const [type, setType] = useState("hospitals");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setLoading(false);
        },
        () => setLoading(false)
      );
    } else {
      setLoading(false);
    }
  }, []);

  const mapSrc = `https://www.google.com/maps?q=${type}+near+Nitte+Karkala+Karnataka&ll=${coords.lat},${coords.lng}&z=15&output=embed`;

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto", textAlign: "center" }}>
      <h1 style={{ marginBottom: "5px" }}>
        {type === "hospitals" ? "Nearby Hospitals" : "Nearby Medicals"}
      </h1>
      <h3 style={{ marginBottom: "20px", fontWeight: "normal", color: "#555" }}>
        Around NMAMIT — Nitte, Karkala
      </h3>

      {/* Toggle Buttons */}
      <div style={{ marginBottom: "20px" }}>
        {["hospitals", "medicals"].map((item) => (
          <button
            key={item}
            onClick={() => setType(item)}
            style={{
              padding: "8px 16px",
              marginRight: "10px",
              backgroundColor: type === item ? "#3b82f6" : "#e5e7eb",
              color: type === item ? "white" : "black",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              transform: "scale(1)"
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.95)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          >
            {item === "hospitals" ? "Hospitals" : "Medicals"}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: "10px", color: "#555" }}>
        {loading ? "Detecting location..." : `Lat: ${coords.lat.toFixed(5)}, Lng: ${coords.lng.toFixed(5)}`}
      </div>

      <iframe
        src={mapSrc}
        width="100%"
        height="450"
        style={{ border: 0, borderRadius: "10px" }}
        allowFullScreen
        loading="lazy"
        title="Nearby Map"
      ></iframe>
    </div>
  );
};

export default NearbyHospitals;
