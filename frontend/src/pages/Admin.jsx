import { useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';
import {
  PERSONALIDADES, NIVELES, OBJETIVOS, REGLAS,
  mapaPersonalidades, mapaNiveles, mapaObjetivos, mapaReglas
} from '../services/opciones';
import './Admin.css';

export default function Admin() {
  const [resumen, setResumen] = useState({});
  const [config, setConfig] = useState(null);
  const [aplicando, setAplicando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  // Selección manual del desarrollador
  const [borrador, setBorrador] = useState(null);

  const refrescar = async () => {
    try {
      const [r, c] = await Promise.all([api.resumenVotos(), api.obtenerConfig()]);
      setResumen(r);
      setConfig(c);
      // Usamos el callback de setBorrador para leer el valor REAL actual
      // (no la versión "congelada" del closure del setInterval).
      setBorrador((actual) => {
        if (actual) return actual; // ya fue inicializado, NO tocar
        return {
          personalidad: c.personalidad,
          nivel: c.nivel,
          objetivo: c.objetivo,
          reglas: c.reglas || []
        };
      });
    } catch (e) { console.error(e); }
  };

  useEffect(() => {
    refrescar();
    const i = setInterval(refrescar, 3000);
    return () => clearInterval(i);
  }, []); // eslint-disable-line

  const ganadores = useMemo(() => {
    const ganador = (cat) => {
      const lista = resumen[cat] || [];
      if (lista.length === 0) return null;
      return lista[0]; // el backend ya devuelve ordenado por total desc
    };
    return {
      personalidad: ganador('personalidad'),
      nivel: ganador('nivel'),
      objetivo: ganador('objetivo'),
      regla: ganador('regla')
    };
  }, [resumen]);

  const aplicarGanadores = () => {
    const reglasOrdenadas = (resumen.regla || []).slice(0, 3).map(x => x.opcion);
    setBorrador({
      personalidad: ganadores.personalidad?.opcion || borrador?.personalidad || 'amigable',
      nivel: ganadores.nivel?.opcion || borrador?.nivel || 'basico',
      objetivo: ganadores.objetivo?.opcion || borrador?.objetivo || 'ayudar_estudiantes',
      reglas: reglasOrdenadas
    });
    setMensaje('🎯 Borrador completado con los votos ganadores');
    setTimeout(() => setMensaje(''), 2500);
  };

  const aplicar = async () => {
    if (!borrador) return;
    setAplicando(true);
    try {
      await api.aplicarConfig(borrador);
      setMensaje('🚀 Cambios aplicados en vivo. NOVA cambió.');
      await refrescar();
    } catch (e) {
      setMensaje('⚠️ ' + e.message);
    } finally {
      setAplicando(false);
      setTimeout(() => setMensaje(''), 3000);
    }
  };

  const reiniciar = async () => {
    if (!confirm('¿Reiniciar todos los votos?')) return;
    try {
      await api.reiniciarVotos();
      await refrescar();
      setMensaje('🧹 Votos reiniciados');
      setTimeout(() => setMensaje(''), 2500);
    } catch (e) { setMensaje('⚠️ ' + e.message); }
  };

  const togleRegla = (id) => {
    setBorrador((b) => {
      const reglas = b.reglas.includes(id)
        ? b.reglas.filter(r => r !== id)
        : [...b.reglas, id];
      return { ...b, reglas };
    });
  };

  if (!config || !borrador) {
    return <div className="admin"><p>Cargando panel del desarrollador...</p></div>;
  }

  return (
    <div className="admin">
      <div className="admin__head">
        <h1>⚙️ Panel del desarrollador</h1>
        <p>Mira los votos en vivo y aplica cambios a NOVA</p>
      </div>

      {mensaje && <div className="admin__toast">{mensaje}</div>}

      <section className="admin__panel">
        <h2>📊 Votos en vivo</h2>
        <div className="admin__categorias">
          <CategoriaVotos
            titulo="🎭 Personalidad"
            datos={resumen.personalidad || []}
            mapa={mapaPersonalidades}
          />
          <CategoriaVotos
            titulo="📊 Nivel"
            datos={resumen.nivel || []}
            mapa={mapaNiveles}
          />
          <CategoriaVotos
            titulo="🎯 Objetivo"
            datos={resumen.objetivo || []}
            mapa={mapaObjetivos}
          />
          <CategoriaVotos
            titulo="📜 Reglas"
            datos={resumen.regla || []}
            mapa={mapaReglas}
          />
        </div>
        <div className="admin__acciones">
          <button className="boton boton--primario" onClick={aplicarGanadores}>
            🏆 Cargar ganadores en el borrador
          </button>
          <button className="boton boton--peligro" onClick={reiniciar}>
            🧹 Reiniciar votos
          </button>
        </div>
      </section>

      <section className="admin__panel">
        <h2>🎛️ Configuración manual (borrador)</h2>
        <p className="admin__hint">Estos son los valores que se enviarán a NOVA cuando presiones APLICAR.</p>

        <Selector
          titulo="Personalidad"
          opciones={PERSONALIDADES}
          actual={borrador.personalidad}
          onSelect={(id) => setBorrador({ ...borrador, personalidad: id })}
        />
        <Selector
          titulo="Nivel"
          opciones={NIVELES}
          actual={borrador.nivel}
          onSelect={(id) => setBorrador({ ...borrador, nivel: id })}
        />
        <Selector
          titulo="Objetivo"
          opciones={OBJETIVOS}
          actual={borrador.objetivo}
          onSelect={(id) => setBorrador({ ...borrador, objetivo: id })}
        />
        <div className="selector">
          <h3>Reglas activas</h3>
          <div className="selector__opciones">
            {REGLAS.map((r) => (
              <button
                key={r.id}
                className={`selector__op ${borrador.reglas.includes(r.id) ? 'selector__op--activa' : ''}`}
                onClick={() => togleRegla(r.id)}
              >
                {r.icono} {r.nombre}
              </button>
            ))}
          </div>
        </div>

        <button
          className="boton boton--primario boton--grande"
          onClick={aplicar}
          disabled={aplicando}
        >
          {aplicando ? '⏳ Aplicando...' : '🚀 APLICAR CAMBIOS A NOVA'}
        </button>
      </section>

      <section className="admin__panel admin__prompt">
        <h2>📜 Prompt del sistema actual de NOVA</h2>
        <pre>{config.promptSistema}</pre>
        <p className="admin__hint">Este es el "cerebro" que está usando NOVA ahora mismo.</p>
      </section>
    </div>
  );
}

function CategoriaVotos({ titulo, datos, mapa }) {
  const total = datos.reduce((s, d) => s + d.total, 0);
  return (
    <div className="categoria-votos">
      <h3>{titulo}</h3>
      {datos.length === 0 && <p className="vacio">Sin votos aún</p>}
      {datos.map((d, i) => {
        const opcion = mapa[d.opcion];
        const pct = total > 0 ? Math.round((d.total / total) * 100) : 0;
        return (
          <div key={d.opcion} className={`barra ${i === 0 ? 'barra--top' : ''}`}>
            <div className="barra__head">
              <span>{opcion?.icono || '•'} {opcion?.nombre || d.opcion}</span>
              <strong>{d.total} ({pct}%)</strong>
            </div>
            <div className="barra__pista">
              <div className="barra__rell" style={{ width: pct + '%' }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Selector({ titulo, opciones, actual, onSelect }) {
  return (
    <div className="selector">
      <h3>{titulo}</h3>
      <div className="selector__opciones">
        {opciones.map((o) => (
          <button
            key={o.id}
            className={`selector__op ${actual === o.id ? 'selector__op--activa' : ''}`}
            onClick={() => onSelect(o.id)}
          >
            {o.icono} {o.nombre}
          </button>
        ))}
      </div>
    </div>
  );
}