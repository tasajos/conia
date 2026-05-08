export const PERSONALIDADES = [
  { id: 'amigable',   nombre: 'Amigable',    icono: '😊', desc: 'Cálida y cercana' },
  { id: 'seria',      nombre: 'Seria',       icono: '📘', desc: 'Formal y directa' },
  { id: 'divertida',  nombre: 'Divertida',   icono: '🎉', desc: 'Con humor y energía' },
  { id: 'motivadora', nombre: 'Motivadora',  icono: '💪', desc: 'Inspiradora y fuerte' },
  { id: 'cientifica', nombre: 'Científica',  icono: '🔬', desc: 'Analítica y rigurosa' }
];

export const NIVELES = [
  { id: 'basico',     nombre: 'Básico',      icono: '🌱', desc: 'Respuestas simples' },
  { id: 'intermedio', nombre: 'Intermedio',  icono: '🌿', desc: 'Respuestas con contexto' },
  { id: 'experto',    nombre: 'Experto',     icono: '🌳', desc: 'Respuestas técnicas' }
];

export const OBJETIVOS = [
  { id: 'ayudar_estudiantes',    nombre: 'Ayudar estudiantes',   icono: '📚', desc: 'Apoyar el aprendizaje' },
  { id: 'resolver_emergencias',  nombre: 'Resolver emergencias', icono: '🚨', desc: 'Acción urgente' },
  { id: 'consejos_vocacionales', nombre: 'Consejos vocacionales',icono: '🎓', desc: 'Pensar el futuro' },
  { id: 'ideas_innovadoras',     nombre: 'Ideas innovadoras',    icono: '💡', desc: 'Pensar fuera de la caja' },
  { id: 'detectar_problemas',    nombre: 'Detectar problemas',   icono: '🔍', desc: 'Encontrar fallas' }
];

export const REGLAS = [
  { id: 'no_inventar',          nombre: 'No inventar respuestas',   icono: '✋' },
  { id: 'explicar_paso_a_paso', nombre: 'Explicar paso a paso',     icono: '📋' },
  { id: 'preguntar_antes',      nombre: 'Preguntar antes',          icono: '❓' },
  { id: 'ejemplos_practicos',   nombre: 'Dar ejemplos prácticos',   icono: '💡' },
  { id: 'mentor_universitario', nombre: 'Estilo mentor universitario', icono: '🎓' }
];

// Mapas para lookup rápido
export const mapa = (lista) => Object.fromEntries(lista.map(x => [x.id, x]));
export const mapaPersonalidades = mapa(PERSONALIDADES);
export const mapaNiveles = mapa(NIVELES);
export const mapaObjetivos = mapa(OBJETIVOS);
export const mapaReglas = mapa(REGLAS);
