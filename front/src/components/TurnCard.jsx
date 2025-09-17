import React from "react";

function TurnCard({ paciente, fecha, hora, especialidad, profesional, estado }) {
  return (
    <div className="turn-card" style={{
      background: '#f6fbff',
      borderRadius: 10,
      boxShadow: '0 1px 6px rgba(32,80,128,0.04)',
      padding: '1.2rem 1.5rem',
      marginBottom: 16,
      textAlign: 'left',
      maxWidth: 600,
      margin: '0 auto'
    }}>
      <div style={{ fontWeight: 'bold', fontSize: '1.1em', color: '#205080' }}>{paciente}</div>
      <div style={{ margin: '0.3em 0' }}>
        <span style={{ color: '#205080', fontWeight: 500 }}>{especialidad}</span> con <span>{profesional}</span>
      </div>
      <div style={{ color: '#205080', fontSize: '1em' }}>{fecha} {hora}</div>
      <div style={{ color: '#888', fontSize: '0.95em', marginTop: 4 }}>Estado: <span style={{ fontWeight: 500 }}>{estado}</span></div>
    </div>
  );
}

export default TurnCard;
