import React from "react";
import appointments from "../../helper/myAppointments";
import TurnCard from "../../components/TurnCard";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Appointments = () => {
  return (
    <>
      <Navbar />
      <div className="page appointments-page" style={{ minHeight: '60vh' }}>
        <h2 style={{ color: '#205080', marginBottom: '2rem' }}>Todos los Turnos</h2>
        {appointments.length === 0 ? (
          <p style={{ color: '#888' }}>No hay turnos disponibles.</p>
        ) : (
          <div style={{ maxWidth: 600, margin: '0 auto' }}>
            {appointments.map((t) => (
              <TurnCard
                key={t.id}
                paciente={t.paciente}
                fecha={t.fecha}
                hora={t.hora}
                especialidad={t.especialidad}
                profesional={t.profesional}
                estado={t.estado}
              />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Appointments;
