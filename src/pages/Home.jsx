// src/pages/Home.jsx
import React from "react";

export default function Home() {
  return (
    <div>
      <h1>Bienvenido a Pastelería Artesanal</h1>
      <p>Tortas, tartas y dulces hechos con amor 💕</p>
      <a
        href="https://wa.me/5491112345678"
        target="_blank"
        rel="noopener noreferrer"
        className="btn"
      >
        Pedí por WhatsApp
      </a>
    </div>
  );
}
