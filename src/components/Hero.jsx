import React from "react";

export default function Hero() {
  return (
    <section style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "4rem 2rem",
      minHeight: "400px"
    }}>
      <div>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "2rem" }}>
          Cuida a tu mascota con <strong>PetCare</strong>
        </h1>
        <button style={{
          padding: "0.5rem 2rem",
          border: "1px solid #222",
          background: "#fff",
          cursor: "pointer"
        }}>Ahora</button>
      </div>
      <img src="https://abelardoyepes.com/wp-content/uploads/2019/11/b19.jpg"
        alt="Tech"
        style={{ width: "350px", height: "350px", objectFit: "cover", borderRadius: "4px" }}
      />
    </section>
  );
}