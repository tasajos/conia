import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import NovaAvatar from '../components/NovaAvatar';
import { api } from '../services/api';
import { mapaPersonalidades, mapaNiveles, mapaObjetivos, mapaReglas } from '../services/opciones';
import './Inicio.css';

const PLAN_ESTUDIOS = [
  { num: 'I',    materias: ['Análisis Diferencial e Integral', 'Estructuras Lógicas Básicas', 'Inglés I', 'Programación I', 'Tecnología de Computadores', 'Electiva'] },
  { num: 'II',   materias: ['Análisis Cuantitativos de Datos', 'Inglés II', 'Programación II', 'Redes de Ordenadores', 'Sistemas de Información', 'Electiva'] },
  { num: 'III',  materias: ['Estructura de Datos', 'Fundamentos de Inteligencia Artificial', 'Inglés III', 'Metodologías Ágiles', 'Sistemas Operativos', 'Electiva'] },
  { num: 'IV',   materias: ['Base de Datos', 'Desarrollo de Software', 'Inteligencia Artificial Generativa', 'Paradigma y Arquitectura de Programación', 'Programación Web Básica', 'Sistemas Operativos Avanzados'] },
  { num: 'V',    materias: ['Base de Datos Avanzados', 'Calidad y Verificación del Software', 'Machine Learning', 'Programación Web (Back End)', 'Taller de Servidores', 'Optativa'] },
  { num: 'VI',   materias: ['Cloud Computing', 'Gestión Efectiva de Software', 'Programación Web Avanzada (Front End)', 'Redes Neuronales Artificiales', 'Taller de Base de Datos NOSQL', 'Optativa'] },
  { num: 'VII',  materias: ['Aprendizaje por Refuerzo', 'Big Data - Análisis Predictivo y Minería de Datos', 'Desarrollo de Aplicaciones Móviles', 'Seguridad y Auditoría en los Sistemas de Información', 'Sistemas Distribuidos', 'Optativa'] },
  { num: 'VIII', materias: ['Calidad de Software de Aplicaciones Móviles', 'Interacción Persona-Ordenador', 'Prácticas y Herramientas de DevOps', 'Procesamiento del Lenguaje Natural', 'Tecnologías Emergentes', 'Seminario de Grado'] }
];

export default function Inicio() {
  const [config, setConfig] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [semestreAbierto, setSemestreAbierto] = useState(null);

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
    interval = setInterval(cargar, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inicio">
      <section className="inicio__hero">
        <div className="inicio__hero-figuras">
          <div className="inicio__avatar-wrap">
            <NovaAvatar size={110} hablando />
            <span className="inicio__hero-tag">NOVA</span>
          </div>
          <div className="inicio__union">×</div>
          <div className="inicio__unicen-wrap">
            <img src="/unicen-logo.png" alt="Logo UNICEN" className="inicio__unicen-logo" />
            <span className="inicio__hero-tag">UNICEN</span>
          </div>
        </div>
        <div className="inicio__intro">
          <span className="inicio__badge">⚡ EN VIVO</span>
          <h1 className="inicio__titulo">
            Hola, soy <span className="inicio__nombre">NOVA</span>
          </h1>
          <p className="inicio__lema">
            Una IA en construcción presentada por <strong>UNICEN</strong>. Todavía necesito que <strong>ustedes</strong> me ayuden a mejorar.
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
            <p>Es una IA con personalidad simple. Pruébala con preguntas básicas sobre Bolivia o UNICEN.</p>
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

      <section className="inicio__sugerencias">
        <h2 className="inicio__h2">💬 Pruébalo: pregúntale a NOVA</h2>
        <p className="inicio__sub">NOVA tiene cargados datos actuales de Bolivia y el plan completo de UNICEN.</p>
        <div className="inicio__chips-pregunta">
          <span>"¿Quién es el presidente de Bolivia?"</span>
          <span>"¿Cuántos departamentos tiene Bolivia?"</span>
          <span>"¿Qué materias hay en el V semestre?"</span>
          <span>"¿Cuáles son las optativas?"</span>
          <span>"¿Cuál es la capital de Bolivia?"</span>
          <span>"Háblame de UNICEN"</span>
        </div>
      </section>

      <section className="inicio__plan">
        <div className="inicio__plan-head">
          <img src="/unicen-logo.png" alt="UNICEN" />
          <div>
            <h2>🎓 Licenciatura en Innovación Digital e IA</h2>
            <p>UNICEN · Resolución Ministerial N° 0608 · 8 semestres</p>
          </div>
        </div>
        <div className="inicio__plan-grid">
          {PLAN_ESTUDIOS.map((sem) => (
            <button
              key={sem.num}
              className={`semestre ${semestreAbierto === sem.num ? 'semestre--abierto' : ''}`}
              onClick={() => setSemestreAbierto(semestreAbierto === sem.num ? null : sem.num)}
            >
              <div className="semestre__head">
                <span className="semestre__num">{sem.num}</span>
                <span className="semestre__label">Semestre</span>
                <span className="semestre__count">{sem.materias.length} materias</span>
              </div>
              {semestreAbierto === sem.num && (
                <ul className="semestre__lista">
                  {sem.materias.map((m) => <li key={m}>📘 {m}</li>)}
                </ul>
              )}
            </button>
          ))}
        </div>
        <div className="inicio__sedes">
          <strong>📍 Sedes:</strong> Cochabamba · La Paz · Santa Cruz
        </div>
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
