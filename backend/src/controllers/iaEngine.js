// =====================================================================
// MOTOR DE SIMULACIÓN DE LA IA "NOVA"
// ---------------------------------------------------------------------
// Genera respuestas siguiendo los parámetros configurados por los
// estudiantes. NO usa APIs externas: las respuestas se construyen con
// plantillas dinámicas que cambian según personalidad, nivel, objetivo
// y reglas, demostrando cómo las decisiones humanas configuran una IA.
//
// NOVA tiene cargada una base de conocimiento sobre:
//  - Datos actuales de Bolivia (presidente, departamentos, etc.)
//  - Plan de estudios de la Lic. en Innovación Digital e IA de UNICEN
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

// =====================================================================
// BASE DE CONOCIMIENTO DE NOVA
// =====================================================================

const PLAN_ESTUDIOS_UNICEN = {
  carrera: 'Licenciatura en Innovación Digital e Inteligencia Artificial',
  resolucion: 'Resolución Ministerial N° 0608',
  duracion: '8 semestres (4 años)',
  semestres: {
    1: ['Análisis Diferencial e Integral', 'Estructuras Lógicas Básicas', 'Inglés I', 'Programación I', 'Tecnología de Computadores', 'Electiva'],
    2: ['Análisis Cuantitativos de Datos', 'Inglés II', 'Programación II', 'Redes de Ordenadores', 'Sistemas de Información', 'Electiva'],
    3: ['Estructura de Datos', 'Fundamentos de Inteligencia Artificial', 'Inglés III', 'Metodologías Ágiles', 'Sistemas Operativos', 'Electiva'],
    4: ['Base de Datos', 'Desarrollo de Software', 'Inteligencia Artificial Generativa', 'Paradigma y Arquitectura de Programación', 'Programación Web Básica', 'Sistemas Operativos Avanzados'],
    5: ['Base de Datos Avanzados', 'Calidad y Verificación del Software', 'Machine Learning', 'Programación Web (Back End)', 'Taller de Servidores', 'Optativa'],
    6: ['Cloud Computing', 'Gestión Efectiva de Software', 'Programación Web Avanzada (Front End)', 'Redes Neuronales Artificiales', 'Taller de Base de Datos NOSQL', 'Optativa'],
    7: ['Aprendizaje por Refuerzo', 'Big Data - Análisis Predictivo y Minería de Datos', 'Desarrollo de Aplicaciones Móviles', 'Seguridad y Auditoría en los Sistemas de Información', 'Sistemas Distribuidos', 'Optativa'],
    8: ['Calidad de Software de Aplicaciones Móviles', 'Interacción Persona-Ordenador', 'Prácticas y Herramientas de DevOps', 'Procesamiento del Lenguaje Natural', 'Tecnologías Emergentes', 'Seminario de Grado']
  },
  electivas: {
    1: ['Emprendimientos', 'Responsabilidad Social'],
    2: ['Interculturalidad', 'Metodología de la Investigación'],
    3: ['Fundamentos de Empresa', 'Idioma Nativo']
  },
  optativas: {
    5: ['Aprendizaje Profundo (Deep Learning)', 'Inteligencia de Negocios y Ciudades Inteligentes'],
    6: ['Interacción de Dispositivos Tecnológicos', 'Sistemas de Información Geográfica'],
    7: ['Desarrollo de Aplicaciones de Realidad Aumentada', 'Robótica Inteligente']
  },
  sedes: ['Cochabamba (c/Santivañez y Junín N°240)', 'La Paz (Av. Brasil N°1661)', 'Santa Cruz (Av. Trinidad N°425)']
};

const DATOS_BOLIVIA = {
  presidente: 'Rodrigo Paz Pereira',
  presidente_desde: '8 de noviembre de 2025',
  presidente_partido: 'Primero la Gente (PG)',
  vicepresidente: 'Edmand Lara',
  capital_constitucional: 'Sucre',
  sede_gobierno: 'La Paz',
  departamentos_total: 9,
  departamentos: ['La Paz', 'Cochabamba', 'Santa Cruz', 'Oruro', 'Potosí', 'Chuquisaca', 'Tarija', 'Beni', 'Pando'],
  poblacion_aprox: '12 millones de habitantes',
  idiomas_oficiales: 'español y 36 lenguas indígenas (quechua, aymara, guaraní, etc.)',
  moneda: 'Boliviano (Bs)'
};

// =====================================================================
// DETECCIÓN DE TEMA
// =====================================================================

function detectarTema(preguntaLower) {
  // ----- Plan de estudios UNICEN: semestre específico -----
  // Soporta: "I semestre", "1 semestre", "1er semestre", "1ro semestre",
  //          "primer semestre", "primero semestre", "semestre 1", "semestre I"
  const matchSemestreRomano = preguntaLower.match(/\bsemestre\s+(viii|vii|vi|v|iv|iii|ii|i)\b|\b(viii|vii|vi|v|iv|iii|ii|i)\s+semestre\b/);
  const matchSemestreNum = preguntaLower.match(/\b(\d+)(?:er|do|ro|to|vo|mo|°|ª|ª)?\s*semestre\b|\bsemestre\s+(\d+)\b/);
  const matchSemestrePalabra = preguntaLower.match(/\b(primer|primero|segundo|tercer|tercero|cuarto|quinto|sexto|s[eé]ptimo|octavo)\s+semestre\b/);

  const romanoMap = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8 };
  const palabraMap = {
    primer: 1, primero: 1, segundo: 2, tercer: 3, tercero: 3, cuarto: 4,
    quinto: 5, sexto: 6, septimo: 7, séptimo: 7, octavo: 8
  };

  let numSemestre = null;
  if (matchSemestreRomano) {
    const romano = matchSemestreRomano[1] || matchSemestreRomano[2];
    numSemestre = romanoMap[romano];
  } else if (matchSemestreNum) {
    numSemestre = parseInt(matchSemestreNum[1] || matchSemestreNum[2]);
  } else if (matchSemestrePalabra) {
    numSemestre = palabraMap[matchSemestrePalabra[1]];
  }

  if (numSemestre && PLAN_ESTUDIOS_UNICEN.semestres[numSemestre]) {
    const materias = PLAN_ESTUDIOS_UNICEN.semestres[numSemestre];
    const ordinal = ['', '1°', '2°', '3°', '4°', '5°', '6°', '7°', '8°'][numSemestre];
    const romano = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][numSemestre];
    return `📚 ${ordinal} (${romano}) semestre de la Lic. en Innovación Digital e IA de UNICEN:\n\n• ${materias.join('\n• ')}`;
  }

  // ----- LISTADO COMPLETO de TODAS las materias de la carrera -----
  const pideListado = /todas? las materias|todas? las asignaturas|listado.*materias|lista.*materias|materias de la carrera|materias.*carrera|carrera.*materias|materias.*ia.*unicen|materias.*unicen|qu[eé] materias hay|cu[aá]les son las materias|cu[aá]les son todas/.test(preguntaLower);
  const pidePlanCompleto = /plan de estudios?|plan completo|plan de la carrera/.test(preguntaLower);

  if (pideListado || pidePlanCompleto) {
    let lista = `🎓 PLAN DE ESTUDIOS COMPLETO · Lic. en Innovación Digital e IA · UNICEN\n📋 ${PLAN_ESTUDIOS_UNICEN.resolucion} · ${PLAN_ESTUDIOS_UNICEN.duracion}\n`;
    const romanos = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
    for (let i = 1; i <= 8; i++) {
      lista += `\n📚 ${romanos[i]} SEMESTRE\n`;
      lista += PLAN_ESTUDIOS_UNICEN.semestres[i].map(m => `  • ${m}`).join('\n');
      lista += '\n';
    }
    lista += `\n🎯 OPTATIVAS\n`;
    lista += `  • V sem: ${PLAN_ESTUDIOS_UNICEN.optativas[5].join(', ')}\n`;
    lista += `  • VI sem: ${PLAN_ESTUDIOS_UNICEN.optativas[6].join(', ')}\n`;
    lista += `  • VII sem: ${PLAN_ESTUDIOS_UNICEN.optativas[7].join(', ')}\n`;
    lista += `\n📖 ELECTIVAS\n`;
    lista += `  • I sem: ${PLAN_ESTUDIOS_UNICEN.electivas[1].join(', ')}\n`;
    lista += `  • II sem: ${PLAN_ESTUDIOS_UNICEN.electivas[2].join(', ')}\n`;
    lista += `  • III sem: ${PLAN_ESTUDIOS_UNICEN.electivas[3].join(', ')}`;
    return lista;
  }

  // ----- Plan de estudios resumido (cuando preguntan "qué se estudia/aprende/ve") -----
  if (/qu[eé] se estudia|qu[eé] se aprende|qu[eé] se ve|qu[eé] se ense[ñn]a/.test(preguntaLower)) {
    return `🎓 La Licenciatura en Innovación Digital e Inteligencia Artificial de UNICEN dura ${PLAN_ESTUDIOS_UNICEN.duracion} y está aprobada bajo la ${PLAN_ESTUDIOS_UNICEN.resolucion}.\n\nEl plan cubre desde fundamentos (programación, estructuras de datos, redes) hasta áreas avanzadas como Machine Learning, Deep Learning, IA Generativa, Procesamiento del Lenguaje Natural y Robótica Inteligente.\n\n¿Quieres ver el listado completo? Pregúntame: "muéstrame todas las materias". O por un semestre específico: "¿qué materias hay en el 5to semestre?"`;
  }

  if (/sedes|d[oó]nde est[aá] unicen|en qu[eé] ciudades/.test(preguntaLower)) {
    return `📍 UNICEN tiene sedes en:\n\n• ${PLAN_ESTUDIOS_UNICEN.sedes.join('\n• ')}`;
  }

  if (/optativas?/.test(preguntaLower)) {
    return `🎯 Las asignaturas OPTATIVAS de la carrera son:\n\n📌 V semestre: ${PLAN_ESTUDIOS_UNICEN.optativas[5].join(', ')}\n📌 VI semestre: ${PLAN_ESTUDIOS_UNICEN.optativas[6].join(', ')}\n📌 VII semestre: ${PLAN_ESTUDIOS_UNICEN.optativas[7].join(', ')}`;
  }

  if (/electivas?/.test(preguntaLower)) {
    return `📚 Las asignaturas ELECTIVAS de la carrera son:\n\n📌 I semestre: ${PLAN_ESTUDIOS_UNICEN.electivas[1].join(', ')}\n📌 II semestre: ${PLAN_ESTUDIOS_UNICEN.electivas[2].join(', ')}\n📌 III semestre: ${PLAN_ESTUDIOS_UNICEN.electivas[3].join(', ')}`;
  }

  if (/unicen|universidad central/.test(preguntaLower)) {
    return `🏛️ UNICEN (Universidad Central) ofrece la Licenciatura en Innovación Digital e Inteligencia Artificial, una carrera de ${PLAN_ESTUDIOS_UNICEN.duracion} aprobada bajo ${PLAN_ESTUDIOS_UNICEN.resolucion}. Tiene sedes en Cochabamba, La Paz y Santa Cruz. Su lema: "Comprometida con tu Futuro Laboral".`;
  }

  // ----- Bolivia -----
  if (/presidente.*bolivia|bolivia.*presidente|qui[eé]n gobierna bolivia|qui[eé]n manda en bolivia/.test(preguntaLower)) {
    return `🇧🇴 El presidente actual de Bolivia es ${DATOS_BOLIVIA.presidente}, quien asumió el cargo el ${DATOS_BOLIVIA.presidente_desde} tras ganar el balotaje. Es líder de la agrupación política "${DATOS_BOLIVIA.presidente_partido}". Su vicepresidente es ${DATOS_BOLIVIA.vicepresidente}.`;
  }

  if (/cu[aá]ntos? departamentos|departamentos.*bolivia|bolivia.*departamentos/.test(preguntaLower)) {
    return `🗺️ Bolivia tiene ${DATOS_BOLIVIA.departamentos_total} departamentos:\n\n• ${DATOS_BOLIVIA.departamentos.join('\n• ')}`;
  }

  if (/capital de bolivia|capital.*bolivia/.test(preguntaLower)) {
    return `🏛️ La capital constitucional de Bolivia es ${DATOS_BOLIVIA.capital_constitucional}, mientras que la sede del gobierno es ${DATOS_BOLIVIA.sede_gobierno} (allí están el Poder Ejecutivo y Legislativo).`;
  }

  if (/idioma.*bolivia|bolivia.*idioma|lenguas.*bolivia/.test(preguntaLower)) {
    return `🗣️ En Bolivia se hablan oficialmente ${DATOS_BOLIVIA.idiomas_oficiales}. El idioma más usado en la vida diaria es el español.`;
  }

  if (/moneda.*bolivia|bolivia.*moneda/.test(preguntaLower)) {
    return `💵 La moneda oficial de Bolivia es el ${DATOS_BOLIVIA.moneda}.`;
  }

  if (/poblaci[oó]n.*bolivia|bolivia.*poblaci[oó]n|cu[aá]ntos? bolivianos/.test(preguntaLower)) {
    return `👥 Bolivia tiene aproximadamente ${DATOS_BOLIVIA.poblacion_aprox}. Es un país con una gran diversidad cultural y lingüística.`;
  }

  if (/qu[eé] es bolivia|sobre bolivia|h[aá]blame de bolivia|bolivia/.test(preguntaLower)) {
    return `🇧🇴 Bolivia es un país sudamericano con ${DATOS_BOLIVIA.departamentos_total} departamentos y aproximadamente ${DATOS_BOLIVIA.poblacion_aprox}. Su capital constitucional es ${DATOS_BOLIVIA.capital_constitucional} y la sede del gobierno está en ${DATOS_BOLIVIA.sede_gobierno}. Su presidente actual es ${DATOS_BOLIVIA.presidente} (desde el ${DATOS_BOLIVIA.presidente_desde}).`;
  }

  // ----- Generales -----
  if (/^(hola|buenos|buenas|saludos|qu[eé] tal|c[oó]mo est[aá]s)/.test(preguntaLower)) {
    return 'Soy NOVA, una IA en construcción que ustedes mismos están ayudando a configurar en este momento. Cada parámetro que eligen cambia mi forma de pensar.';
  }

  if (/qui[eé]n eres|qu[eé] eres|c[oó]mo te llamas|tu nombre/.test(preguntaLower)) {
    return 'Soy NOVA. No soy una IA terminada: soy un experimento vivo. Mi personalidad, mi nivel de respuesta y mis reglas las están decidiendo ustedes ahora mismo. También conozco datos actuales de Bolivia y el plan de estudios completo de la Lic. en Innovación Digital e IA de UNICEN.';
  }

  if (/qu[eé] sabes|qu[eé] puedes|qu[eé] conoces|de qu[eé] hablas/.test(preguntaLower)) {
    return 'Tengo conocimiento sobre tres áreas principales:\n\n🇧🇴 Datos actuales de Bolivia (presidente, departamentos, capital, idiomas, moneda).\n🎓 La carrera de Innovación Digital e IA de UNICEN (todos sus semestres y materias).\n💡 Temas generales de estudio, vocación, ideas e IA.\n\n¡Pregúntame lo que quieras!';
  }

  if (/inteligencia artificial|c[oó]mo funciona la ia|machine learning/.test(preguntaLower)) {
    return 'Una IA no aparece de la nada: alguien decide qué datos usa, qué reglas sigue, qué tono tiene y qué objetivos persigue. Justo lo que ustedes están haciendo conmigo ahora. La carrera de UNICEN cubre exactamente esto: desde Fundamentos de IA hasta Machine Learning, Redes Neuronales, IA Generativa y Procesamiento del Lenguaje Natural.';
  }

  if (/estudiar|estudio|aprender|tarea|examen/.test(preguntaLower)) {
    return 'El estudio funciona mejor cuando entiendes el "por qué" antes del "cómo". Identifica el concepto principal, conéctalo con algo que ya sepas y practica con ejemplos reales.';
  }

  if (/carrera|universidad|profesi[oó]n|futuro|trabajo/.test(preguntaLower)) {
    return 'Elegir una carrera no es solo escoger un trabajo: es escoger qué problemas quieres resolver durante años. Si te apasiona la tecnología, la Lic. en Innovación Digital e IA de UNICEN es una opción interesante: cubre desde programación hasta IA avanzada, con sedes en Cochabamba, La Paz y Santa Cruz.';
  }

  if (/idea|crear|inventar|proyecto|innovar/.test(preguntaLower)) {
    return 'Las mejores ideas nacen al cruzar dos áreas que no parecen tener relación. Toma un problema real de tu colegio o tu barrio y combínalo con algo que te apasione.';
  }

  if (/problema|falla|error|no funciona/.test(preguntaLower)) {
    return 'Cuando algo falla, el truco es separar síntomas de causas. Lo que ves es solo la punta: pregunta "¿y por qué pasa eso?" varias veces hasta llegar a la raíz.';
  }

  if (/emergencia|urgente|r[aá]pido|ayuda ya/.test(preguntaLower)) {
    return 'En una emergencia: 1) mantén la calma, 2) identifica el riesgo principal, 3) actúa sobre lo más crítico primero, 4) busca ayuda especializada si la situación lo amerita.';
  }

  return null;
}

const RESPUESTA_GENERICA = 'Esa es una pregunta interesante. Déjame procesarla con la configuración que ustedes me dieron y darte mi mejor versión de la respuesta.';

// ---------------------------------------------------------------------
// Generador principal
// ---------------------------------------------------------------------
export function generarRespuesta(pregunta, config) {
  const { personalidad = 'amigable', nivel = 'basico', objetivo = 'ayudar_estudiantes', reglas = [] } = config;

  const preguntaLower = (pregunta || '').toLowerCase().trim();

  const respuestaTema = detectarTema(preguntaLower);
  const respuestaBase = respuestaTema || RESPUESTA_GENERICA;
  const tieneTema = respuestaTema !== null;
  // Cuando es respuesta de datos puros (Bolivia/UNICEN/plan), evitamos sumar enfoque genérico que la diluya.
  const esRespuestaDatos = tieneTema && /🇧🇴|🗺️|🏛️|💵|📚|🎓|🎯|📍|🗣️|👥/.test(respuestaBase);

  const saludos = SALUDOS[personalidad] || SALUDOS.amigable;
  const saludo = saludos[Math.floor(Math.random() * saludos.length)];

  const estilo = ESTILO_PERSONALIDAD[personalidad] || ESTILO_PERSONALIDAD.amigable;
  const profundidad = PROFUNDIDAD_NIVEL[nivel] || PROFUNDIDAD_NIVEL.basico;
  const enfoque = ENFOQUE_OBJETIVO[objetivo] || ENFOQUE_OBJETIVO.ayudar_estudiantes;

  const partes = [];
  partes.push(saludo);

  if (reglas.includes('preguntar_antes')) {
    partes.push(`Antes de responder quiero entenderte mejor: ¿buscas una explicación general o algo específico sobre "${pregunta}"?`);
  }

  if (reglas.includes('no_inventar') && !tieneTema) {
    partes.push('Voy a serte honesta: no tengo información suficientemente sólida sobre eso, así que prefiero no inventarte una respuesta.');
  } else {
    partes.push(respuestaBase);
  }

  if (reglas.includes('mentor_universitario')) {
    partes.push('Como mentor te diría algo más: lo importante no es la respuesta, es desarrollar el criterio para llegar a ella tú mismo.');
  } else if (!esRespuestaDatos) {
    partes.push(enfoque);
  }

  if (reglas.includes('explicar_paso_a_paso')) {
    partes.push('\n📋 Paso a paso:\n1. Identifica el concepto clave de tu pregunta.\n2. Relaciónalo con algo que ya conozcas.\n3. Aplica la idea a un caso concreto.\n4. Verifica si el resultado tiene sentido.');
  }

  if (reglas.includes('ejemplos_practicos')) {
    partes.push('\n💡 Por ejemplo: imagina que esto fuera una decisión que tienes que tomar mañana en el colegio. ¿Qué harías primero? Esa intuición ya es parte de la respuesta.');
  }

  if (nivel === 'experto' && !esRespuestaDatos) {
    partes.push(`(${profundidad.etiqueta}) ${profundidad.detalle} En términos más técnicos, hay que considerar el contexto, las variables que intervienen y los posibles efectos secundarios de cada decisión.`);
  } else if (nivel === 'intermedio' && !esRespuestaDatos) {
    partes.push(`(${profundidad.etiqueta}) ${profundidad.detalle}`);
  }

  partes.push(estilo.cierre + ' ' + estilo.emoji);

  let texto = partes.join('\n\n');
  if (personalidad === 'divertida') {
    texto = texto.replace(/\./g, (m) => Math.random() < 0.15 ? '!' : m);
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

📚 Base de conocimiento cargada:
- Datos actuales de Bolivia (presidente, departamentos, capital, idiomas)
- Plan de estudios completo de la Lic. en Innovación Digital e IA de UNICEN
- Temas educativos y vocacionales generales

Responde siempre siguiendo estos parámetros. Si los parámetros cambian, tu comportamiento debe cambiar con ellos.`;
}