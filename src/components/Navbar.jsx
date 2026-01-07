// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const linkStyle = { margin: "0 15px", textDecoration: "none", color: "#ff6b81", fontWeight: "bold" };

  return (
    <nav style={{ padding: "20px", textAlign: "center", backgroundColor: "#ffe6e1" }}>
      <Link to="/" style={linkStyle}>Home</Link>
      <Link to="/pasteleria" style={linkStyle}>Pastelería</Link>
      <Link to="/precios" style={linkStyle}>Precios</Link>
      <Link to="/contacto" style={linkStyle}>Contacto</Link>
    </nav>
  );
}
