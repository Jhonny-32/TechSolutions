import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchServices } from "../api/fetchServices";

export default function Dashboard() {
  const [dashboard, setDashboard] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchServices().then(response => setDashboard(response.data));
  }, []);

  return (
    <section style={{ padding: "2rem 2rem" }}>
      <h2 style={{ textAlign: "center", fontSize: "2rem", margin: "2rem 0" }}>Catalogo Servicios</h2>
      <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: "1.5rem" }}>
        <button
          style={{
            backgroundColor: "#28a745",
            color: "#fff",
            padding: "0.75rem 1.5rem",
            border: "none",
            borderRadius: "4px",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "1rem"
          }}
          onClick={() => navigate('/registerService')}
        >
          Agregar producto
        </button>
      </div>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "2rem",
        justifyContent: "center"
      }}>
        {dashboard.map((dashboardItem, idx) => (
          <Link
            key={idx}
            to={`/services/${encodeURIComponent(dashboardItem.name)}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div style={{ textAlign: "center", cursor: "pointer" }}>
              <img src={dashboardItem.image} alt={dashboardItem.name} style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "4px" }} />
              <div style={{ marginTop: "1rem", fontWeight: "bold" }}>{dashboardItem.name}</div>
              <div style={{ color: "#555" }}>{dashboardItem.price}</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}