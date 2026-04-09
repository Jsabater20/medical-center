

import React from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import DatePicker, { registerLocale } from "react-datepicker";
import es from "date-fns/locale/es";
import "react-datepicker/dist/react-datepicker.css";
registerLocale("es", es);

const especialidades = [
  "Cardiología",
  "Traumatología",
  "Neumonología",
  "Psicología",
  "Kinesiología",
  "Nutrición"
];
const horarios = [];
for (let h = 8; h <= 16; h++) {
  for (let m = 0; m < 60; m += 40) {
    const hora = `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
    horarios.push(hora);
  }
}

const ScheduleTurn = ({ isLoggedIn, setTurnos, user }) => {
  const [form, setForm] = React.useState({
    fecha: null,
    hora: "",
    especialidad: especialidades[0]
  });
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState("");
  const [horariosOcupados, setHorariosOcupados] = React.useState([]);

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (name === "especialidad" && form.fecha) {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/appointments?date=${form.fecha.toISOString().split('T')[0]}&especialidad=${name === "especialidad" ? value : form.especialidad}`);
        const ocupados = Array.isArray(res.data)
          ? res.data.filter(t => t.date === form.fecha.toISOString().split('T')[0] && t.especialidad === (name === "especialidad" ? value : form.especialidad) && t.status !== 'cancelled').map(t => t.time)
          : [];
        setHorariosOcupados(ocupados);
      } catch {
        setHorariosOcupados([]);
      }
    }
  };

  const handleDateChange = async (date) => {
    if (!date) {
      setForm({ fecha: null, hora: "", especialidad: especialidades[0] });
      setHorariosOcupados([]);
      return;
    }
    const dia = date.getDay();
    if (dia === 0 || dia === 6) {
      setError("No se pueden solicitar turnos los sábados ni domingos.");
      setForm({ fecha: null, hora: "", especialidad: especialidades[0] });
      setHorariosOcupados([]);
      return;
    } else {
      setError("");
      setForm({ fecha: date, hora: "", especialidad: especialidades[0] });
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/appointments?date=${date.toISOString().split('T')[0]}&especialidad=${form.especialidad}`);
        const ocupados = Array.isArray(res.data)
          ? res.data.filter(t => t.date === date.toISOString().split('T')[0] && t.especialidad === form.especialidad && t.status !== 'cancelled').map(t => t.time)
          : [];
        setHorariosOcupados(ocupados);
      } catch {
        setHorariosOcupados([]);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user || !user.id) {
      setError("Usuario no identificado");
      return;
    }
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/appointments/schedule`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: form.fecha,
          time: form.hora,
          userId: user.id,
          especialidad: form.especialidad
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Error creando turno");
        setLoading(false);
      } else {
        // Refrescar la lista de turnos, pero no mostrar error si falla
        try {
          const resAll = await axios.get(`${import.meta.env.VITE_API_URL}/api/appointments`);
          const adaptados = Array.isArray(resAll.data) ? resAll.data.map(ap => ({
            id: ap.id,
            fecha: ap.date,
            hora: ap.time,
            especialidad: ap.especialidad || "-",
            estado: ap.status || "-",
            paciente: ap.user?.name || "Paciente",
            profesional: ap.profesional || "-",
            profesionalEdad: ap.profesionalEdad || "",
            profesionalDescripcion: ap.profesionalDescripcion || ""
          })) : [];
          setTurnos(adaptados);
        } catch {
          // No mostrar mensaje si no se pudo refrescar la lista
        }
        if (data.status === "cancelled") {
          setSuccess("El turno solicitado para sábado fue cancelado automáticamente. Por favor, elige otro día hábil.");
        } else {
          setSuccess("Turno creado correctamente");
        }
        setForm({ fecha: "", hora: "", especialidad: "" });
        setLoading(false);
      }
    } catch {
      setError("No se pudo conectar con el servidor");
      setLoading(false);
    }
  };

  function esFinDeSemana(fechaStr) {
    if (!fechaStr) return false;
    const fecha = new Date(fechaStr);
    const dia = fecha.getDay();
    return dia === 0 || dia === 6;
  }


  return (
    <>
      <main style={{ background: '#fff', borderRadius: 18, boxShadow: '0 2px 16px rgba(32,80,128,0.07)', padding: '3.5rem 3vw 3rem 3vw', margin: '0 auto 2.5rem auto', maxWidth: 900, fontSize: '1.35rem', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ color: '#205080', marginBottom: '1.5rem' }}>Solicitar Turno</h2>
        {isLoggedIn ? (
          <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '2rem 2.5rem', borderRadius: '14px', boxShadow: '0 2px 16px rgba(32,80,128,0.07)', minWidth: 320, maxWidth: 420, width: '100%' }}>
            <div style={{ fontSize: '0.9em', marginBottom: 10, color: '#205080' }}>Paciente: {user?.name || '—'}</div>
            <div style={{ width: '100%', marginBottom: 8 }}>
              <DatePicker
                selected={form.fecha}
                onChange={handleDateChange}
                dateFormat="yyyy-MM-dd"
                minDate={new Date()}
                filterDate={date => date.getDay() !== 0 && date.getDay() !== 6}
                placeholderText="Selecciona un día hábil (lunes a viernes)"
                required
                locale="es"
                className="input-turno"
                popperPlacement="bottom"
                wrapperClassName="input-turno"
                style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 8 }}
              />
            </div>
            {form.fecha === "" && (
              <div style={{ color: 'red', marginBottom: 8, fontWeight: 500 }}>
                Selecciona un día hábil (lunes a viernes).
              </div>
            )}
            <select
              name="hora"
              value={form.hora}
              onChange={handleChange}
              required
              disabled={!form.fecha || esFinDeSemana(form.fecha)}
              className="input-turno"
              style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 8 }}
            >
              {(!form.fecha || esFinDeSemana(form.fecha))
                ? <option value="">Selecciona primero un día hábil</option>
                : <>
                    <option value="">Selecciona un horario</option>
                    {horarios.map(h => (
                      <option key={h} value={h} disabled={horariosOcupados.includes(h)}>
                        {h} {horariosOcupados.includes(h) ? "(Ocupado)" : ""}
                      </option>
                    ))}
                  </>
              }
            </select>
            <select
              name="especialidad"
              value={form.especialidad}
              onChange={handleChange}
              required
              disabled={!form.fecha || esFinDeSemana(form.fecha)}
              className="input-turno"
              style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 8 }}
            >
              {(!form.fecha || esFinDeSemana(form.fecha))
                ? <option value="">Selecciona primero un día hábil</option>
                : especialidades.map(e => (
                    <option key={e} value={e}>{e}</option>
                  ))
              }
            </select>
            {error && <div style={{ color: 'red', margin: '6px 0' }}>{error}</div>}
            {success && <div style={{ color: 'green', margin: '6px 0' }}>{success}</div>}
            
            <button
              disabled={loading || (form.fecha && esFinDeSemana(form.fecha))}
              type="submit"
              style={{
                width: '100%',
                marginTop: '0.5rem',
                background: loading || (form.fecha && esFinDeSemana(form.fecha)) ? '#6885a8' : '#205080',
                color: '#fff',
                fontWeight: 600,
                fontSize: '1.1em',
                padding: '0.7em',
                border: 'none',
                borderRadius: 6,
                cursor: loading || (form.fecha && esFinDeSemana(form.fecha)) ? 'not-allowed' : 'pointer',
                transition: 'background 0.2s'
              }}
            >
              {loading ? 'Enviando...' : 'Solicitar Turno'}
            </button>
          </form>
        ) : (
          <div style={{ background: '#fff', padding: '2rem 2.5rem', borderRadius: '14px', boxShadow: '0 2px 16px rgba(32,80,128,0.07)', minWidth: 320, maxWidth: 420, width: '100%', textAlign: 'center' }}>
            <p style={{ color: '#888', fontSize: '1.1em' }}>Debes estar logueado para solicitar un turno.</p>
            <a href="/login" style={{ color: '#0074d9', textDecoration: 'underline', fontWeight: 500 }}>Ir a Login</a>
          </div>
        )}
      </main>
      <Footer />

    </>
  );
}

export default ScheduleTurn;
