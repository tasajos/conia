import { useEffect, useRef, useState } from 'react';
import NovaAvatar from '../components/NovaAvatar';
import { api } from '../services/api';
import { mapaPersonalidades, mapaNiveles, mapaObjetivos } from '../services/opciones';
import './Chat.css';

const SUGERENCIAS = [
  '¿Quién es el presidente de Bolivia?',
  '¿Cuántos departamentos tiene Bolivia?',
  '¿Qué materias hay en el V semestre?',
  '¿Cuáles son las optativas?',
  'Háblame de UNICEN',
  '¿Cómo funciona la IA?'
];

export default function Chat() {
  const [mensajes, setMensajes] = useState([]);
  const [input, setInput] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [config, setConfig] = useState(null);
  const finRef = useRef(null);

  useEffect(() => {
    const cargar = async () => {
      try {
        const cfg = await api.obtenerConfig();
        setConfig(cfg);
      } catch (e) { console.error(e); }
    };
    cargar();
    const i = setInterval(cargar, 4000);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    finRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [mensajes, enviando]);

  const enviar = async (texto) => {
    const pregunta = (texto ?? input).trim();
    if (!pregunta || enviando) return;
    setMensajes((m) => [...m, { tipo: 'user', texto: pregunta, ts: Date.now() }]);
    setInput('');
    setEnviando(true);
    try {
      const data = await api.preguntar(pregunta);
      setMensajes((m) => [...m, {
        tipo: 'nova',
        texto: data.respuesta,
        config: data.configUsada,
        ts: Date.now()
      }]);
    } catch (e) {
      setMensajes((m) => [...m, {
        tipo: 'nova',
        texto: '⚠️ Tuve un problema procesando tu mensaje. Intenta otra vez.',
        ts: Date.now()
      }]);
    } finally {
      setEnviando(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      enviar();
    }
  };

  return (
    <div className="chat">
      {config && (
        <div className="chat__estado">
          <span className="chat__estado-dot" />
          <span><strong>NOVA</strong> está configurada como:</span>
          <span className="chat__estado-tag">{mapaPersonalidades[config.personalidad]?.icono} {mapaPersonalidades[config.personalidad]?.nombre || config.personalidad}</span>
          <span className="chat__estado-tag">{mapaNiveles[config.nivel]?.icono} {mapaNiveles[config.nivel]?.nombre || config.nivel}</span>
          <span className="chat__estado-tag">{mapaObjetivos[config.objetivo]?.icono} {mapaObjetivos[config.objetivo]?.nombre || config.objetivo}</span>
        </div>
      )}

      <div className="chat__mensajes">
        {mensajes.length === 0 && (
          <div className="chat__bienvenida">
            <NovaAvatar size={70} />
            <h2>¡Hola! Soy NOVA</h2>
            <p>Hazme una pregunta. Mi forma de responder cambia según cómo me hayan configurado.</p>
            <div className="chat__sugerencias">
              {SUGERENCIAS.map((s) => (
                <button key={s} onClick={() => enviar(s)} className="chat__sug">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {mensajes.map((m) => (
          <div key={m.ts} className={`burbuja burbuja--${m.tipo}`}>
            {m.tipo === 'nova' && <NovaAvatar size={36} />}
            <div className="burbuja__contenido">
              <div className="burbuja__texto">{m.texto}</div>
              {m.tipo === 'nova' && m.config && (
                <div className="burbuja__meta">
                  Respondí como: {mapaPersonalidades[m.config.personalidad]?.icono} {m.config.personalidad} · {mapaNiveles[m.config.nivel]?.icono} {m.config.nivel}
                </div>
              )}
            </div>
          </div>
        ))}

        {enviando && (
          <div className="burbuja burbuja--nova">
            <NovaAvatar size={36} hablando />
            <div className="burbuja__contenido">
              <div className="escribiendo">
                <span /><span /><span />
              </div>
            </div>
          </div>
        )}

        <div ref={finRef} />
      </div>

      <div className="chat__input">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Escribe tu pregunta a NOVA..."
          rows={1}
          disabled={enviando}
        />
        <button
          className="chat__enviar"
          onClick={() => enviar()}
          disabled={enviando || !input.trim()}
          aria-label="Enviar"
        >
          {enviando ? '⏳' : '➤'}
        </button>
      </div>
    </div>
  );
}
