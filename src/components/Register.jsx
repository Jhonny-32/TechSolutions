import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/registerUser";

export default function Register() {
  const [name, setName] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [dni, setDni] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (event) => {
    event.preventDefault();
    setError('');

    try {
      await registerUser({ name, lastname, email, dni, password });
      navigate('/login');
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
          <h1 style={{ fontSize: "2.5rem", marginBottom: "2rem" }}>Registro</h1>
          <form onSubmit={handleRegister}>
            <label>Nombre</label>
            <input type="text" placeholder="nombre" value={name} onChange={e => setName(e.target.value)} style={{
              width: "100%",
              padding: "0.5rem",
              marginBottom: "1rem",
              border: "1px solid #aaa",
              borderRadius: "4px"
            }} />
            <label>Apellido</label>
            <input type="text" placeholder="apellido" value={lastname} onChange={e => setLastname(e.target.value)} style={{
              width: "100%",
              padding: "0.5rem",
              marginBottom: "1rem",
              border: "1px solid #aaa",
              borderRadius: "4px"
            }} />
            <label>Correo</label>
            <input type="email" placeholder="correo" value={email} onChange={e => setEmail(e.target.value)} style={{
              width: "100%",
              padding: "0.5rem",
              marginBottom: "1rem",
              border: "1px solid #aaa",
              borderRadius: "4px"
            }} />
            <label>Dni</label>
            <input type="text" placeholder="dni" value={dni} onChange={e => setDni(e.target.value)} style={{
              width: "100%",
              padding: "0.5rem",
              marginBottom: "1rem",
              border: "1px solid #aaa",
              borderRadius: "4px"
            }} />
            <label>Contraseña</label>
            <input type="password" placeholder="contraseña" value={password} onChange={e => setPassword(e.target.value)} style={{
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
            }}>Registrar</button>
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