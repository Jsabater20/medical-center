import React from "react";
import { Link } from "react-router-dom";

function NavLinks({ isLoggedIn, onLogout }) {
  return (
    <ul className="nav-links" style={{ alignItems: 'center', justifyContent: 'center', width: '100%' }}>
      <li><Link to="/">Inicio</Link></li>
      <li><Link to="/especialidades">Especialidades</Link></li>
      {isLoggedIn && (
        <li className="dropdown" style={{ position: 'relative' }}>
          <span style={{ cursor: 'pointer', padding: '0.5em 1em', display: 'inline-block' }}>Turnos ▾</span>
          <ul className="dropdown-menu">
            <li><Link to="/turns" style={{ display: 'block', padding: '0.7em 1.2em' }}>Mis Turnos</Link></li>
            <li><Link to="/schedule" style={{ display: 'block', padding: '0.7em 1.2em' }}>Solicitar Nuevo Turno</Link></li>
          </ul>
        </li>
      )}
      {!isLoggedIn && <li><Link to="/login">Login</Link></li>}
      <li><Link to="/contacto">Contacto</Link></li>
      {isLoggedIn && (
        <li style={{ marginLeft: 'auto' }}>
          <button onClick={onLogout} style={{ background: 'none', border: 'none', color: '#205080', fontWeight: 500, fontSize: '1.1rem', cursor: 'pointer', padding: '0.7em 1.2em' }}>Cerrar sesión</button>
        </li>
      )}
    </ul>
  );
}

export default NavLinks;
