import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/loginUser"; // 1. Importa la función

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    setError('');

    try {
      // 2. Llama a la función de la API
      const data = await loginUser(email, password);

      // Si el login es exitoso:
      localStorage.setItem('token', data.token); 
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
          <h1 style={{ fontSize: "2.5rem", marginBottom: "2rem" }}>Iniciar sesión</h1>
          {/* 3. Asegúrate de que el form llame a handleLogin */}
          <form onSubmit={handleLogin}>
            <label>Correo</label>
            <input 
              type="text" 
              placeholder="correo" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "0.5rem",
                marginBottom: "1rem",
                border: "1px solid #aaa",
                borderRadius: "4px"
              }} 
            />
            <label>Contraseña</label>
            <input 
              type="password" 
              placeholder="contraseña" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "0.5rem",
                marginBottom: "1rem",
                border: "1px solid #aaa",
                borderRadius: "4px"
              }} 
            />
            {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}
            <button type="submit" style={{
              width: "100%",
              padding: "0.75rem",
              border: "1px solid #222",
              background: "#fff",
              cursor: "pointer"
            }}>Iniciar sesión</button>
          </form>
        </div>
        <img src="https://tumatera.co/cdn/shop/files/5905197585925_03_700x700.webp?v=1757002455"
          alt="Login"
          style={{ width: "350px", height: "350px", objectFit: "cover", borderRadius: "4px", marginTop: "70px" }}
        />
      </div>
    </section>
  );
}