import { useEffect, useState } from 'react';
import { api, getClienteId } from '../services/api';
import { PERSONALIDADES, NIVELES, OBJETIVOS, REGLAS } from '../services/opciones';
import './Votar.css';

export default function Votar() {
  const [seleccion, setSeleccion] = useState({
    personalidad: null, nivel: null, objetivo: null, reglas: []
  });
  const [enviando, setEnviando] = useState(null);
  const [confirmacion, setConfirmacion] = useState('');

  // Cargar la selección guardada localmente
  useEffect(() => {
    const guardado = localStorage.getItem('nova_voto_' + getClienteId());
    if (guardado) {
      try { setSeleccion(JSON.parse(guardado)); } catch {}
    }
  }, []);

  const guardarLocal = (nuevo) => {
    localStorage.setItem('nova_voto_' + getClienteId(), JSON.stringify(nuevo));
  };

  const votarUnico = async (categoria, opcionId) => {
    const nuevo = { ...seleccion, [categoria]: opcionId };
    setSeleccion(nuevo);
    guardarLocal(nuevo);
    setEnviando(categoria);
    try {
      await api.votar(categoria, opcionId);
      setConfirmacion(`✅ Voto registrado: ${opcionId.replace(/_/g, ' ')}`);
      setTimeout(() => setConfirmacion(''), 2500);
    } catch (e) {
      setConfirmacion('⚠️ ' + e.message);
    } finally {
      setEnviando(null);
    }
  };

  const votarRegla = async (reglaId) => {
    const ya = seleccion.reglas.includes(reglaId);
    const nuevasReglas = ya
      ? seleccion.reglas.filter(r => r !== reglaId)
      : [...seleccion.reglas, reglaId];
    const nuevo = { ...seleccion, reglas: nuevasReglas };
    setSeleccion(nuevo);
    guardarLocal(nuevo);
    setEnviando('regla_' + reglaId);
    try {
      await api.votar('regla', reglaId);
      setConfirmacion(ya ? '🗑️ Regla quitada de tu voto' : '✅ Regla agregada');
      setTimeout(() => setConfirmacion(''), 2000);
    } catch (e) {
      setConfirmacion('⚠️ ' + e.message);
    } finally {
      setEnviando(null);
    }
  };

  return (
    <div className="votar">
      <div className="votar__cabecera">
        <h1>🗳️ Tu voto cuenta</h1>
        <p>Decide cómo va a pensar NOVA. Toca para elegir, vuelve a tocar para cambiar.</p>
      </div>

      {confirmacion && (
        <div className="votar__toast">{confirmacion}</div>
      )}

      <Bloque
        titulo="🎭 Personalidad"
        descripcion="¿Cómo va a hablar NOVA?"
        opciones={PERSONALIDADES}
        seleccionado={seleccion.personalidad}
        onClick={(id) => votarUnico('personalidad', id)}
        enviando={enviando === 'personalidad'}
      />

      <Bloque
        titulo="📊 Nivel de respuesta"
        descripcion="¿Qué tan profundas serán sus respuestas?"
        opciones={NIVELES}
        seleccionado={seleccion.nivel}
        onClick={(id) => votarUnico('nivel', id)}
        enviando={enviando === 'nivel'}
      />

      <Bloque
        titulo="🎯 Objetivo principal"
        descripcion="¿Para qué la queremos usar?"
        opciones={OBJETIVOS}
        seleccionado={seleccion.objetivo}
        onClick={(id) => votarUnico('objetivo', id)}
        enviando={enviando === 'objetivo'}
      />

      <BloqueReglas
        seleccionados={seleccion.reglas}
        onToggle={votarRegla}
        enviando={enviando}
      />

      <div className="votar__resumen">
        <h3>📌 Tu voto actual</h3>
        <ul>
          <li>🎭 <strong>Personalidad:</strong> {seleccion.personalidad || '— sin elegir —'}</li>
          <li>📊 <strong>Nivel:</strong> {seleccion.nivel || '— sin elegir —'}</li>
          <li>🎯 <strong>Objetivo:</strong> {seleccion.objetivo || '— sin elegir —'}</li>
          <li>📜 <strong>Reglas:</strong> {seleccion.reglas.length === 0 ? '— ninguna —' : seleccion.reglas.join(', ')}</li>
        </ul>
        <p className="votar__nota">Tus votos se actualizan en vivo. El desarrollador verá los resultados en su panel.</p>
      </div>
    </div>
  );
}

function Bloque({ titulo, descripcion, opciones, seleccionado, onClick, enviando }) {
  return (
    <section className="bloque">
      <div className="bloque__head">
        <h2>{titulo}</h2>
        <p>{descripcion}</p>
      </div>
      <div className="bloque__grid">
        {opciones.map((op) => (
          <button
            key={op.id}
            className={`opcion ${seleccionado === op.id ? 'opcion--activa' : ''}`}
            onClick={() => onClick(op.id)}
            disabled={enviando}
          >
            <span className="opcion__icono">{op.icono}</span>
            <span className="opcion__nombre">{op.nombre}</span>
            <span className="opcion__desc">{op.desc}</span>
            {seleccionado === op.id && <span className="opcion__check">✓</span>}
          </button>
        ))}
      </div>
    </section>
  );
}

function BloqueReglas({ seleccionados, onToggle, enviando }) {
  return (
    <section className="bloque">
      <div className="bloque__head">
        <h2>📜 Reglas de comportamiento</h2>
        <p>Puedes elegir varias. Toca para activar/desactivar.</p>
      </div>
      <div className="reglas">
        {REGLAS.map((r) => {
          const activa = seleccionados.includes(r.id);
          return (
            <button
              key={r.id}
              className={`regla ${activa ? 'regla--activa' : ''}`}
              onClick={() => onToggle(r.id)}
              disabled={enviando === 'regla_' + r.id}
            >
              <span className="regla__icono">{r.icono}</span>
              <span className="regla__nombre">{r.nombre}</span>
              <span className="regla__estado">{activa ? '✓ Activa' : 'Activar'}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
