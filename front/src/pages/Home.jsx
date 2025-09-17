
import React from "react";
import especialidadesHome from '../assets/especialidades-home.png';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <main style={{ padding: '2rem', textAlign: 'center', minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ color: '#205080', marginBottom: '1.5rem', fontWeight: 700 }}>Bienvenido al Centro Médico Brigadier Estanislao López</h2>
        <p style={{ fontSize: '1.25rem', color: '#205080', marginBottom: '2rem' }}>Salud y bienestar para vos y tu familia.</p>
        <img
          src={especialidadesHome}
          alt="Especialidades y logo Centro Médico Brigadier López"
          style={{
            maxWidth: '100%',
            width: 480,
            borderRadius: 18,
            boxShadow: '0 2px 16px rgba(32,80,128,0.12)',
            margin: '0 auto 2rem auto',
            background: '#fff',
            display: 'block'
          }}
        />
      </main>
      <Footer />
    </>
  );
}

export default Home;
