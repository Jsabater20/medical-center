import React, { useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Contacto = () => {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Enviar datos del formulario al backend usando axios
      await axios.post("http://localhost:3001/api/contacto", form);
      setEnviado(true);
      setForm({ nombre: "", email: "", mensaje: "" });
    } catch {
      // Manejar error si el envío falla
      alert("Hubo un error al enviar el mensaje. Intenta nuevamente.");
    }
  };

  return (
    <>
      <div className="page contacto-page" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ color: '#205080', marginBottom: '1.5rem' }}>Contacto</h2>
        <div style={{ background: '#f7faff', padding: '1rem 2rem', borderRadius: 10, marginBottom: '1.2rem', boxShadow: '0 1px 8px rgba(32,80,128,0.07)', textAlign: 'center', fontSize: '1.1em' }}>
          <div><strong>Teléfono:</strong> <span style={{ color: '#205080' }}>3424555444</span></div>
          <div><strong>Email:</strong> <span style={{ color: '#205080' }}>cmbrigadierlopez@gmail.com</span></div>
          <div><strong>Dirección:</strong> <span style={{ color: '#205080' }}>Urquiza 3064</span></div>
        </div>
        <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '2rem 2.5rem', borderRadius: '14px', boxShadow: '0 2px 16px rgba(32,80,128,0.07)', minWidth: 320, maxWidth: 420, width: '100%' }}>
          <div style={{ marginBottom: 12 }}>
            <label htmlFor="nombre" style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#205080' }}>Nombre</label>
            <input name="nombre" value={form.nombre} onChange={handleChange} required placeholder="Tu nombre" style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 8 }} />
            <label htmlFor="email" style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#205080' }}>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="tu@email.com" style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 8 }} />
            <label htmlFor="mensaje" style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#205080' }}>Mensaje</label>
            <textarea name="mensaje" value={form.mensaje} onChange={handleChange} required placeholder="Escribe tu mensaje..." style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', minHeight: 80 }} />
          </div>
          <button type="submit" style={{ width: '100%', background: '#205080', color: '#fff', fontWeight: 600, fontSize: '1.1em', padding: '0.7em', border: 'none', borderRadius: 6, cursor: 'pointer', transition: 'background 0.2s' }}>
            Enviar
          </button>
        </form>
        {enviado && (
          <div style={{ marginTop: '1.2rem', color: '#0074d9', fontWeight: 500 }}>
            ¡Mensaje enviado! Nos contactaremos a la brevedad.
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Contacto;
