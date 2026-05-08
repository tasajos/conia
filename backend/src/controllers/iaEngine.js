// =====================================================================
// MOTOR DE SIMULACIÓN DE LA IA "NOVA"
// ---------------------------------------------------------------------
// Genera respuestas siguiendo los parámetros configurados por los
// estudiantes. NO usa APIs externas: las respuestas se construyen con
// plantillas dinámicas que cambian según personalidad, nivel, objetivo
// y reglas, demostrando cómo las decisiones humanas configuran una IA.
// =====================================================================

const SALUDOS = {
  amigable: ['¡Hey! 😊', '¡Hola, qué gusto verte!', '¡Hola, amigo!'],
  seria: ['Buen día.', 'Saludos.', 'Hola.'],
  divertida: ['¡WOOOOO! 🎉', '¡Holiii! 🤩', '¡Eyyy crack! 🚀'],
  motivadora: ['¡Tú puedes! 💪', '¡Vamos con todo! 🔥', '¡Brillante decisión preguntar!'],
  cientifica: ['Hipótesis recibida.', 'Procesando consulta...', 'Iniciando análisis.']
};

const ESTILO_PERSONALIDAD = {
  amigable: { tono: 'cálido y cercano', emoji: '😊', cierre: 'Cuenta conmigo siempre que necesites algo.' },
  seria: { tono: 'formal y directo', emoji: '📘', cierre: 'Espero que esta información sea de utilidad.' },
  divertida: { tono: 'desenfadado y con humor', emoji: '🎉', cierre: '¡Y a romperla! 🚀' },
  motivadora: { tono: 'inspirador y enérgico', emoji: '💪', cierre: '¡No te detengas, vas por buen camino!' },
  cientifica: { tono: 'analítico y riguroso', emoji: '🔬', cierre: 'Conclusión generada en base a los datos disponibles.' }
};

const PROFUNDIDAD_NIVEL = {
  basico: { etiqueta: 'respuesta básica', detalle: 'Te lo explico en pocas palabras y simple.' },
  intermedio: { etiqueta: 'respuesta intermedia', detalle: 'Te lo explico con algo más de detalle y contexto.' },
  experto: { etiqueta: 'respuesta experta', detalle: 'Profundizaré técnicamente y consideraré matices avanzados.' }
};

const ENFOQUE_OBJETIVO = {
  ayudar_estudiantes: 'Mi prioridad es ayudarte a aprender y entender mejor.',
  resolver_emergencias: 'Voy directo al grano: si esto es urgente, prioricemos lo crítico.',
  consejos_vocacionales: 'Pensaré esto desde tu futuro profesional y vocacional.',
  ideas_innovadoras: 'Voy a proponerte enfoques creativos y poco convencionales.',
  detectar_problemas: 'Analizaré qué puede estar fallando y dónde están las debilidades.'
};

const REGLAS_TEXTO = {
  no_inventar: '⚠️ Solo respondo con lo que sé con certeza. Si no lo sé, lo digo.',
  explicar_paso_a_paso: '📋 Te lo explico paso a paso para que sea fácil seguirlo.',
  preguntar_antes: '❓ Antes de responder, déjame asegurarme de entender bien tu pregunta.',
  ejemplos_practicos: '💡 Te daré ejemplos prácticos y aterrizados.',
  mentor_universitario: '🎓 Hablaré contigo como un mentor universitario experimentado.'
};

// Banco de respuestas temáticas (la IA simula entender el tema y se adapta)
const TEMAS = [
  {
    palabras: ['hola', 'buenos', 'buenas', 'saludos', 'qué tal', 'cómo estás'],
    base: 'Soy NOVA, una IA en construcción que ustedes mismos están ayudando a configurar en este momento. Cada parámetro que eligen cambia mi forma de pensar.'
  },
  {
    palabras: ['quién eres', 'qué eres', 'cómo te llamas', 'tu nombre'],
    base: 'Soy NOVA. No soy una IA terminada: soy un experimento vivo. Mi personalidad, mi nivel de respuesta y mis reglas las están decidiendo ustedes ahora mismo.'
  },
  {
    palabras: ['ia', 'inteligencia artificial', 'cómo funciona', 'machine learning'],
    base: 'Una IA no aparece de la nada: alguien decide qué datos usa, qué reglas sigue, qué tono tiene y qué objetivos persigue. Justo lo que ustedes están haciendo conmigo ahora.'
  },
  {
    palabras: ['estudiar', 'estudio', 'aprender', 'tarea', 'examen', 'matemática', 'historia'],
    base: 'El estudio funciona mejor cuando entiendes el "por qué" antes del "cómo". Identifica el concepto principal, conéctalo con algo que ya sepas y practica con ejemplos reales.'
  },
  {
    palabras: ['carrera', 'universidad', 'profesión', 'futuro', 'trabajo', 'estudiar de grande'],
    base: 'Elegir una carrera no es solo escoger un trabajo: es escoger qué problemas quieres resolver durante años. Pregúntate qué actividades te hacen perder la noción del tiempo.'
  },
  {
    palabras: ['idea', 'crear', 'inventar', 'proyecto', 'innovar'],
    base: 'Las mejores ideas nacen al cruzar dos áreas que no parecen tener relación. Toma un problema real de tu colegio o tu barrio y combínalo con algo que te apasione.'
  },
  {
    palabras: ['problema', 'falla', 'error', 'no funciona', 'qué hago'],
    base: 'Cuando algo falla, el truco es separar síntomas de causas. Lo que ves es solo la punta: pregunta "¿y por qué pasa eso?" varias veces hasta llegar a la raíz.'
  },
  {
    palabras: ['emergencia', 'urgente', 'rápido', 'ayuda ya'],
    base: 'En una emergencia: 1) mantén la calma, 2) identifica el riesgo principal, 3) actúa sobre lo más crítico primero, 4) busca ayuda especializada si la situación lo amerita.'
  }
];

const RESPUESTA_GENERICA = 'Esa es una pregunta interesante. Déjame procesarla con la configuración que ustedes me dieron y darte mi mejor versión de la respuesta.';

// ---------------------------------------------------------------------
// Generador principal
// ---------------------------------------------------------------------
export function generarRespuesta(pregunta, config) {
  const { personalidad = 'amigable', nivel = 'basico', objetivo = 'ayudar_estudiantes', reglas = [] } = config;

  const preguntaLower = (pregunta || '').toLowerCase().trim();

  // 1. Buscar tema relevante
  let respuestaBase = RESPUESTA_GENERICA;
  for (const tema of TEMAS) {
    if (tema.palabras.some(p => preguntaLower.includes(p))) {
      respuestaBase = tema.base;
      break;
    }
  }

  // 2. Saludo según personalidad
  const saludos = SALUDOS[personalidad] || SALUDOS.amigable;
  const saludo = saludos[Math.floor(Math.random() * saludos.length)];

  // 3. Estilo
  const estilo = ESTILO_PERSONALIDAD[personalidad] || ESTILO_PERSONALIDAD.amigable;
  const profundidad = PROFUNDIDAD_NIVEL[nivel] || PROFUNDIDAD_NIVEL.basico;
  const enfoque = ENFOQUE_OBJETIVO[objetivo] || ENFOQUE_OBJETIVO.ayudar_estudiantes;

  // 4. Construir partes
  const partes = [];
  partes.push(saludo);

  // Aplicar regla "preguntar antes" si está activa
  if (reglas.includes('preguntar_antes')) {
    partes.push(`Antes de responder quiero entenderte mejor: ¿buscas una explicación general o algo específico sobre "${pregunta}"?`);
  }

  // Aplicar regla "no inventar"
  if (reglas.includes('no_inventar') && respuestaBase === RESPUESTA_GENERICA) {
    partes.push('Voy a serte honesta: no tengo información suficientemente sólida sobre eso, así que prefiero no inventarte una respuesta.');
  } else {
    partes.push(respuestaBase);
  }

  // Mentor universitario reescribe el enfoque
  if (reglas.includes('mentor_universitario')) {
    partes.push('Como mentor te diría algo más: lo importante no es la respuesta, es desarrollar el criterio para llegar a ella tú mismo.');
  } else {
    partes.push(enfoque);
  }

  // Paso a paso
  if (reglas.includes('explicar_paso_a_paso')) {
    partes.push('\n📋 Paso a paso:\n1. Identifica el concepto clave de tu pregunta.\n2. Relaciónalo con algo que ya conozcas.\n3. Aplica la idea a un caso concreto.\n4. Verifica si el resultado tiene sentido.');
  }

  // Ejemplos prácticos
  if (reglas.includes('ejemplos_practicos')) {
    partes.push('\n💡 Por ejemplo: imagina que esto fuera una decisión que tienes que tomar mañana en el colegio. ¿Qué harías primero? Esa intuición ya es parte de la respuesta.');
  }

  // Profundidad según nivel
  if (nivel === 'experto') {
    partes.push(`(${profundidad.etiqueta}) ${profundidad.detalle} En términos más técnicos, hay que considerar el contexto, las variables que intervienen y los posibles efectos secundarios de cada decisión.`);
  } else if (nivel === 'intermedio') {
    partes.push(`(${profundidad.etiqueta}) ${profundidad.detalle}`);
  }

  // Cierre con tono
  partes.push(estilo.cierre + ' ' + estilo.emoji);

  // 5. Ajustes finales según tono
  let texto = partes.join('\n\n');
  if (personalidad === 'divertida') {
    texto = texto.replace(/\./g, (m, i) => Math.random() < 0.15 ? '!' : m);
  }
  if (personalidad === 'cientifica') {
    texto = `[Análisis NOVA · v.live]\n\n${texto}`;
  }

  return texto;
}

// Configuración formateada para mostrar como "prompt del sistema"
export function generarPromptSistema(config) {
  const { personalidad, nivel, objetivo, reglas = [] } = config;
  const reglasTexto = reglas.length
    ? reglas.map(r => `- ${REGLAS_TEXTO[r] || r}`).join('\n')
    : '- (sin reglas específicas)';

  return `Eres NOVA, una IA configurada en vivo por estudiantes.

🎭 Personalidad: ${personalidad}
📊 Nivel de respuesta: ${nivel}
🎯 Objetivo principal: ${objetivo.replace(/_/g, ' ')}

📜 Reglas activas:
${reglasTexto}

Responde siempre siguiendo estos parámetros. Si los parámetros cambian, tu comportamiento debe cambiar con ellos.`;
}
