import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Pasteleria from "./pages/Pasteleria";
import Precios from "./pages/Precios";
import Contacto from "./pages/Contacto";

function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ padding: "40px", textAlign: "center", maxWidth: "1000px", margin: "0 auto" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pasteleria" element={<Pasteleria />} />
          <Route path="/precios" element={<Precios />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<Home />} /> {/* fallback */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
