
import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const NAV_CARDS = [
  {
    emoji: "🏠",
    titulo: "Inicio",
    descripcion: "Volvé al inicio y conocé el centro médico.",
    ruta: "/",
    color: "#205080",
  },
  {
    emoji: "🩺",
    titulo: "Especialidades",
    descripcion: "Conocé nuestras especialidades y profesionales disponibles.",
    ruta: "/especialidades",
    color: "#0074d9",
  },
  {
    emoji: "🔐",
    titulo: "Login",
    descripcion: "Iniciá sesión para gestionar y agendar tus turnos.",
    ruta: "/login",
    color: "#28a745",
  },
  {
    emoji: "📬",
    titulo: "Contacto",
    descripcion: "Comunicate con nosotros. Estamos para ayudarte.",
    ruta: "/contacto",
    color: "#e67e22",
  },
];

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <main style={{ padding: "2.5rem 1.5rem", maxWidth: 1000, margin: "0 auto", minHeight: "70vh" }}>

        {/* Hero: texto izquierda + imagen derecha */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "2.5rem",
          background: "linear-gradient(120deg, #205080 0%, #1a6aad 100%)",
          borderRadius: 24,
          padding: "3rem 3.5rem",
          marginBottom: "2.5rem",
          flexWrap: "wrap",
        }}>
          {/* Texto */}
          <div style={{ flex: "1 1 260px", textAlign: "left" }}>
            <div style={{ color: "#a8d4f5", fontWeight: 500, fontSize: "0.95rem", marginBottom: "0.6rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Salud y Bienestar
            </div>
            <h1 style={{ color: "#fff", fontWeight: 800, fontSize: "1.9rem", lineHeight: 1.25, margin: "0 0 1rem 0" }}>
              Centro Médico<br />Brigadier Estanislao López
            </h1>
            <p style={{ color: "#cce6f9", fontSize: "1.05rem", lineHeight: 1.6, margin: "0 0 1.8rem 0" }}>
              Brindamos atención médica de calidad en múltiples especialidades. Agendá tu turno online de forma rápida y segura.
            </p>
            <button
              onClick={() => navigate("/especialidades")}
              style={{
                background: "#fff",
                color: "#205080",
                border: "none",
                borderRadius: 10,
                padding: "0.75em 1.8em",
                fontWeight: 700,
                fontSize: "1rem",
                cursor: "pointer",
                boxShadow: "0 2px 12px rgba(0,0,0,0.12)",
              }}
            >
              Ver especialidades →
            </button>
          </div>

          {/* Imagen */}
          <div style={{ flex: "0 0 auto", display: "flex", justifyContent: "center" }}>
            <img
              src="/home.png"
              alt="Centro Médico Brigadier López"
              style={{
                width: 240,
                maxWidth: "100%",
                borderRadius: 18,
                background: "rgba(255,255,255,0.12)",
                padding: "1rem",
                display: "block",
              }}
            />
          </div>
        </div>

        {/* Cards de navegación */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1.2rem",
            marginBottom: "2rem",
          }}
        >
          {NAV_CARDS.map((card) => (
            <button
              key={card.titulo}
              onClick={() => navigate(card.ruta)}
              style={{
                background: "#fff",
                border: `2px solid ${card.color}`,
                borderRadius: 16,
                padding: "2rem 1.2rem",
                cursor: "pointer",
                boxShadow: "0 2px 12px rgba(32,80,128,0.09)",
                transition: "transform 0.15s, box-shadow 0.15s",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.7rem",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(32,80,128,0.18)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 2px 12px rgba(32,80,128,0.09)";
              }}
            >
              <span style={{ fontSize: "2.5rem" }}>{card.emoji}</span>
              <span style={{ fontWeight: 700, color: card.color, fontSize: "1.15rem" }}>{card.titulo}</span>
              <span style={{ color: "#5a7ea8", fontSize: "0.9rem", lineHeight: 1.5 }}>{card.descripcion}</span>
            </button>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Home;
