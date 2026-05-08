import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import NovaAvatar from '../components/NovaAvatar';
import { api } from '../services/api';
import { mapaPersonalidades, mapaNiveles, mapaObjetivos, mapaReglas } from '../services/opciones';
import './Inicio.css';

export default function Inicio() {
  const [config, setConfig] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let interval;
    const cargar = async () => {
      try {
        const data = await api.obtenerConfig();
        setConfig(data);
      } catch (e) {
        console.error(e);
      } finally {
        setCargando(false);
      }
    };
    cargar();
    interval = setInterval(cargar, 5000); // refresca cada 5s para ver cambios en vivo
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inicio">
      <section className="inicio__hero">
        <div className="inicio__avatar-wrap">
          <NovaAvatar size={120} hablando />
        </div>
        <div className="inicio__intro">
          <span className="inicio__badge">⚡ EN VIVO</span>
          <h1 className="inicio__titulo">
            Hola, soy <span className="inicio__nombre">NOVA</span>
          </h1>
          <p className="inicio__lema">
            Una IA en construcción. Todavía necesito que <strong>ustedes</strong> me ayuden a mejorar.
          </p>
        </div>
      </section>

      <section className="inicio__explica">
        <h2 className="inicio__h2">🧠 Una IA no aparece por arte de magia</h2>
        <p>Se diseña, se entrena, se configura y se mejora con <strong>decisiones humanas</strong>. Ahora les toca a ustedes.</p>
      </section>

      <section className="inicio__pasos">
        <h2 className="inicio__h2">🚀 Cómo funciona la experiencia</h2>
        <div className="inicio__paso">
          <div className="inicio__paso-num">1</div>
          <div>
            <h3>Conoce a NOVA</h3>
            <p>Es una IA con personalidad simple. Pruébala con preguntas básicas.</p>
          </div>
        </div>
        <div className="inicio__paso">
          <div className="inicio__paso-num">2</div>
          <div>
            <h3>Vota cómo será</h3>
            <p>Elige su personalidad, nivel, objetivo y reglas. Cada voto cuenta.</p>
          </div>
        </div>
        <div className="inicio__paso">
          <div className="inicio__paso-num">3</div>
          <div>
            <h3>El desarrollador la transforma</h3>
            <p>Aplica los cambios en vivo y NOVA empieza a comportarse diferente.</p>
          </div>
        </div>
        <div className="inicio__paso">
          <div className="inicio__paso-num">4</div>
          <div>
            <h3>Interactúa con la nueva NOVA</h3>
            <p>Hazle preguntas y mira cómo cambió.</p>
          </div>
        </div>
      </section>

      <section className="inicio__estado">
        <h2 className="inicio__h2">📡 Estado actual de NOVA</h2>
        {cargando && <p>Cargando configuración...</p>}
        {config && (
          <div className="inicio__estado-grid">
            <div className="inicio__chip">
              <span className="inicio__chip-icono">{mapaPersonalidades[config.personalidad]?.icono || '🤖'}</span>
              <span className="inicio__chip-label">Personalidad</span>
              <strong>{mapaPersonalidades[config.personalidad]?.nombre || config.personalidad}</strong>
            </div>
            <div className="inicio__chip">
              <span className="inicio__chip-icono">{mapaNiveles[config.nivel]?.icono || '📊'}</span>
              <span className="inicio__chip-label">Nivel</span>
              <strong>{mapaNiveles[config.nivel]?.nombre || config.nivel}</strong>
            </div>
            <div className="inicio__chip inicio__chip--ancho">
              <span className="inicio__chip-icono">{mapaObjetivos[config.objetivo]?.icono || '🎯'}</span>
              <span className="inicio__chip-label">Objetivo</span>
              <strong>{mapaObjetivos[config.objetivo]?.nombre || config.objetivo}</strong>
            </div>
            <div className="inicio__chip inicio__chip--ancho">
              <span className="inicio__chip-icono">📜</span>
              <span className="inicio__chip-label">Reglas activas</span>
              <strong>
                {(config.reglas || []).length === 0
                  ? 'Ninguna'
                  : config.reglas.map(r => mapaReglas[r]?.nombre || r).join(' · ')}
              </strong>
            </div>
          </div>
        )}
      </section>

      <section className="inicio__cta">
        <Link to="/votar" className="boton boton--primario">
          🗳️ Votar la próxima versión
        </Link>
        <Link to="/chat" className="boton boton--secundario">
          💬 Hablar con NOVA
        </Link>
      </section>
    </div>
  );
}
