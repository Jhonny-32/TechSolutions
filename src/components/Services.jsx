import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchServices } from "../api/fetchServices";

export default function Services() {
  const [services, setServices] = useState([]);

useEffect(() => {
  fetchServices().then(response => setServices(response.data));
}, []);

  return (
    <section style={{ padding: "2rem 2rem" }}>
      <h2 style={{ textAlign: "center", fontSize: "2rem", margin: "2rem 0" }}>Nuestros servicios</h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "2rem",
        justifyContent: "center"
      }}>
        {services.map((service, idx) => (
          <Link
            key={idx}
            to={`/services/${encodeURIComponent(service.name)}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div style={{ textAlign: "center", cursor: "pointer" }}>
              <img src={service.image} alt={service.name} style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "4px" }} />
              <div style={{ marginTop: "1rem", fontWeight: "bold" }}>{service.name}</div>
              <div style={{ color: "#555" }}>{service.price}</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}