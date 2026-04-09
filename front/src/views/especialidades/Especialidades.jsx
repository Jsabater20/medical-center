import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";

const PROFESIONALES = {
  "Cardiología": [
    { titulo: "Dr/a.", nombre: "Carlos Fernández", descripcion: "Especialista en Hipertensión Arterial." },
    { titulo: "Dr/a.", nombre: "Mariana Duarte", descripcion: "Posgrado en Cardiología Intervencionista." },
    { titulo: "Dr/a.", nombre: "Fernando Cabrera", descripcion: "Fellow en Electrofisiología Cardíaca." }
  ],
  "Traumatología": [
    { titulo: "Dr/a.", nombre: "Ricardo Gómez", descripcion: "Posgrado en Cirugía Artroscópica." },
    { titulo: "Dr/a.", nombre: "Pablo Méndez", descripcion: "Especialización en Traumatología Deportiva." },
    { titulo: "Dr/a.", nombre: "Lorena Sosa", descripcion: "Posgrado en Ortopedia Infantil." }
  ],
  "Psicología": [
    { titulo: "Lic.", nombre: "Valeria Torres Herz", descripcion: "Máster en Psicología Clínica." },
    { titulo: "Lic.", nombre: "Natalia Prieto", descripcion: "Especialista en Terapia Cognitivo-Conductual." },
    { titulo: "Lic.", nombre: "Ignacio Delgado", descripcion: "Posgrado en Psicología Laboral y Organizacional." }
  ],
  "Neumonología": [
    { titulo: "Dr/a.", nombre: "Andrés Ruiz", descripcion: "Posgrado en Neumonología Pediátrica." },
    { titulo: "Dr/a.", nombre: "Sergio Valdez", descripcion: "Especialista en Enfermedades Respiratorias Crónicas." },
    { titulo: "Dr/a.", nombre: "Romina Herrera", descripcion: "Máster en Medicina del Sueño." }
  ],
  "Kinesiología": [
    { titulo: "Lic.", nombre: "Diego Simón", descripcion: "Especialización en Rehabilitación Deportiva." },
    { titulo: "Lic.", nombre: "Gabriela Muñoz", descripcion: "Posgrado en Neurokinesiología." },
    { titulo: "Lic.", nombre: "Hernán López", descripcion: "Máster en Rehabilitación Cardiorrespiratoria." }
  ],
  "Nutrición": [
    { titulo: "Lic.", nombre: "Javier Molina Lucero", descripcion: "Posgrado en Nutrición Clínica." },
    { titulo: "Lic.", nombre: "Florencia Álvarez", descripcion: "Especialización en Nutrición Deportiva." },
    { titulo: "Lic.", nombre: "Matías Pereyra", descripcion: "Máster en Obesidad y Trastornos Alimentarios." }
  ]
};

const ESPECIALIDAD_INFO = {
  "Cardiología": {
    emoji: "❤️",
    color: "#e74c3c",
    colorLight: "#fff5f5",
    descripcion: "Diagnóstico y tratamiento de enfermedades del corazón y sistema cardiovascular. Atendemos hipertensión, arritmias, insuficiencia cardíaca y más.",
  },
  "Traumatología": {
    emoji: "🦴",
    color: "#8e44ad",
    colorLight: "#f9f5ff",
    descripcion: "Atención de lesiones del aparato locomotor: fracturas, esguinces, cirugía artroscópica y ortopedia. También traumatología deportiva e infantil.",
  },
  "Neumonología": {
    emoji: "🫁",
    color: "#2980b9",
    colorLight: "#f0f7ff",
    descripcion: "Especialidad dedicada al diagnóstico y tratamiento de enfermedades del aparato respiratorio: asma, EPOC, enfermedades crónicas y medicina del sueño.",
  },
  "Psicología": {
    emoji: "🧠",
    color: "#16a085",
    colorLight: "#f0faf8",
    descripcion: "Atención de la salud mental mediante terapia individual, cognitivo-conductual y psicología clínica y laboral. Un espacio de escucha y acompañamiento.",
  },
  "Kinesiología": {
    emoji: "🏃",
    color: "#e67e22",
    colorLight: "#fff8f0",
    descripcion: "Rehabilitación y recuperación funcional del movimiento mediante terapia física, neurokinesiología y rehabilitación cardiorrespiratoria y deportiva.",
  },
  "Nutrición": {
    emoji: "🥗",
    color: "#27ae60",
    colorLight: "#f0faf3",
    descripcion: "Orientación y tratamiento personalizado de la alimentación. Nutrición clínica, deportiva y abordaje de obesidad y trastornos alimentarios.",
  },
};

const Especialidades = () => {
  const [abierta, setAbierta] = React.useState(null);
  const navigate = useNavigate();

  const toggleEspecialidad = (nombre) => {
    setAbierta(abierta === nombre ? null : nombre);
  };

  return (
    <>
      <main style={{ maxWidth: 1000, margin: "0 auto", padding: "2.5rem 1.5rem", minHeight: "70vh" }}>
        <h2 style={{ color: "#205080", textAlign: "center", marginBottom: "0.5rem", fontWeight: 700, fontSize: "2rem" }}>
          Nuestras Especialidades
        </h2>
        <p style={{ textAlign: "center", color: "#4a7aaa", marginBottom: "2.5rem", fontSize: "1.1rem" }}>
          Conocé nuestros servicios y el equipo de profesionales de cada área.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {Object.entries(ESPECIALIDAD_INFO).map(([nombre, info]) => {
            const isOpen = abierta === nombre;
            const profesionales = PROFESIONALES[nombre] || [];

            return (
              <div
                key={nombre}
                style={{
                  background: "#fff",
                  borderRadius: 16,
                  boxShadow: isOpen
                    ? `0 6px 28px rgba(32,80,128,0.15)`
                    : "0 2px 12px rgba(32,80,128,0.08)",
                  overflow: "hidden",
                  transition: "box-shadow 0.2s, transform 0.2s",
                  transform: isOpen ? "translateY(-2px)" : "none",
                  border: "1px solid #e8f0fa",
                }}
              >
                {/* Barra de color superior */}
                <div style={{ height: 5, background: info.color, borderRadius: "0" }} />

                {/* Header clickeable */}
                <button
                  onClick={() => toggleEspecialidad(nombre)}
                  style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "1.2rem 1.4rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    textAlign: "left",
                  }}
                >
                  {/* Icono con fondo de color suave */}
                  <div style={{
                    background: info.colorLight,
                    borderRadius: 12,
                    width: 52,
                    height: 52,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.8rem",
                    flexShrink: 0,
                  }}>
                    {info.emoji}
                  </div>

                  {/* Nombre y descripción */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, color: info.color, fontSize: "1.05rem", marginBottom: "0.25rem" }}>
                      {nombre}
                    </div>
                    <div style={{ color: "#6b8aaa", fontSize: "0.88rem", lineHeight: 1.5 }}>
                      {info.descripcion}
                    </div>
                  </div>

                  {/* Flecha */}
                  <span style={{
                    color: info.color,
                    fontSize: "1rem",
                    flexShrink: 0,
                    transition: "transform 0.2s",
                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    display: "inline-block",
                  }}>
                    ▼
                  </span>
                </button>

                {/* Panel de profesionales expandible */}
                {isOpen && (
                  <div style={{ borderTop: `2px solid ${info.colorLight}`, padding: "1rem 1.4rem 1.4rem" }}>
                    <p style={{ color: "#205080", fontWeight: 600, marginBottom: "0.9rem", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      Equipo profesional
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                      {profesionales.map((p, i) => (
                        <div
                          key={i}
                          style={{
                            background: info.colorLight,
                            borderRadius: 10,
                            padding: "0.75rem 1rem",
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.75rem",
                          }}
                        >
                          {/* Avatar con inicial */}
                          <div style={{
                            background: info.color,
                            color: "#fff",
                            borderRadius: "50%",
                            width: 36,
                            height: 36,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 700,
                            fontSize: "1rem",
                            flexShrink: 0,
                          }}>
                            {p.nombre.charAt(0)}
                          </div>
                          <div>
                            <div style={{ fontWeight: 600, color: "#205080", fontSize: "0.95rem" }}>
                              {p.titulo} {p.nombre}
                            </div>
                            <div style={{ color: "#6b8aaa", fontSize: "0.83rem", marginTop: "0.1rem" }}>
                              {p.descripcion}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => navigate("/schedule")}
                      style={{
                        marginTop: "1.1rem",
                        width: "100%",
                        background: info.color,
                        color: "#fff",
                        border: "none",
                        borderRadius: 10,
                        padding: "0.7em 0",
                        fontWeight: 600,
                        fontSize: "0.95rem",
                        cursor: "pointer",
                        letterSpacing: "0.02em",
                      }}
                    >
                      Agendar turno en {nombre}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Especialidades;

