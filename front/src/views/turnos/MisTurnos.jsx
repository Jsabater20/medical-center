
import React from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import TurnCard from "../../components/TurnCard";
import Footer from "../../components/Footer";

const TurnsList = ({ isLoggedIn, user }) => {
  const [turnos, setTurnos] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (!isLoggedIn || !user?.id) return;
    const fetchTurnos = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await axios.get(`http://localhost:3001/api/appointments?userId=${user.id}`);
        let adaptados = Array.isArray(data) ? data.map(ap => ({
          id: ap.id,
          fecha: ap.date,
          hora: ap.time,
          especialidad: ap.especialidad || "-",
          estado: ap.status || "-",
          paciente: ap.user?.name || "Paciente"
        })) : [];
        setTurnos(adaptados);
      } catch {
        setError("No se pudieron cargar los turnos");
      } finally {
        setLoading(false);
      }
    };
    fetchTurnos();
  }, [isLoggedIn, user]);

  const handleCancel = async (id) => {
    try {
      await axios.put('http://localhost:3001/api/appointments/cancel', { id });
      setTurnos(prev => prev.map(x => x.id === id ? { ...x, estado: 'cancelled' } : x));
    } catch {
      alert('No se pudo cancelar');
    }
  };

  return (
    <>
  {/* Navbar eliminada, ya se muestra desde App.jsx */}
      <main style={{ background: '#fff', borderRadius: 18, boxShadow: '0 2px 16px rgba(32,80,128,0.07)', padding: '3.5rem 3vw 3rem 3vw', margin: '0 auto 2.5rem auto', maxWidth: 900, fontSize: '1.35rem', minHeight: '60vh' }}>
        <h2 style={{ color: '#205080', marginBottom: '2rem', textAlign: 'center' }}>Mis Turnos</h2>
        <div style={{ background: '#f7faff', color: '#205080', borderRadius: 10, boxShadow: '0 1px 8px rgba(32,80,128,0.07)', padding: '0.8rem 1.2rem', margin: '0 auto 1.2rem auto', maxWidth: 480, textAlign: 'center', fontSize: '1.05em', fontWeight: 500 }}>
          Recordá que podés cancelar tu turno hasta 4 horas antes del horario asignado.
        </div>
        {!isLoggedIn || !user?.id ? (
          <div style={{ background: '#fff', padding: '2rem', borderRadius: 12, boxShadow: '0 2px 16px rgba(32,80,128,0.07)', margin: '2rem auto', maxWidth: 420, textAlign: 'center' }}>
            <p style={{ color: '#888', fontSize: '1.1em' }}>Debes estar logueado para ver tus turnos.</p>
            <a href="/login" style={{ color: '#0074d9', textDecoration: 'underline', fontWeight: 500 }}>Ir a Login</a>
          </div>
        ) : (
          <div style={{ marginTop: '2.5rem' }}>
            {loading ? <p style={{ color: '#205080' }}>Cargando turnos...</p> : error ? <p style={{ color: 'red' }}>{error}</p> : (
              turnos.length === 0 ? <p style={{ color: '#888' }}>No hay turnos cargados.</p> : (
                <div style={{ maxWidth: 600, margin: '0 auto' }}>
                  {turnos.map((t) => (
                    <div key={t.id} style={{ position: 'relative' }}>
                      <TurnCard
                        paciente={t.paciente}
                        fecha={t.fecha}
                        hora={t.hora}
                        especialidad={t.especialidad}
                        estado={t.estado}
                      />
                      {t.estado !== 'cancelled' && (
                        <button
                          onClick={() => handleCancel(t.id)}
                          style={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                            background: '#c62828',
                            color: '#fff',
                            border: 'none',
                            padding: '4px 10px',
                            borderRadius: 6,
                            cursor: 'pointer',
                            fontSize: '0.8em'
                          }}
                        >Cancelar</button>
                      )}
                    </div>
                  ))}
                </div>
              )
            )}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default TurnsList;
