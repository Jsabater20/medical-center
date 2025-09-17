import React from "react";
import Logo from "./Logo";
import NavLinks from "./NavLinks";

function Navbar({ isLoggedIn, user, onLogout }) {
  return (
    <nav className="navbar">
      <Logo />
      <NavLinks isLoggedIn={isLoggedIn} onLogout={onLogout} />
      {isLoggedIn && user?.name && (
        <span style={{ marginLeft: '1.5rem', color: '#205080', fontWeight: 500 }}>
          Bienvenido, {user.name}
        </span>
      )}
    </nav>
  );
}

export default Navbar;
