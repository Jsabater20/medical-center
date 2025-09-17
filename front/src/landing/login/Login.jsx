
import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Login = ({ setUser }) => {
  const [form, setForm] = React.useState({ username: "", password: "" });
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3001/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: form.username, password: form.password })
      });
      const data = await res.json();
      if (!res.ok || !data.login) {
        setError(data.error || "Credenciales incorrectas");
      } else {
        setUser && setUser(data.user);
        window.location.href = "/";
      }
    } catch {
      setError("Error de conexión");
    }
    setLoading(false);
  };

  return (
    <>
      <div className="page login-page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '60vh', justifyContent: 'center' }}>
        <h2 style={{ marginBottom: '1.5rem', color: '#205080' }}>Iniciar Sesión</h2>
        <form className="login-form" onSubmit={handleSubmit} style={{ background: '#fff', padding: '2rem 2.5rem', borderRadius: '14px', boxShadow: '0 2px 16px rgba(32,80,128,0.07)', minWidth: 320, maxWidth: 380, width: '100%' }}>
          <div style={{ marginBottom: '1.2rem', textAlign: 'left' }}>
            <label htmlFor="username" style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#205080' }}>Usuario</label>
            <input type="text" id="username" name="username" required placeholder="Tu usuario" value={form.username} onChange={handleChange} style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em' }} />
          </div>
          <div style={{ marginBottom: '0.5rem', textAlign: 'left' }}>
            <label htmlFor="password" style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#205080' }}>Contraseña</label>
            <input type="password" id="password" name="password" required placeholder="••••••••" value={form.password} onChange={handleChange} style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em' }} />
          </div>
          {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
          <div style={{ marginBottom: '1.2rem', textAlign: 'right' }}>
            <a href="#" style={{ color: '#0074d9', fontSize: '0.98em', textDecoration: 'underline', cursor: 'pointer' }}>
              ¿Olvidaste tu contraseña?
            </a>
          </div>
          <button type="submit" disabled={loading} style={{ width: '100%', marginTop: '0.5rem', background: '#205080', color: '#fff', fontWeight: 600, fontSize: '1.1em', padding: '0.7em', border: 'none', borderRadius: 6, cursor: 'pointer', transition: 'background 0.2s' }}>
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
        <div style={{ marginTop: '1.2rem', textAlign: 'center' }}>
          <span style={{ color: '#205080', fontSize: '1em' }}>
            ¿No tenés cuenta?{' '}
            <a href="/register" style={{ color: '#0074d9', textDecoration: 'underline', fontWeight: 500 }}>
              Registrate
            </a>
          </span>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
