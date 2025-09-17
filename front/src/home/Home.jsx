
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <main style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Bienvenido al Centro Médico Brigadier Estanislao López</h2>
        <p>Salud y bienestar para vos y tu familia.</p>
      </main>
      <Footer />
    </>
  );
}

export default Home;
