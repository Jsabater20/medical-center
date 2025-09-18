import React, { useState } from "react";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Obtener el token de la URL
  const params = new URLSearchParams(window.location.search);
  const token = params.get("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    if (!password || password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    if (password !== confirm) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3001/api/forgot-password/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Error al restablecer la contraseña");
      } else {
        setMessage("Contraseña actualizada correctamente. Ya puedes iniciar sesión.");
      }
    } catch {
      setError("No se pudo conectar con el servidor");
    }
    setLoading(false);
  };

  if (!token) {
    return <main style={{ background: '#fff', borderRadius: 18, boxShadow: '0 2px 16px rgba(32,80,128,0.07)', padding: '3.5rem 3vw 3rem 3vw', margin: '0 auto 2.5rem auto', maxWidth: 420, fontSize: '1.15rem', minHeight: '40vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <h2 style={{ color: '#205080', marginBottom: '1.5rem' }}>Restablecer Contraseña</h2>
      <div style={{ color: 'red', marginTop: 12 }}>Token inválido o faltante.</div>
    </main>;
  }

  return (
    <main style={{ background: '#fff', borderRadius: 18, boxShadow: '0 2px 16px rgba(32,80,128,0.07)', padding: '3.5rem 3vw 3rem 3vw', margin: '0 auto 2.5rem auto', maxWidth: 420, fontSize: '1.15rem', minHeight: '40vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <h2 style={{ color: '#205080', marginBottom: '1.5rem' }}>Restablecer Contraseña</h2>
      <form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <label htmlFor="password" style={{ display: 'block', marginBottom: 8 }}>Nueva contraseña:</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          minLength={6}
          style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 12 }}
        />
        <label htmlFor="confirm" style={{ display: 'block', marginBottom: 8 }}>Confirmar contraseña:</label>
        <input
          type="password"
          id="confirm"
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          required
          minLength={6}
          style={{ width: '100%', padding: '0.7em', borderRadius: 6, border: '1px solid #b3d1f7', fontSize: '1em', marginBottom: 12 }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ width: '100%', background: loading ? '#6885a8' : '#205080', color: '#fff', fontWeight: 600, fontSize: '1.1em', padding: '0.7em', border: 'none', borderRadius: 6, cursor: loading ? 'not-allowed' : 'pointer', transition: 'background 0.2s' }}
        >
          {loading ? 'Enviando...' : 'Restablecer contraseña'}
        </button>
      </form>
      {error && <div style={{ color: 'red', marginTop: 12 }}>{error}</div>}
      {message && <div style={{ color: 'green', marginTop: 12 }}>{message}</div>}
    </main>
  );
};

export default ResetPassword;
