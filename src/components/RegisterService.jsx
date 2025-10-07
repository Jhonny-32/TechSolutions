import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerService } from "../api/registerService";

export default function RegisterService() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await registerService({ name, description, price, quantity, image });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "4rem 2rem",
      background: "#f5f5f5",
      minHeight: "500px"
    }}>
      <div style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        gap: "3rem",
        width: "100%",
        maxWidth: "900px"
      }}>
        <div style={{ maxWidth: "400px", width: "100%" }}>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "2rem" }}>Registro de Servicio</h1>
          <form onSubmit={handleRegister}>
            <label>Name</label>
            <input type="text" placeholder="name" value={name} onChange={e => setName(e.target.value)} style={{
              width: "100%",
              padding: "0.5rem",
              marginBottom: "1rem",
              border: "1px solid #aaa",
              borderRadius: "4px"
            }} />
            <label>Description</label>
            <input type="text" placeholder="description" value={description} onChange={e => setDescription(e.target.value)} style={{
              width: "100%",
              padding: "0.5rem",
              marginBottom: "1rem",
              border: "1px solid #aaa",
              borderRadius: "4px"
            }} />
            <label>Price</label>
            <input type="number" placeholder="price" value={price} onChange={e => setPrice(e.target.value)} style={{
              width: "100%",
              padding: "0.5rem",
              marginBottom: "1rem",
              border: "1px solid #aaa",
              borderRadius: "4px"
            }} />
            <label>Quantity</label>
            <input type="number" placeholder="quantity" value={quantity} onChange={e => setQuantity(e.target.value)} style={{
              width: "100%",
              padding: "0.5rem",
              marginBottom: "1rem",
              border: "1px solid #aaa",
              borderRadius: "4px"
            }} />
            <label>Image</label>
            <input type="text" placeholder="image url" value={image} onChange={e => setImage(e.target.value)} style={{
              width: "100%",
              padding: "0.5rem",
              marginBottom: "1rem",
              border: "1px solid #aaa",
              borderRadius: "4px"
            }} />
            {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}
            <button type="submit" style={{
              width: "100%",
              padding: "0.75rem",
              border: "1px solid #222",
              background: "#fff",
              cursor: "pointer"
            }}>Register</button>
          </form>
        </div>
        <img src="https://tumatera.co/cdn/shop/files/5905197585925_03_700x700.webp?v=1757002455"
          alt="Register"
          style={{ width: "350px", height: "350px", objectFit: "cover", borderRadius: "4px", marginTop: "120px" }}
        />
      </div>
    </section>
  );
}