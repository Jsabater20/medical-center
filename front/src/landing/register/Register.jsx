
import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Register = () => {
  const [form, setForm] = React.useState({
    nombre: "",
    fechaNacimiento: "",
    dni: "",
    email: "",
    celular: "",
    emergencia: "",
    obraSocial: "",
    username: "",
    password: "",
    repeatPassword: ""
  });
  const [error, setError] = React.useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const [success, setSuccess] = React.useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validaciones de contraseña
    if (form.password.length < 7) {
      setError("La contraseña debe tener al menos 7 caracteres.");
      return;
    }
    if (!/[A-Z]/.test(form.password)) {
      setError("La contraseña debe tener al menos una letra mayúscula.");
      return;
    }
    if (form.password !== form.repeatPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setError("");

    // Enviar datos al backend para crear el usuario
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.nombre,
          birthdate: form.fechaNacimiento,
          nDni: form.dni,
          email: form.email,
          telefono: form.celular,
          emergencia: form.emergencia,
          obraSocial: form.obraSocial,
          username: form.username,
          password: form.password
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Error en el registro");
      } else {
        setSuccess(`¡Registro exitoso! Tu userId es: ${data.id}`);
        setForm({ nombre: "", fechaNacimiento: "", dni: "", email: "", celular: "", emergencia: "", obraSocial: "", username: "", password: "", repeatPassword: "" });
      }
    } catch {
      setError("No se pudo conectar con el servidor");
    }
  };

  return (
    <>
      <div className="page register-page" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ color: '#205080', marginBottom: '1.5rem' }}>Registro</h2>
        <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '2rem 2.5rem', borderRadius: '14px', boxShadow: '0 2px 16px rgba(32,80,128,0.07)', minWidth: 320, maxWidth: 420, width: '100%' }}>
          <input name="nombre" value={form.nombre} onChange={handleChange} required placeholder="Nombre y Apellido" style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 10 }} />
          <input name="fechaNacimiento" type="date" value={form.fechaNacimiento} onChange={handleChange} required placeholder="Fecha de Nacimiento" style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 10 }} />
          <input name="dni" value={form.dni} onChange={handleChange} required placeholder="DNI" style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 10 }} />
          <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="Correo Electrónico" style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 10 }} />
          <input name="celular" value={form.celular} onChange={handleChange} required placeholder="Número de Celular" style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 10 }} />
          <input name="emergencia" value={form.emergencia} onChange={handleChange} required placeholder="Teléfono de Emergencia" style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 10 }} />
          <input name="username" value={form.username} onChange={handleChange} required placeholder="Nombre de Usuario" style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 4 }} />
          <div style={{ fontSize: '0.9em', color: '#205080', marginBottom: 10 }}>
            Ejemplo: <span style={{ fontWeight: 500 }}>nombre.apellido</span> &nbsp;|&nbsp; <span style={{ fontWeight: 500 }}>lionel.messi</span>
          </div>
          <input name="obraSocial" value={form.obraSocial} onChange={handleChange} placeholder="Obra Social (opcional)" style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 10 }} />
          <input name="password" type="password" value={form.password} onChange={handleChange} required placeholder="Crear Contraseña" style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 10 }} />
          <input name="repeatPassword" type="password" value={form.repeatPassword} onChange={handleChange} required placeholder="Repetir Contraseña" style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 10 }} />
          {error && <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>}
          {success && <div style={{ color: 'green', marginBottom: 10 }}>{success}</div>}
          <button type="submit" style={{ width: '100%', marginTop: '0.5rem', background: '#205080', color: '#fff', fontWeight: 600, fontSize: '1.1em', padding: '0.7em', border: 'none', borderRadius: 6, cursor: 'pointer', transition: 'background 0.2s' }}>
            Registrarse
          </button>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default Register;
