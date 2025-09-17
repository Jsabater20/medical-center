
import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const TurnDetail = () => {
  return (
    <>
      <Navbar />
      <div className="page turn-detail-page">
        <h2>Detalle del Turno</h2>
        <p>Información detallada del turno seleccionado.</p>
      </div>
      <Footer />
    </>
  );
};

export default TurnDetail;
