import React from "react";
import logo from "../assets/img/logo-centro-medico.png";

function Logo() {
  return (
    <div className="logo">
      <img src={logo} alt="Logo Centro Médico Brigadier López" />
      <div className="logo-text">
        <div style={{ fontWeight: 'bold', fontSize: 16 }}>CENTRO MÉDICO</div>
        <div style={{ fontWeight: 'bold', fontSize: 20, color: '#205080' }}>BRIGADIER LÓPEZ</div>
        <div style={{ fontSize: 12, color: '#888' }}>SALUD Y BIENESTAR</div>
      </div>
    </div>
  );
}

export default Logo;