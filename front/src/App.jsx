
import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./home/Home";
import Login from "./landing/login/Login";
import Register from "./landing/register/Register";
import TurnsList from "./views/turnos/MisTurnos";
import TurnDetail from "./views/turnos/TurnDetail";
import ScheduleTurn from "./views/turnos/ScheduleTurn";
import Contacto from "./views/contacto/Contacto";
import Navbar from "./components/Navbar";


function App() {
  // Estado de usuario logueado persistente
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
  const isLoggedIn = !!user;

  // Actualiza localStorage cuando cambia el usuario
  React.useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  return (
    <>
      {/* Solo mostrar Navbar si no está en /login */}
      {window.location.pathname !== "/login" && <Navbar isLoggedIn={isLoggedIn} user={user} onLogout={() => {
        setUser(null);
        window.location.href = "/";
      }} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/turns" element={<TurnsList user={user} isLoggedIn={isLoggedIn} />} />
        <Route path="/turns/:id" element={<TurnDetail />} />
        <Route path="/schedule" element={<ScheduleTurn isLoggedIn={isLoggedIn} user={user} />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </>
  );
}

export default App;
