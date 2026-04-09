
import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./home/Home";
import Login from "./landing/login/Login";
import Register from "./landing/register/Register";
import TurnsList from "./views/turnos/MisTurnos";
import TurnDetail from "./views/turnos/TurnDetail";
import ScheduleTurn from "./views/turnos/ScheduleTurn";
import Contacto from "./views/contacto/Contacto";
import Especialidades from "./views/especialidades/Especialidades";
import Navbar from "./components/Navbar";


function App() {
  
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
  const isLoggedIn = !!user;

  
  React.useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  return (
    <>
      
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
        <Route path="/especialidades" element={<Especialidades />} />
      </Routes>
    </>
  );
}

export default App;
