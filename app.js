const DAY_NAMES = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];

const REGULAR_TRANSVERSAL_OPTIONS = [
  "Equidad y respeto entre todos los seres humanos",
  "Identidad cultural e interculturalidad",
  "Promoción de la salud",
  "Educación para la conciencia ambiental y ecológica",
  "Emprendimiento e innovación",
  "Tecnologías de la información y la comunicación",
];

const REGULAR_GENERATOR_OPTIONS = [
  "Ética en la vida diaria",
  "Responsabilidad social en la democracia",
  "Tecnología en la sociedad",
  "Conciencia tecnológica",
];

const PORTAL_OPTIONS = [
  "Conexión profunda",
  "Búsqueda del silencio y quietud",
  "Creatividad",
  "Iniciación",
  "Propósito y significado",
  "Gozo",
  "Trascendencia",
];

const GOAL_OPTIONS = ["Comunidad", "Aprendizaje", "Respeto", "Trabajo arduo", "Paz"];

const ACCOMMODATION_OPTIONS = [
  "Educación especial",
  "Aprendices de español o inmigrantes",
  "504",
  "Dotados",
];

const INSTRUCTION_OPTIONS = [
  "Dirigida por el maestro",
  "Grupo dirigido por el maestro",
  "Grupo(s) dirigido(s) por el estudiante",
  "Práctica guiada",
  "Práctica individual",
  "Respuesta activa del estudiante",
  "Actividad de comprobación del aprendizaje",
];

const STRATEGY_OPTIONS = [
  "Presentación",
  "Lección de tres periodos",
  "Mini lección",
  "Lección impresionista",
  "Seminario socrático",
  "Discusión grupal",
  "Lectura grupal",
  "Aprendizaje Basado en Proyectos / PBL",
  "Aprendizaje Basado en Problemas",
  "Actividades lúdicas",
  "Aprendizaje cooperativo",
];

const FOLLOW_UP_OPTIONS = [
  "Grupo completo",
  "Grupo pequeño",
  "Lección individual",
  "Grupo dirigido por estudiante",
  "Grupo dirigido por guía",
  "Círculo literario",
  "Solución de problemas",
  "Integración de la tecnología",
  "Centros / estaciones",
  "Material concreto",
  "Despliegue",
  "Pareo en tarjetas",
  "Identificar partes",
  "Diagrama / flujograma",
  "Infografía",
  "Línea del tiempo",
  "Nomenclatura",
  "Prompts",
  "Versátiles",
  "Fichas de trabajo",
  "Trabajo de anaquel",
  "Menú diferenciado",
  "Investigación",
  "Laboratorios",
  "Trabajo del proyecto",
];

const REGULAR_DAY_IDS = ["lunes", "martes", "miercoles", "jueves", "viernes"];

function makeRegularDayBlockFields(prefix, keyPrefix) {
  return REGULAR_DAY_IDS.map((day) => ({
    id: `${prefix}_${day}`,
    key: `${keyPrefix}_${day.toUpperCase()}`,
    kind: "block",
  }));
}

function makeRegularEmptyDayValues(prefix) {
  return Object.fromEntries(REGULAR_DAY_IDS.map((day) => [`${prefix}_${day}`, ""]));
}

function getRegularDayValues(data, prefix) {
  return REGULAR_DAY_IDS.map((day) => data[`${prefix}_${day}`] || "");
}

const templates = {
  regular: {
    id: "regular",
    name: "Plan Semanal Regular",
    shortName: "Regular",
    accent: "#7da145",
    accentDeep: "#4e632a",
    soft: "#eef5df",
    description:
      "Pega un solo formato de texto y la plataforma coloca el contenido dentro de las 8 páginas reales del modelo semanal tabular.",
    filePrefix: "plan-semanal-regular",
    pageDescriptors: [
      { label: "Página 1", width: 2200, height: 1700, orientation: "landscape" },
      { label: "Página 2", width: 2200, height: 1700, orientation: "landscape" },
      { label: "Página 3", width: 2200, height: 1700, orientation: "landscape" },
      { label: "Página 4", width: 2200, height: 1700, orientation: "landscape" },
      { label: "Página 5", width: 2200, height: 1700, orientation: "landscape" },
      { label: "Página 6", width: 2200, height: 1700, orientation: "landscape" },
      { label: "Página 7", width: 2200, height: 1700, orientation: "landscape" },
      { label: "Página 8", width: 2200, height: 1700, orientation: "landscape" },
    ],
    fields: [
      { id: "encabezado_documento", key: "ENCABEZADO_DOCUMENTO", kind: "line" },
      { id: "semana", key: "SEMANA", kind: "line" },
      { id: "fecha", key: "FECHA", kind: "line" },
      { id: "nombre_maestro", key: "NOMBRE_MAESTRO", kind: "line" },
      { id: "materia", key: "MATERIA", kind: "line" },
      { id: "grado", key: "GRADO", kind: "line" },
      { id: "unidad", key: "UNIDAD", kind: "line" },
      { id: "tema", key: "TEMA", kind: "line" },
      { id: "temas_transversales", key: "TEMAS_TRANSVERSALES", kind: "list", options: REGULAR_TRANSVERSAL_OPTIONS },
      { id: "temas_generadores", key: "TEMAS_GENERADORES", kind: "list", options: REGULAR_GENERATOR_OPTIONS },
      ...makeRegularDayBlockFields("estandares", "ESTANDARES"),
      ...makeRegularDayBlockFields("expectativas", "EXPECTATIVAS"),
      ...makeRegularDayBlockFields("objetivos", "OBJETIVOS"),
      ...makeRegularDayBlockFields("inicio", "INICIO"),
      ...makeRegularDayBlockFields("desarrollo", "DESARROLLO"),
      ...makeRegularDayBlockFields("desarrollo_continuacion", "DESARROLLO_CONTINUACION"),
      ...makeRegularDayBlockFields("cierre", "CIERRE"),
      ...makeRegularDayBlockFields("integracion_otras_materias", "INTEGRACION_OTRAS_MATERIAS"),
      ...makeRegularDayBlockFields("iniciativa_proyecto", "INICIATIVA_PROYECTO_INNOVADOR"),
      ...makeRegularDayBlockFields("evaluaciones", "EVALUACIONES"),
      ...makeRegularDayBlockFields("acomodos", "ACOMODOS"),
      ...makeRegularDayBlockFields("instruccion_diferenciada", "INSTRUCCION_DIFERENCIADA"),
      ...makeRegularDayBlockFields("materiales", "MATERIALES"),
      { id: "reflexion_observaciones", key: "REFLEXION_OBSERVACIONES", kind: "block" },
      { id: "recomendaciones_cambios", key: "RECOMENDACIONES_CAMBIOS", kind: "block" },
      { id: "nota_aclaratoria", key: "NOTA_ACLARATORIA", kind: "block" },
    ],
    blankData: {
      encabezado_documento: "",
      semana: "",
      fecha: "",
      nombre_maestro: "",
      materia: "",
      grado: "",
      unidad: "",
      tema: "",
      temas_transversales: [],
      temas_generadores: [],
      ...makeRegularEmptyDayValues("estandares"),
      ...makeRegularEmptyDayValues("expectativas"),
      ...makeRegularEmptyDayValues("objetivos"),
      ...makeRegularEmptyDayValues("inicio"),
      ...makeRegularEmptyDayValues("desarrollo"),
      ...makeRegularEmptyDayValues("desarrollo_continuacion"),
      ...makeRegularEmptyDayValues("cierre"),
      ...makeRegularEmptyDayValues("integracion_otras_materias"),
      ...makeRegularEmptyDayValues("iniciativa_proyecto"),
      ...makeRegularEmptyDayValues("evaluaciones"),
      ...makeRegularEmptyDayValues("acomodos"),
      ...makeRegularEmptyDayValues("instruccion_diferenciada"),
      ...makeRegularEmptyDayValues("materiales"),
      reflexion_observaciones: "",
      recomendaciones_cambios: "",
      nota_aclaratoria: "",
    },
    exampleData: {
      encabezado_documento: "Ciencias 12 | Física",
      semana: "12.U1.S1",
      fecha: "6 al 10 de abril de 2026",
      nombre_maestro: "Mr. Mercado",
      materia: "Física",
      grado: "Duodécimo",
      unidad: "Unidad 1: Prácticas de ciencias e ingeniería aplicadas al estudio del movimiento",
      tema: "Introducción a la Física y su impacto en la vida cotidiana",
      temas_transversales: [
        "Equidad y respeto entre todos los seres humanos",
        "Promoción de la salud",
        "Educación para la conciencia ambiental y ecológica",
        "Emprendimiento e innovación",
        "Tecnologías de la información y la comunicación",
      ],
      temas_generadores: ["Ética en la vida diaria", "Tecnología en la sociedad", "Conciencia tecnológica"],
      estandares_lunes: "ES.F.IT1.1\nES.F.NI1.2",
      estandares_martes: "ES.F.IT1.1\nES.F.HC1.1",
      estandares_miercoles: "ES.F.IT1.1\nES.F.IT2.1",
      estandares_jueves: "ES.F.IT2.4\nES.F.IT2.5",
      estandares_viernes: "ES.F.IT2.5\nES.F.CC1.3",
      expectativas_lunes:
        "Reconoce situaciones del entorno donde actúan fuerza, movimiento, energía y medición, usando vocabulario científico básico.",
      expectativas_martes:
        "Describe qué es la física, explica su propósito y relaciona aportaciones históricas con problemas reales de la sociedad.",
      expectativas_miercoles:
        "Analiza inventos y descubrimientos científicos, evaluando su impacto social, ético y tecnológico en distintas comunidades.",
      expectativas_jueves:
        "Explica cómo el diseño de prototipos permite ensayar soluciones, recoger evidencia y mejorar una propuesta de forma iterativa.",
      expectativas_viernes:
        "Relaciona carreras, oficios y áreas universitarias con competencias científicas, innovación y servicio a la comunidad.",
      objetivos_lunes:
        "Identificará actividades diarias donde se utilice el conocimiento de la física y justificará su respuesta con ejemplos concretos del hogar, la escuela y la comunidad.",
      objetivos_martes:
        "Definirá el concepto de física, reconocerá aportaciones de físicos destacados y comparará cómo esas ideas transformaron la vida moderna.",
      objetivos_miercoles:
        "Reconocerá el valor de inventos importantes en el campo de la física y analizará cómo promueven bienestar, accesibilidad y calidad de vida.",
      objetivos_jueves:
        "Entenderá cómo los prototipos ayudan a resolver problemas de la vida cotidiana y propondrá mejoras tomando en cuenta funcionalidad y sostenibilidad.",
      objetivos_viernes:
        "Identificará profesiones relacionadas con la física, explicará sus aportes a la sociedad y conectará sus intereses personales con posibles trayectorias académicas.",
      inicio_lunes:
        "El maestro presenta imágenes y objetos cotidianos para activar saberes previos. Luego guía una conversación breve sobre dónde se observa la física durante una rutina diaria.",
      inicio_martes:
        "Se muestran preguntas detonadoras sobre grandes descubrimientos científicos y una línea de tiempo breve para introducir el valor histórico de la física.",
      inicio_miercoles:
        "Se presentan inventos vinculados con la física mediante tarjetas visuales y una dinámica de clasificación para explorar conocimientos previos.",
      inicio_jueves:
        "Se utiliza un video corto sobre ingeniería, reciclaje y solución de problemas para abrir el diálogo sobre diseño de prototipos con propósito social.",
      inicio_viernes:
        "Se exploran profesiones relacionadas con la física mediante tarjetas de carreras, preguntas rápidas y un sondeo de intereses del grupo.",
      desarrollo_lunes:
        "Los estudiantes elaboran una tabla con ejemplos cotidianos donde se observe la física, describen qué sucede en cada caso y comparten hallazgos con un compañero.",
      desarrollo_martes:
        "Después de un video y lectura breve, los estudiantes analizan aportaciones de científicos destacados y construyen una definición grupal de física basada en evidencia.",
      desarrollo_miercoles:
        "En equipos, observan inventos, identifican el principio físico implicado y discuten cómo esos avances promueven equidad, acceso y bienestar en distintas poblaciones.",
      desarrollo_jueves:
        "Los estudiantes examinan el proceso de diseño de ingeniería, revisan ejemplos de prototipos y bosquejan una solución sencilla para una necesidad del entorno escolar.",
      desarrollo_viernes:
        "Investigan profesiones vinculadas con la física, organizan información en una plantilla comparativa y preparan una explicación oral sobre funciones y preparación académica.",
      desarrollo_continuacion_lunes:
        "Amplían la tabla inicial con ilustraciones, comparan respuestas entre equipos y corrigen ideas erróneas a partir de la discusión colectiva.",
      desarrollo_continuacion_martes:
        "Repasan diapositivas y fichas biográficas, identifican aportaciones clave y establecen conexiones entre ciencia, tecnología y desarrollo social.",
      desarrollo_continuacion_miercoles:
        "Profundizan en la reflexión crítica sobre acceso, participación y representación en las ciencias, considerando género, discapacidad y recursos disponibles.",
      desarrollo_continuacion_jueves:
        "Revisan materiales posibles, ajustan el diseño del prototipo y justifican por qué su propuesta sería útil, segura y responsable con el ambiente.",
      desarrollo_continuacion_viernes:
        "Buscan y organizan información sobre una carrera seleccionada, destacando habilidades, estudios requeridos y ejemplos de impacto profesional.",
      cierre_lunes:
        "Escriben una reflexión corta sobre artefactos del hogar donde identifican principios físicos y comparten un ejemplo significativo frente al grupo.",
      cierre_martes:
        "Preparan una ficha breve en inglés o español sobre un físico y sus aportaciones, resaltando una idea que aún influye en la actualidad.",
      cierre_miercoles:
        "Seleccionan un invento y proponen un rediseño para el presente o el futuro, explicando cómo mejoraría su uso para más personas.",
      cierre_jueves:
        "Presentan el bosquejo de su prototipo, reciben retroalimentación del grupo y escriben una mejora puntual para la próxima revisión.",
      cierre_viernes:
        "Redactan una reflexión final sobre el valor de las carreras estudiadas y cómo la física puede servir para innovar y atender necesidades sociales.",
      integracion_otras_materias_lunes: "Matemáticas\nmedición y datos",
      integracion_otras_materias_martes: "Historia e Inglés\nbiografías científicas",
      integracion_otras_materias_miercoles: "Arte y Estudios Sociales\nimpacto de inventos",
      integracion_otras_materias_jueves: "Arte y Tecnología\ndiseño de prototipo",
      integracion_otras_materias_viernes: "Español y Consejería\nexploración vocacional",
      iniciativa_proyecto_lunes: "Inicio de bitácora\ncientífica semanal",
      iniciativa_proyecto_martes: "Galería de científicos\nque cambiaron el mundo",
      iniciativa_proyecto_miercoles: "Muro de inventos\ncon impacto social",
      iniciativa_proyecto_jueves: "Bosquejo de prototipo\npara la escuela",
      iniciativa_proyecto_viernes: "Perfil vocacional\ncientífico personal",
      evaluaciones_lunes: "☒ Diagnóstica\n☐ Formativa\n☐ Sumativa\nLista de cotejo inicial",
      evaluaciones_martes: "☐ Diagnóstica\n☒ Formativa\n☐ Sumativa\nDiscusión y ficha breve",
      evaluaciones_miercoles: "☐ Diagnóstica\n☒ Formativa\n☐ Sumativa\nAnálisis en equipo",
      evaluaciones_jueves: "☐ Diagnóstica\n☒ Formativa\n☐ Sumativa\nBosquejo y justificación",
      evaluaciones_viernes: "☐ Diagnóstica\n☒ Formativa\n☐ Sumativa\nReflexión y exposición",
      acomodos_lunes: "☒ Educación Especial\n☒ 504\nApoyo visual y lectura guiada",
      acomodos_martes: "☒ Educación Especial\n☒ Aprendices de Español e Inmigrantes\nVocabulario con imágenes",
      acomodos_miercoles: "☒ Educación Especial\n☒ Dotados\nOpciones de extensión",
      acomodos_jueves: "☒ 504\n☒ Dotados\nTiempo y reto adicional",
      acomodos_viernes: "☒ Educación Especial\n☒ Aprendices de Español e Inmigrantes\nAndamiaje verbal",
      instruccion_diferenciada_lunes: "Modelos visuales, ejemplo resuelto y apoyo en parejas para clasificar situaciones del entorno.",
      instruccion_diferenciada_martes: "Tarjetas con vocabulario clave, lectura segmentada y opción de respuesta oral o escrita.",
      instruccion_diferenciada_miercoles: "Estaciones con niveles de complejidad, guía corta para apoyo y reto comparativo para estudiantes avanzados.",
      instruccion_diferenciada_jueves: "Plantilla de diseño, banco de materiales sugeridos y preguntas guía para justificar mejoras.",
      instruccion_diferenciada_viernes: "Organizador gráfico, lista de carreras sugeridas y acompañamiento individual para la reflexión final.",
      materiales_lunes: "1. tableta o computadora\n2. proyector\n3. pizarra o tablero\n4. imágenes cotidianas\n5. libreta científica",
      materiales_martes: "1. presentación digital\n2. biografías breves\n3. proyector\n4. hoja de trabajo\n5. marcador y cartulina",
      materiales_miercoles: "1. tableta o computadora\n2. tarjetas de inventos\n3. materiales de arte\n4. cartulina\n5. cinta adhesiva",
      materiales_jueves: "1. video corto\n2. proyector\n3. materiales reciclados\n4. hoja de diseño\n5. libro de texto",
      materiales_viernes: "1. presentación digital\n2. fichas de carreras\n3. proyector\n4. organizador gráfico\n5. acceso a internet",
      reflexion_observaciones:
        "• La mayoría del grupo logró conectar conceptos de física con situaciones reales y mostró disposición para discutir ejemplos del entorno.\n• Las tareas con apoyo visual y conversación estructurada aumentaron la participación, especialmente en estudiantes que inicialmente se mostraban inseguros.\n• El trabajo sobre inventos y prototipos generó preguntas de mayor profundidad y permitió observar liderazgo, creatividad y colaboración.\n• Conviene seguir fortaleciendo el uso de vocabulario científico preciso al explicar procesos y justificar respuestas.",
      recomendaciones_cambios:
        "Para la próxima implementación se recomienda añadir una mini demostración práctica el lunes, extender el tiempo de análisis del miércoles y ofrecer una rúbrica simplificada para el bosquejo del prototipo del jueves. También sería útil reservar más minutos para el cierre reflexivo del viernes y para la retroalimentación entre pares.",
      nota_aclaratoria:
        "Nota aclaratoria: El uso de términos en masculino o femenino incluye a todas las personas para fines de redacción general del documento.",
    },
  },
  extended: {
    id: "extended",
    name: "Planificación Semanal Extendida",
    shortName: "Extendida",
    accent: "#85705e",
    accentDeep: "#56473b",
    soft: "#f3ece4",
    description:
      "Pega un solo formato de texto y la plataforma distribuye el contenido dentro del modelo semanal extendido completo de 5 páginas.",
    filePrefix: "planificacion-semanal-extendida",
    pageDescriptors: [
      { label: "Página 1", width: 2200, height: 1700, orientation: "landscape" },
      { label: "Página 2", width: 2200, height: 1700, orientation: "landscape" },
      { label: "Página 3", width: 2200, height: 1700, orientation: "landscape" },
      { label: "Página 4", width: 2200, height: 1700, orientation: "landscape" },
      { label: "Página 5", width: 2200, height: 1700, orientation: "landscape" },
    ],
    fields: [
      { id: "nombre", key: "NOMBRE", kind: "line" },
      { id: "escuela", key: "ESCUELA", kind: "line" },
      { id: "materia", key: "MATERIA", kind: "line" },
      { id: "grados", key: "GRADOS", kind: "line" },
      { id: "semana", key: "SEMANA", kind: "line" },
      { id: "tema_ciclo", key: "TEMA_CICLO", kind: "line" },
      { id: "ambiente", key: "AMBIENTE", kind: "line" },
      { id: "unidad_tematica", key: "UNIDAD_TEMATICA", kind: "line" },
      { id: "portales_adolescente", key: "PORTALES_ADOLESCENTE", kind: "list", options: PORTAL_OPTIONS },
      { id: "metas_joven", key: "METAS_JOVEN", kind: "list", options: GOAL_OPTIONS },
      { id: "metas_otro", key: "METAS_OTRO", kind: "line" },
      { id: "estandares", key: "ESTANDARES", kind: "block" },
      { id: "expectativas_indicadores", key: "EXPECTATIVAS_INDICADORES", kind: "block" },
      { id: "idea_grande", key: "IDEA_GRANDE", kind: "block" },
      { id: "objetivos", key: "OBJETIVOS", kind: "block" },
      { id: "taxonomia_nivel", key: "TAXONOMIA_NIVEL", kind: "block" },
      { id: "materiales_guia", key: "MATERIALES_GUIA", kind: "block" },
      { id: "materiales_estudiante", key: "MATERIALES_ESTUDIANTE", kind: "block" },
      { id: "apoyo_diferenciacion", key: "APOYO_DIFERENCIACION", kind: "block" },
      { id: "actividades_grupo", key: "ACTIVIDADES_GRUPO", kind: "block" },
      { id: "retos_adicionales", key: "RETOS_ADICIONALES", kind: "block" },
      { id: "primer_periodo_dia1", key: "PRIMER_PERIODO_DIA1", kind: "block" },
      { id: "primer_periodo_dia2", key: "PRIMER_PERIODO_DIA2", kind: "block" },
      { id: "segundo_periodo_dia1", key: "SEGUNDO_PERIODO_DIA1", kind: "block" },
      { id: "segundo_periodo_dia2", key: "SEGUNDO_PERIODO_DIA2", kind: "block" },
      { id: "tercer_periodo_dia23", key: "TERCER_PERIODO_DIA23", kind: "block" },
      { id: "acomodos_razonables", key: "ACOMODOS_RAZONABLES", kind: "list", options: ACCOMMODATION_OPTIONS },
      { id: "acomodos_otros", key: "ACOMODOS_OTROS", kind: "line" },
      { id: "escuelas_mejoramiento", key: "ESCUELAS_MEJORAMIENTO", kind: "line" },
      { id: "modos_dia1", key: "MODOS_DIA1", kind: "list", options: INSTRUCTION_OPTIONS },
      { id: "modos_dia2", key: "MODOS_DIA2", kind: "list", options: INSTRUCTION_OPTIONS },
      { id: "modos_dia3", key: "MODOS_DIA3", kind: "list", options: INSTRUCTION_OPTIONS },
      { id: "estrategias_ensenanza", key: "ESTRATEGIAS_ENSENANZA", kind: "list", options: STRATEGY_OPTIONS },
      { id: "estrategias_otro", key: "ESTRATEGIAS_OTRO", kind: "line" },
      { id: "trabajos_seguimiento", key: "TRABAJOS_SEGUIMIENTO", kind: "list", options: FOLLOW_UP_OPTIONS },
      { id: "trabajos_otro", key: "TRABAJOS_OTRO", kind: "line" },
      { id: "reflexion_lunes", key: "REFLEXION_LUNES", kind: "block" },
      { id: "reflexion_martes", key: "REFLEXION_MARTES", kind: "block" },
      { id: "reflexion_miercoles", key: "REFLEXION_MIERCOLES", kind: "block" },
      { id: "reflexion_jueves", key: "REFLEXION_JUEVES", kind: "block" },
      { id: "reflexion_viernes", key: "REFLEXION_VIERNES", kind: "block" },
    ],
    blankData: {
      nombre: "",
      escuela: "",
      materia: "",
      grados: "",
      semana: "",
      tema_ciclo: "",
      ambiente: "",
      unidad_tematica: "",
      portales_adolescente: [],
      metas_joven: [],
      metas_otro: "",
      estandares: "",
      expectativas_indicadores: "",
      idea_grande: "",
      objetivos: "",
      taxonomia_nivel: "",
      materiales_guia: "",
      materiales_estudiante: "",
      apoyo_diferenciacion: "",
      actividades_grupo: "",
      retos_adicionales: "",
      primer_periodo_dia1: "",
      primer_periodo_dia2: "",
      segundo_periodo_dia1: "",
      segundo_periodo_dia2: "",
      tercer_periodo_dia23: "",
      acomodos_razonables: [],
      acomodos_otros: "",
      escuelas_mejoramiento: "",
      modos_dia1: [],
      modos_dia2: [],
      modos_dia3: [],
      estrategias_ensenanza: [],
      estrategias_otro: "",
      trabajos_seguimiento: [],
      trabajos_otro: "",
      reflexion_lunes: "",
      reflexion_martes: "",
      reflexion_miercoles: "",
      reflexion_jueves: "",
      reflexion_viernes: "",
    },
    exampleData: {
      nombre: "Mr. Mercado",
      escuela: "Comunidad Secundaria Integrada",
      materia: "Taller de Ciencias",
      grados: "9-10",
      semana: "6 al 10 de abril de 2026",
      tema_ciclo: "Indagación, autonomía y trabajo con propósito",
      ambiente: "Laboratorio Montessori de proyectos y experimentación",
      unidad_tematica: "Energía, movimiento y resolución de problemas",
      portales_adolescente: ["Conexión profunda", "Creatividad", "Iniciación", "Propósito y significado", "Gozo"],
      metas_joven: ["Comunidad", "Aprendizaje", "Respeto", "Trabajo arduo"],
      metas_otro: "Colaboración efectiva y responsabilidad con el ambiente",
      estandares:
        "Aplicar prácticas de investigación para observar fenómenos, registrar evidencia y construir explicaciones con apoyo de datos.\nRelacionar variables, medición y análisis con la interpretación de eventos físicos presentes en el entorno escolar y comunitario.",
      expectativas_indicadores:
        "Relaciona observaciones con principios físicos básicos, comunica hallazgos con lenguaje científico y revisa su trabajo tras recibir retroalimentación.\nParticipa activamente en discusiones académicas, argumenta con evidencia y propone mejoras a partir de errores detectados durante el proceso.",
      idea_grande:
        "Los estudiantes construyen comprensión profunda cuando experimentan, analizan y refinan sus ideas a través de ciclos de trabajo guiado.\nLa investigación científica cobra sentido cuando se conecta con decisiones responsables, colaboración y solución de problemas reales.",
      objetivos:
        "1. Diseñar una prueba simple para explorar movimiento, fuerza y fricción en un contexto cercano.\n2. Explicar resultados usando evidencia observada, vocabulario científico y comparaciones entre intentos.\n3. Ajustar estrategias de trabajo tras la discusión grupal y justificar cambios en el diseño del experimento.\n4. Comunicar hallazgos de manera clara, respetuosa y organizada.",
      taxonomia_nivel: "Aplicación, análisis y creación con transferencia a contextos reales.",
      materiales_guia:
        "Tarjetas de observación, cronómetro, cinta adhesiva, rampas, carros pequeños, guía de preguntas, rúbrica breve, proyección de ejemplos y tabla comparativa de resultados.",
      materiales_estudiante:
        "Cuaderno científico, lápiz, tablas de datos, calculadora básica, cinta métrica, hojas de reflexión y materiales de estación para montaje y ajuste del experimento.",
      apoyo_diferenciacion:
        "Modelar el procedimiento paso a paso, ofrecer ejemplos visuales, ajustar la carga de escritura según necesidad, proveer parejas de apoyo y permitir respuestas orales cuando sea pertinente. Para estudiantes avanzados, incluir una variable adicional y espacio para hipótesis comparativas.",
      actividades_grupo:
        "Trabajo por estaciones para explorar velocidad, fricción y cambios en trayectorias con conversación estructurada entre pares. Cada estación incluye observación, medición, comparación de resultados, diálogo guiado y registro de evidencia en una bitácora científica compartida.",
      retos_adicionales:
        "Invitar a los estudiantes listos a comparar resultados entre estaciones, formular hipótesis nuevas, representar datos en una tabla comparativa y proponer cambios al diseño experimental que puedan aumentar precisión, seguridad o eficiencia.",
      primer_periodo_dia1:
        "Presentación del reto, normas del ambiente y demostración breve del montaje. Los estudiantes observan, hacen predicciones iniciales y registran qué creen que ocurrirá cuando cambie una variable.",
      primer_periodo_dia2:
        "Registro de observaciones iniciales, conversación guiada sobre variables y construcción de un vocabulario base para describir movimiento, fuerza, trayectoria y fricción.",
      segundo_periodo_dia1:
        "Seguimiento del experimento con ajustes propuestos por los equipos. Se comparan intentos, se corrigen procedimientos y se documentan razones para cada modificación.",
      segundo_periodo_dia2:
        "Comparación de resultados, discusión de patrones observados y preparación de una explicación corta basada en evidencia recogida durante las estaciones.",
      tercer_periodo_dia23:
        "Avalúo por desempeño, reflexión individual, autoevaluación breve y cierre con retroalimentación del grupo sobre qué funcionó, qué se ajustó y qué se aprendió del proceso.",
      acomodos_razonables: ["Educación especial", "Aprendices de español o inmigrantes", "504"],
      acomodos_otros: "Apoyo visual, tiempo adicional, agrupación flexible y organizadores gráficos.",
      escuelas_mejoramiento: "Seguimiento semanal con metas concretas, evidencia de progreso, monitoreo de participación y revisión de estrategias de apoyo académico.",
      modos_dia1: [
        "Dirigida por el maestro",
        "Grupo dirigido por el maestro",
        "Práctica guiada",
        "Respuesta activa del estudiante",
      ],
      modos_dia2: [
        "Grupo dirigido por el maestro",
        "Grupo(s) dirigido(s) por el estudiante",
        "Práctica guiada",
        "Actividad de comprobación del aprendizaje",
      ],
      modos_dia3: [
        "Práctica individual",
        "Respuesta activa del estudiante",
        "Actividad de comprobación del aprendizaje",
      ],
      estrategias_ensenanza: [
        "Presentación",
        "Mini lección",
        "Discusión grupal",
        "Aprendizaje Basado en Problemas",
        "Aprendizaje cooperativo",
      ],
      estrategias_otro: "Conferencia corta por equipo con retroalimentación inmediata",
      trabajos_seguimiento: [
        "Grupo pequeño",
        "Integración de la tecnología",
        "Centros / estaciones",
        "Material concreto",
        "Investigación",
      ],
      trabajos_otro: "Bitácora individual con meta semanal",
      reflexion_lunes:
        "El grupo mostró curiosidad desde el inicio y respondió bien al planteamiento del reto. Será importante mantener el modelaje visual para asegurar que todos registren datos con precisión.",
      reflexion_martes:
        "La conversación guiada fortaleció el vocabulario científico y ayudó a que más estudiantes justificaran sus observaciones. Algunos equipos todavía necesitan apoyo para distinguir variable manipulada y variable observada.",
      reflexion_miercoles:
        "Se observó mayor independencia en las estaciones y mejor distribución de roles. La evidencia escrita mejoró cuando se ofrecieron preguntas cortas y ejemplos visibles en el salón.",
      reflexion_jueves:
        "La comparación de resultados permitió discusiones más profundas y participación balanceada. Conviene insistir en que toda conclusión incluya dato observado, explicación y posible ajuste.",
      reflexion_viernes:
        "El cierre reflejó avance en análisis, colaboración y autonomía. El ejemplo confirma que el formato extendido puede documentar una semana completa con suficiente detalle pedagógico y seguimiento real.",
    },
  },
};

const templateSelector = document.querySelector("#template-selector");
const editorTitle = document.querySelector("#editor-title");
const editorDescription = document.querySelector("#editor-description");
const previewTitle = document.querySelector("#preview-title");
const previewMeta = document.querySelector("#preview-meta");
const previewPages = document.querySelector("#preview-pages");
const input = document.querySelector("#plan-input");
const statusMessage = document.querySelector("#status-message");
const copyButton = document.querySelector("#copy-template");
const resetButton = document.querySelector("#reset-template");
const clearAllButton = document.querySelector("#clear-all");
const copyChatGptButton = document.querySelector("#copy-chatgpt-prompt");
const copyChatGptTemplateButton = document.querySelector("#copy-chatgpt-template");
const chatGptInstructions = document.querySelector("#chatgpt-instructions");
const downloadButton = document.querySelector("#download-pdf");
const downloadWordButton = document.querySelector("#download-word");

const state = {
  templateId: "regular",
  pageCanvases: [],
};

let renderTimer = null;

function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}

function getTemplate() {
  return templates[state.templateId];
}

function setStatus(message) {
  statusMessage.textContent = message;
}

function updateTheme(template) {
  document.documentElement.style.setProperty("--accent", template.accent);
  document.documentElement.style.setProperty("--accent-deep", template.accentDeep);
  document.documentElement.style.setProperty("--accent-soft", template.soft);
}

function normalizeKey(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "_");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function makeFileName(prefix, reference) {
  const suffix = slugify(reference) || "documento";
  return `${prefix}-${suffix}.pdf`;
}

function getSchemaMaps(template) {
  const byKey = {};
  template.fields.forEach((field) => {
    byKey[normalizeKey(field.key)] = field;
  });
  return byKey;
}

function serializeListValue(values) {
  return (values || []).join(" | ");
}

function serializeData(template, data) {
  const lines = [
    `# Formato base del modelo ${template.name}`,
    "# Campos cortos: CLAVE: valor",
    "# Listas: usa | entre opciones",
    "# Campos largos: [CAMPO] ... [/CAMPO]",
    "",
  ];

  template.fields.forEach((field) => {
    if (field.kind === "line") {
      lines.push(`${field.key}: ${data[field.id] || ""}`);
      return;
    }

    if (field.kind === "list") {
      lines.push(`${field.key}: ${serializeListValue(data[field.id])}`);
      return;
    }

    lines.push(`[${field.key}]`);
    if (data[field.id]) {
      lines.push(String(data[field.id]));
    }
    lines.push(`[/${field.key}]`);
    lines.push("");
  });

  const listFields = template.fields.filter((field) => field.kind === "list" && field.options?.length);
  if (listFields.length) {
    lines.push("# Opciones disponibles");
    listFields.forEach((field) => {
      lines.push(`# ${field.key}: ${field.options.join(" | ")}`);
    });
  }

  return lines.join("\n").trimEnd() + "\n";
}

function parseListValue(value) {
  return String(value || "")
    .split(/\s*\|\s*|\s*,\s*/)
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function parseTemplateText(template, text) {
  const data = cloneData(template.blankData);
  const lines = String(text || "").replace(/\r\n/g, "\n").split("\n");
  const fieldMap = getSchemaMaps(template);
  let activeBlock = null;
  let buffer = [];

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      if (activeBlock && !trimmed) {
        buffer.push("");
      }
      continue;
    }

    if (trimmed.startsWith("[/") && trimmed.endsWith("]")) {
      const closingKey = normalizeKey(trimmed.slice(2, -1));
      if (activeBlock === closingKey) {
        const field = fieldMap[activeBlock];
        if (field) {
          data[field.id] = buffer.join("\n").trim();
        }
      }
      activeBlock = null;
      buffer = [];
      continue;
    }

    if (activeBlock) {
      buffer.push(line);
      continue;
    }

    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      activeBlock = normalizeKey(trimmed.slice(1, -1));
      buffer = [];
      continue;
    }

    const separatorIndex = line.indexOf(":");
    if (separatorIndex === -1) {
      continue;
    }

    const rawKey = line.slice(0, separatorIndex);
    const rawValue = line.slice(separatorIndex + 1).trim();
    const field = fieldMap[normalizeKey(rawKey)];
    if (!field) {
      continue;
    }

    if (field.kind === "list") {
      data[field.id] = parseListValue(rawValue);
      continue;
    }

    data[field.id] = rawValue;
  }

  return data;
}

function getBlankTemplate(template) {
  return serializeData(template, template.blankData);
}

function getExampleTemplate(template) {
  return serializeData(template, template.exampleData);
}

function getCurrentData() {
  return parseTemplateText(getTemplate(), input.value);
}

function renderTemplateSelector() {
  templateSelector.innerHTML = "";

  Object.values(templates).forEach((template) => {
    const card = document.createElement("div");
    card.className = `template-card${template.id === state.templateId ? " is-active" : ""}`;

    const header = document.createElement("div");
    header.className = "template-card-header";
    header.innerHTML = `
      <span class="template-chip">${template.shortName}</span>
      <strong>${template.name}</strong>
      <p>${template.description}</p>
    `;

    const actions = document.createElement("div");
    actions.className = "template-actions";

    const selectButton = document.createElement("button");
    selectButton.type = "button";
    selectButton.textContent = "Seleccionar";
    selectButton.addEventListener("click", () => switchTemplate(template.id));

    const exampleButton = document.createElement("button");
    exampleButton.type = "button";
    exampleButton.textContent = "Ejemplo completo";
    exampleButton.addEventListener("click", () => loadExampleForTemplate(template.id));

    actions.append(selectButton, exampleButton);
    card.append(header, actions);
    templateSelector.appendChild(card);
  });
}

function createCanvasCard(descriptor) {
  const card = document.createElement("div");
  card.className = "page-card";

  const label = document.createElement("span");
  label.textContent = descriptor.label;

  const canvas = document.createElement("canvas");
  canvas.width = descriptor.width;
  canvas.height = descriptor.height;
  canvas.className = `plan-canvas ${descriptor.orientation}`;

  card.append(label, canvas);
  previewPages.appendChild(card);
  return canvas;
}

function ensureCanvases() {
  const template = getTemplate();
  previewPages.innerHTML = "";
  state.pageCanvases = template.pageDescriptors.map((descriptor) => createCanvasCard(descriptor));
}

function applyTemplateText(value) {
  input.value = value;
  renderPreview();
}

function loadExampleForTemplate(templateId) {
  if (state.templateId !== templateId) {
    state.templateId = templateId;
    updateTheme(getTemplate());
    renderTemplateSelector();
    ensureCanvases();
  }

  const template = getTemplate();
  editorTitle.textContent = template.name;
  editorDescription.textContent = template.description;
  previewTitle.textContent = template.name;
  previewMeta.textContent = `${template.pageDescriptors.length} página(s) en vista previa.`;
  applyTemplateText(getExampleTemplate(template));
  updateChatGptInstructions();
  setStatus(`Ejemplo completo cargado para ${template.name}.`);
}

function getChatGptPrompt(template) {
  const modelHint =
    template.id === "regular"
      ? "Este formato corresponde a un plan semanal regular de 8 páginas."
      : "Este formato corresponde a una planificación semanal extendida completa de 5 páginas.";

  return [
    "Antes de pegar este prompt en ChatGPT, escribe primero solo la información básica que quieres que use para completar el plan.",
    "Incluye únicamente: materia, tema, unidad, grado, nombre del maestro y semana.",
    "",
    "Luego indícale: sigue la estructura exacta del formato.",
    "",
    "Quiero que completes este formato EXACTAMENTE como está escrito.",
    modelHint,
    "Reglas:",
    "1. Responde solo con el formato completado.",
    "2. No cambies los nombres de las claves ni de los bloques.",
    "3. No elimines ninguna parte, aunque alguna quede vacía.",
    "4. Mantén todo el contenido en español.",
    "5. En las listas, usa | entre cada opción seleccionada.",
    "6. En los bloques largos, conserva párrafos y saltos de línea.",
    "7. No añadas explicaciones, títulos extra ni Markdown.",
    "",
    "Completa este formato:",
    "",
    getBlankTemplate(template).trimEnd(),
  ].join("\n");
}

function updateChatGptInstructions() {
  chatGptInstructions.textContent = getChatGptPrompt(getTemplate());
}

function switchTemplate(templateId) {
  state.templateId = templateId;
  const template = getTemplate();
  updateTheme(template);
  renderTemplateSelector();
  ensureCanvases();
  editorTitle.textContent = template.name;
  editorDescription.textContent = template.description;
  previewTitle.textContent = template.name;
  previewMeta.textContent = `${template.pageDescriptors.length} página(s) en vista previa.`;
  applyTemplateText(getBlankTemplate(template));
  updateChatGptInstructions();
  setStatus(`Formato base de ${template.name} listo.`);
}

function scheduleRender() {
  clearTimeout(renderTimer);
  renderTimer = window.setTimeout(() => {
    renderPreview();
    setStatus("Documento actualizado.");
  }, 160);
}

function setFont(ctx, size, weight = "400") {
  ctx.font = `${weight} ${size}px Georgia, "Times New Roman", serif`;
}

function drawBorderRect(ctx, x, y, width, height, fill = "#ffffff", stroke = "#313131", lineWidth = 2) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, width, height);
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = stroke;
  ctx.strokeRect(x, y, width, height);
}

function breakLongWord(ctx, word, maxWidth) {
  const parts = [];
  let current = "";

  for (const character of word) {
    const candidate = current + character;
    if (ctx.measureText(candidate).width <= maxWidth || current.length === 0) {
      current = candidate;
      continue;
    }
    parts.push(current);
    current = character;
  }

  if (current) {
    parts.push(current);
  }

  return parts;
}

function wrapText(ctx, text, maxWidth) {
  const lines = [];
  String(text || "")
    .split("\n")
    .forEach((paragraph, paragraphIndex, source) => {
      const trimmed = paragraph.trim();
      if (!trimmed) {
        if (paragraphIndex < source.length - 1) {
          lines.push("");
        }
        return;
      }

      let currentLine = "";
      trimmed.split(/\s+/).forEach((word) => {
        const candidate = currentLine ? `${currentLine} ${word}` : word;
        if (ctx.measureText(candidate).width <= maxWidth) {
          currentLine = candidate;
          return;
        }

        if (currentLine) {
          lines.push(currentLine);
          currentLine = "";
        }

        if (ctx.measureText(word).width <= maxWidth) {
          currentLine = word;
          return;
        }

        const parts = breakLongWord(ctx, word, maxWidth);
        parts.slice(0, -1).forEach((part) => lines.push(part));
        currentLine = parts.at(-1) || "";
      });

      if (currentLine) {
        lines.push(currentLine);
      }

      if (paragraphIndex < source.length - 1) {
        lines.push("");
      }
    });

  return lines.length ? lines : [""];
}

function fitText(ctx, text, width, height, options = {}) {
  const {
    maxFont = 28,
    minFont = 16,
    lineRatio = 1.2,
    weight = "600",
  } = options;

  for (let fontSize = maxFont; fontSize >= minFont; fontSize -= 1) {
    setFont(ctx, fontSize, weight);
    const lines = wrapText(ctx, text, width);
    const lineHeight = fontSize * lineRatio;
    if (lines.length * lineHeight <= height) {
      return { fontSize, lineHeight, lines };
    }
  }

  setFont(ctx, minFont, weight);
  return {
    fontSize: minFont,
    lineHeight: minFont * lineRatio,
    lines: wrapText(ctx, text, width),
  };
}

function drawWrappedText(ctx, text, x, y, width, height, options = {}) {
  const {
    padding = 16,
    maxFont = 28,
    minFont = 16,
    weight = "600",
    align = "left",
    vertical = "top",
    color = "#111111",
    lineRatio = 1.2,
  } = options;

  const isHeavyLabel = weight === "700" || weight === "800";
  const rawText = String(text || "").trim();
  let maxBoost = 3;
  let minBoost = 2;

  if (!isHeavyLabel) {
    if (rawText.length > 120 || height < 160 || width < 260) {
      maxBoost = 1;
      minBoost = 0;
    }

    if (rawText.length > 220 || height < 120 || width < 220) {
      maxBoost = 0;
      minBoost = -1;
    }

    if (rawText.length > 360 || height < 90) {
      maxBoost = -1;
      minBoost = -2;
    }
  }

  const resolvedMaxFont = isHeavyLabel ? maxFont : Math.max(minFont, maxFont + maxBoost);
  const resolvedMinFont = isHeavyLabel ? minFont : Math.max(10, minFont + minBoost);

  const boxWidth = Math.max(20, width - padding * 2);
  const boxHeight = Math.max(20, height - padding * 2);
  const fitted = fitText(ctx, text, boxWidth, boxHeight, {
    maxFont: resolvedMaxFont,
    minFont: resolvedMinFont,
    weight,
    lineRatio,
  });

  setFont(ctx, fitted.fontSize, weight);
  ctx.fillStyle = color;
  ctx.textBaseline = "top";
  ctx.textAlign = align;

  const totalHeight = fitted.lines.length * fitted.lineHeight;
  let drawY = y + padding;
  if (vertical === "middle") {
    drawY = y + (height - totalHeight) / 2;
  } else if (vertical === "bottom") {
    drawY = y + height - totalHeight - padding;
  }

  let drawX = x + padding;
  if (align === "center") {
    drawX = x + width / 2;
  } else if (align === "right") {
    drawX = x + width - padding;
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(x + 1, y + 1, Math.max(0, width - 2), Math.max(0, height - 2));
  ctx.clip();
  fitted.lines.forEach((line, index) => {
    ctx.fillText(line, drawX, drawY + index * fitted.lineHeight);
  });
  ctx.restore();
}

function drawInlineLabelValue(ctx, label, value, x, y, width, height, options = {}) {
  const { labelFont = 28, valueFont = 25, fill = "#ffffff", stroke = "#313131" } = options;
  drawBorderRect(ctx, x, y, width, height, fill, stroke);
  setFont(ctx, labelFont, "700");
  ctx.fillStyle = "#111111";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  const labelX = x + 16;
  const centerY = y + height / 2;
  ctx.fillText(label, labelX, centerY);
  const labelWidth = ctx.measureText(label).width;
  drawWrappedText(ctx, value, labelX + labelWidth + 14, y + 4, width - labelWidth - 42, height - 8, {
    maxFont: valueFont,
    minFont: Math.max(17, valueFont - 4),
    padding: 0,
    vertical: "middle",
  });
}

function drawSectionBox(ctx, title, text, x, y, width, height, options = {}) {
  const {
    titleHeight = 52,
    titleFill = "#e8efdc",
    bodyFill = "#ffffff",
    titleFont = 26,
    bodyMaxFont = 25,
    bodyMinFont = 18,
    bodyTopGap = 12,
  } = options;

  drawBorderRect(ctx, x, y, width, height, bodyFill);
  drawBorderRect(ctx, x, y, width, titleHeight, titleFill);
  drawWrappedText(ctx, title, x, y, width, titleHeight, {
    maxFont: titleFont,
    minFont: Math.max(18, titleFont - 4),
    weight: "700",
    vertical: "middle",
    padding: 16,
  });
  drawWrappedText(ctx, text, x, y + titleHeight + bodyTopGap, width, height - titleHeight - bodyTopGap, {
    maxFont: bodyMaxFont,
    minFont: bodyMinFont,
    padding: 16,
  });
}

function formatChecklist(options, selected, extra = "") {
  const current = selected || [];
  const known = new Set(options);
  const selectedSet = new Set(current);
  const tokens = options.map((option) => `${selectedSet.has(option) ? "☑" : "☐"} ${option}`);
  current
    .filter((option) => !known.has(option))
    .forEach((option) => tokens.push(`☑ ${option}`));
  if (extra) {
    tokens.push(`☑ ${extra}`);
  }
  return tokens.join("   ");
}

function formatSelectedList(selected, extra = "") {
  const entries = [...(selected || [])];
  if (extra) {
    entries.push(extra);
  }
  return entries.length ? entries.map((entry) => `• ${entry}`).join("\n") : "• ";
}

function drawRegularHeader(ctx, data, width, accentDeep) {
  const heading = data.encabezado_documento || data.materia || "";
  const title = heading
    ? `${heading} | Plan semanal del maestro regular`
    : "Plan semanal del maestro regular";
  const weekValue = String(data.semana || "").trim();
  const weekLabel = weekValue
    ? /^semana\b/i.test(weekValue)
      ? weekValue
      : `Semana ${weekValue}`
    : "Semana";
  drawWrappedText(ctx, title, 0, 60, width, 56, {
    maxFont: 42,
    minFont: 34,
    weight: "700",
    align: "center",
    padding: 0,
    color: "#1b1b1b",
  });
  drawWrappedText(ctx, weekLabel, 120, 134, width - 240, 28, {
    maxFont: 24,
    minFont: 22,
    weight: "700",
    padding: 0,
    color: accentDeep,
  });
}

function drawRegularFooterNote(ctx, data, margin, y, width) {
  return;
}

function drawRegularWeekHeader(ctx, margin, y, tableWidth, labelCol, headerHeight, accent) {
  const dayWidth = (tableWidth - labelCol) / 5;

  drawBorderRect(ctx, margin, y, labelCol, headerHeight, accent, "#80826a");
  drawWrappedText(ctx, "Elementos", margin, y, labelCol, headerHeight, {
    maxFont: 28,
    minFont: 24,
    weight: "700",
    align: "center",
    vertical: "middle",
    color: "#ffffff",
  });

  DAY_NAMES.forEach((day, index) => {
    const x = margin + labelCol + dayWidth * index;
    drawBorderRect(ctx, x, y, dayWidth, headerHeight, accent, "#80826a");
    drawWrappedText(ctx, day.toLowerCase(), x, y, dayWidth, headerHeight, {
      maxFont: 26,
      minFont: 22,
      weight: "700",
      align: "center",
      vertical: "middle",
      color: "#ffffff",
    });
  });

  return dayWidth;
}

function drawRegularSingleRowPage(canvas, data, sectionLabel, prefix, options = {}) {
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const accent = templates.regular.accent;
  const accentDeep = templates.regular.accentDeep;
  const margin = 90;
  const tableWidth = width - margin * 2;
  const labelCol = options.labelCol || 340;
  const headerHeight = 60;
  const rowHeight = options.rowHeight || 1120;
  const topY = options.topY || 220;
  const dayWidth = (tableWidth - labelCol) / 5;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  drawRegularHeader(ctx, data, width, accentDeep);

  ctx.strokeStyle = "#d4d0c5";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(margin, 178);
  ctx.lineTo(width - margin, 178);
  ctx.stroke();

  drawRegularWeekHeader(ctx, margin, topY, tableWidth, labelCol, headerHeight, accent);

  drawBorderRect(ctx, margin, topY + headerHeight, labelCol, rowHeight, "#eef3e0", "#80826a");
  drawWrappedText(ctx, sectionLabel, margin, topY + headerHeight, labelCol, rowHeight, {
    maxFont: options.labelMaxFont || 26,
    minFont: options.labelMinFont || 18,
    weight: "700",
    align: "center",
    vertical: "middle",
  });

  getRegularDayValues(data, prefix).forEach((value, index) => {
    const x = margin + labelCol + dayWidth * index;
    drawBorderRect(ctx, x, topY + headerHeight, dayWidth, rowHeight, "#ffffff", "#80826a");
    drawWrappedText(ctx, value, x, topY + headerHeight, dayWidth, rowHeight, {
      maxFont: options.cellMaxFont || 20,
      minFont: options.cellMinFont || 14,
      padding: 14,
    });
  });

  drawRegularFooterNote(ctx, data, margin, topY + headerHeight + rowHeight + 24, tableWidth);
}

function drawRegularPageOne(canvas, data) {
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const accent = templates.regular.accent;
  const accentDeep = templates.regular.accentDeep;
  const margin = 90;
  const tableWidth = width - margin * 2;

  ctx.clearRect(0, 0, width, canvas.height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, canvas.height);

  drawRegularHeader(ctx, data, width, accentDeep);

  ctx.strokeStyle = "#d4d0c5";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(margin, 178);
  ctx.lineTo(width - margin, 178);
  ctx.stroke();

  const infoY = 210;
  const half = tableWidth / 2;
  const rowHeight = 68;

  drawInlineLabelValue(ctx, "Nombre del maestro:", data.nombre_maestro, margin, infoY, half, rowHeight);
  drawInlineLabelValue(ctx, "Fecha:", data.fecha, margin + half, infoY, half, rowHeight);
  drawInlineLabelValue(ctx, "Grado:", data.grado, margin, infoY + rowHeight, half, rowHeight);
  drawInlineLabelValue(ctx, "Materia:", data.materia, margin + half, infoY + rowHeight, half, rowHeight);
  drawInlineLabelValue(ctx, "Tema:", data.tema, margin, infoY + rowHeight * 2, half, rowHeight, {
    valueFont: 22,
  });
  drawInlineLabelValue(ctx, "Unidad:", data.unidad, margin + half, infoY + rowHeight * 2, half, rowHeight, {
    valueFont: 22,
  });

  const topicY = infoY + rowHeight * 3 + 18;
  const boxWidth = tableWidth / 2;
  const boxHeight = 250;

  drawSectionBox(
    ctx,
    "Temas transversales:",
    formatChecklist(REGULAR_TRANSVERSAL_OPTIONS, data.temas_transversales),
    margin,
    topicY,
    boxWidth,
    boxHeight,
    {
      titleFill: "#ffffff",
      titleFont: 26,
      bodyMaxFont: 23,
      bodyMinFont: 17,
    }
  );

  drawSectionBox(
    ctx,
    "Temas generadores:",
    formatChecklist(REGULAR_GENERATOR_OPTIONS, data.temas_generadores),
    margin + boxWidth,
    topicY,
    boxWidth,
    boxHeight,
    {
      titleFill: "#ffffff",
      titleFont: 26,
      bodyMaxFont: 23,
      bodyMinFont: 17,
    }
  );

  const matrixY = topicY + boxHeight + 28;
  const pageOneCellValues = [...getRegularDayValues(data, "estandares"), ...getRegularDayValues(data, "expectativas")];
  const longestPageOneCell = Math.max(...pageOneCellValues.map((value) => String(value || "").length), 0);
  const matrixHeight =
    longestPageOneCell > 520 ? 800 : longestPageOneCell > 420 ? 760 : longestPageOneCell > 300 ? 700 : longestPageOneCell > 180 ? 620 : 520;
  const labelCol = 360;
  const headerHeight = 60;
  const rowHeightMatrix = (matrixHeight - headerHeight) / 2;
  const dayWidth = drawRegularWeekHeader(ctx, margin, matrixY, tableWidth, labelCol, headerHeight, accent);

  drawBorderRect(ctx, margin, matrixY + headerHeight, labelCol, rowHeightMatrix, "#eef3e0", "#80826a");
  drawWrappedText(ctx, "Estándares", margin, matrixY + headerHeight, labelCol, rowHeightMatrix, {
    maxFont: 28,
    minFont: 24,
    weight: "700",
    align: "center",
    vertical: "middle",
  });

  drawBorderRect(
    ctx,
    margin,
    matrixY + headerHeight + rowHeightMatrix,
    labelCol,
    rowHeightMatrix,
    "#eef3e0",
    "#80826a"
  );
  drawWrappedText(
    ctx,
    "Expectativas o indicadores",
    margin,
    matrixY + headerHeight + rowHeightMatrix,
    labelCol,
    rowHeightMatrix,
    {
      maxFont: 26,
      minFont: 20,
      weight: "700",
      align: "center",
      vertical: "middle",
    }
  );

  getRegularDayValues(data, "estandares").forEach((value, index) => {
    const x = margin + labelCol + dayWidth * index;
    drawBorderRect(ctx, x, matrixY + headerHeight, dayWidth, rowHeightMatrix, "#ffffff", "#80826a");
    drawWrappedText(ctx, value, x, matrixY + headerHeight, dayWidth, rowHeightMatrix, {
      maxFont: 20,
      minFont: 11,
      align: "center",
      vertical: "middle",
      padding: 12,
    });
  });

  getRegularDayValues(data, "expectativas").forEach((value, index) => {
    const x = margin + labelCol + dayWidth * index;
    drawBorderRect(
      ctx,
      x,
      matrixY + headerHeight + rowHeightMatrix,
      dayWidth,
      rowHeightMatrix,
      "#ffffff",
      "#80826a"
    );
    drawWrappedText(ctx, value, x, matrixY + headerHeight + rowHeightMatrix, dayWidth, rowHeightMatrix, {
      maxFont: 20,
      minFont: 11,
      align: "center",
      vertical: "middle",
      padding: 12,
    });
  });

  drawRegularFooterNote(ctx, data, margin, matrixY + matrixHeight + 26, tableWidth);
}

function drawRegularPageSeven(canvas, data) {
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const accent = templates.regular.accent;
  const accentDeep = templates.regular.accentDeep;
  const margin = 90;
  const tableWidth = width - margin * 2;
  const labelCol = 300;
  const headerHeight = 60;
  const topY = 220;

  ctx.clearRect(0, 0, width, canvas.height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, canvas.height);

  drawRegularHeader(ctx, data, width, accentDeep);

  ctx.strokeStyle = "#d4d0c5";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(margin, 178);
  ctx.lineTo(width - margin, 178);
  ctx.stroke();

  const dayWidth = drawRegularWeekHeader(ctx, margin, topY, tableWidth, labelCol, headerHeight, accent);
  const rows = [
    {
      label: "Integración con\notras materias",
      prefix: "integracion_otras_materias",
      height: 110,
      labelMaxFont: 21,
      cellMaxFont: 19,
      cellMinFont: 12,
    },
    {
      label: "Iniciativa o\nproyecto innovador",
      prefix: "iniciativa_proyecto",
      height: 120,
      labelMaxFont: 21,
      cellMaxFont: 19,
      cellMinFont: 12,
    },
    {
      label: "Evaluaciones\n(Avalúos)",
      prefix: "evaluaciones",
      height: 240,
      labelMaxFont: 21,
      cellMaxFont: 18,
      cellMinFont: 11,
    },
    {
      label: "Acomodos\nrazonables o\nadaptaciones\ncurriculares\n(Especificar según\nsubgrupo)",
      prefix: "acomodos",
      height: 320,
      labelMaxFont: 19,
      cellMaxFont: 17,
      cellMinFont: 11,
    },
    {
      label: "Instrucción\ndiferenciada",
      prefix: "instruccion_diferenciada",
      height: 140,
      labelMaxFont: 19,
      cellMaxFont: 17,
      cellMinFont: 11,
    },
    {
      label: "Materiales",
      prefix: "materiales",
      height: 310,
      labelMaxFont: 23,
      cellMaxFont: 17,
      cellMinFont: 11,
    },
  ];

  let currentY = topY + headerHeight;
  rows.forEach((row) => {
    drawBorderRect(ctx, margin, currentY, labelCol, row.height, "#eef3e0", "#80826a");
    drawWrappedText(ctx, row.label, margin, currentY, labelCol, row.height, {
      maxFont: row.labelMaxFont,
      minFont: 14,
      weight: "700",
      align: "center",
      vertical: "middle",
    });

    getRegularDayValues(data, row.prefix).forEach((value, index) => {
      const x = margin + labelCol + dayWidth * index;
      drawBorderRect(ctx, x, currentY, dayWidth, row.height, "#ffffff", "#80826a");
      drawWrappedText(ctx, value, x, currentY, dayWidth, row.height, {
        maxFont: row.cellMaxFont,
        minFont: row.cellMinFont,
        padding: 12,
      });
    });

    currentY += row.height;
  });

  drawRegularFooterNote(ctx, data, margin, currentY + 20, tableWidth);
}

function drawRegularPageEight(canvas, data) {
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const accentDeep = templates.regular.accentDeep;
  const margin = 90;
  const tableWidth = width - margin * 2;

  ctx.clearRect(0, 0, width, canvas.height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, canvas.height);

  drawRegularHeader(ctx, data, width, accentDeep);

  ctx.strokeStyle = "#d4d0c5";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(margin, 178);
  ctx.lineTo(width - margin, 178);
  ctx.stroke();

  drawSectionBox(
    ctx,
    "Reflexión sobre la lección u observaciones:",
    `• ¿Se lograron los objetivos del día?\n• ¿Los estudiantes se mostraron motivados y participaron activamente de la clase?\n\n${data.reflexion_observaciones || ""}`,
    margin,
    230,
    tableWidth,
    470,
    {
      titleFill: "#ffffff",
      titleFont: 30,
      bodyMaxFont: 23,
      bodyMinFont: 17,
      bodyTopGap: 14,
    }
  );

  drawSectionBox(
    ctx,
    "Recomendaciones o cambios",
    data.recomendaciones_cambios,
    margin,
    724,
    tableWidth,
    280,
    {
      titleFill: "#ffffff",
      titleFont: 28,
      bodyMaxFont: 23,
      bodyMinFont: 17,
      bodyTopGap: 14,
    }
  );

  drawSectionBox(
    ctx,
    "Nota aclaratoria",
    data.nota_aclaratoria,
    margin,
    1030,
    tableWidth,
    170,
    {
      titleFill: "#ffffff",
      titleFont: 26,
      bodyMaxFont: 19,
      bodyMinFont: 15,
      bodyTopGap: 12,
    }
  );

  drawRegularFooterNote(ctx, data, margin, 1234, tableWidth);
}

function drawExtendedHeader(ctx, width) {
  drawWrappedText(ctx, "PLANIFICACIÓN SEMANAL", 0, 118, width, 40, {
    maxFont: 36,
    minFont: 32,
    weight: "700",
    align: "center",
    padding: 0,
  });
}

function getExtendedLayout(canvas) {
  const width = canvas.width;
  const height = canvas.height;
  const margin = 86;

  return {
    ctx: canvas.getContext("2d"),
    width,
    height,
    margin,
    contentWidth: width - margin * 2,
    border: "#7a736b",
    lightFill: "#f1f1f1",
  };
}

function clearExtendedCanvas(ctx, width, height) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
}

function drawExtendedSectionTitle(ctx, width, text, y = 82) {
  drawWrappedText(ctx, text, 0, y, width, 36, {
    maxFont: 26,
    minFont: 24,
    weight: "700",
    align: "center",
    padding: 0,
  });
}

function formatChecklistLines(options, selected, extraLabel = "", extraValue = "") {
  const current = selected || [];
  const selectedSet = new Set(current);
  const knownOptions = new Set(options);
  const lines = options.map((option) => `${selectedSet.has(option) ? "☒" : "☐"} ${option}`);
  const extraSelections = current.filter((option) => !knownOptions.has(option));
  const combinedExtra = [extraValue, ...extraSelections].filter(Boolean).join(", ");

  if (extraLabel) {
    lines.push(`${combinedExtra ? "☒" : "☐"} ${extraLabel}: ${combinedExtra || "____________________"}`);
  } else {
    extraSelections.forEach((option) => lines.push(`☒ ${option}`));
  }

  return lines;
}

function formatInstructionModeLines(selected) {
  const selectedSet = new Set(selected || []);
  const practiceLines = INSTRUCTION_OPTIONS.slice(0, 5).map(
    (option) => `${selectedSet.has(option) ? "☒" : "☐"} ${option}`
  );
  const lessonLines = INSTRUCTION_OPTIONS.slice(5).map(
    (option) => `${selectedSet.has(option) ? "☒" : "☐"} ${option}`
  );

  return [...practiceLines, "", "La lección incluye:", ...lessonLines];
}

function drawLinesInColumns(ctx, lines, x, y, width, height, options = {}) {
  const { columns = 1, gap = 24, maxFont = 16, minFont = 13, weight = "400", padding = 12 } = options;
  const columnWidth = (width - gap * (columns - 1)) / columns;
  const perColumn = Math.ceil(lines.length / columns);

  for (let index = 0; index < columns; index += 1) {
    const columnLines = lines.slice(index * perColumn, (index + 1) * perColumn);
    const columnText = columnLines.join("\n");
    drawWrappedText(ctx, columnText, x + index * (columnWidth + gap), y, columnWidth, height, {
      maxFont,
      minFont,
      weight,
      padding,
      lineRatio: 1.28,
    });
  }
}

function drawExtendedPageOne(canvas, data) {
  const { ctx, width, height, margin, contentWidth, border, lightFill } = getExtendedLayout(canvas);
  const fullWidth = contentWidth;
  const narrowLabel = 190;
  const narrowValue = 350;
  const midLabel = 230;
  const midValue = fullWidth - narrowLabel - narrowValue - midLabel;
  const infoRowH = 58;
  const topY = 152;

  clearExtendedCanvas(ctx, width, height);
  drawExtendedHeader(ctx, width);

  drawBorderRect(ctx, margin, topY, narrowLabel, infoRowH, lightFill, border);
  drawWrappedText(ctx, "Nombre:", margin, topY, narrowLabel, infoRowH, {
    maxFont: 21,
    minFont: 19,
    weight: "700",
    vertical: "middle",
  });
  drawBorderRect(ctx, margin + narrowLabel, topY, narrowValue, infoRowH, "#ffffff", border);
  drawWrappedText(ctx, data.nombre, margin + narrowLabel, topY, narrowValue, infoRowH, {
    maxFont: 21,
    minFont: 17,
    vertical: "middle",
  });
  drawBorderRect(ctx, margin + narrowLabel + narrowValue, topY, midLabel, infoRowH, lightFill, border);
  drawWrappedText(ctx, "Escuela:", margin + narrowLabel + narrowValue, topY, midLabel, infoRowH, {
    maxFont: 21,
    minFont: 19,
    weight: "700",
    vertical: "middle",
  });
  drawBorderRect(ctx, margin + narrowLabel + narrowValue + midLabel, topY, midValue, infoRowH, "#ffffff", border);
  drawWrappedText(ctx, data.escuela, margin + narrowLabel + narrowValue + midLabel, topY, midValue, infoRowH, {
    maxFont: 21,
    minFont: 17,
    vertical: "middle",
  });

  const rows = [
    ["Materia:", data.materia, "Grados:", data.grados],
    ["Semana:", data.semana, "Tema del Ciclo:", data.tema_ciclo],
    ["Ambiente:", data.ambiente, "Unidad Temática:", data.unidad_tematica],
  ];

  rows.forEach((row, index) => {
    const y = topY + infoRowH * (index + 1);
    drawBorderRect(ctx, margin, y, narrowLabel, infoRowH, lightFill, border);
    drawWrappedText(ctx, row[0], margin, y, narrowLabel, infoRowH, {
      maxFont: 21,
      minFont: 19,
      weight: "700",
      vertical: "middle",
    });
    drawBorderRect(ctx, margin + narrowLabel, y, narrowValue, infoRowH, "#ffffff", border);
    drawWrappedText(ctx, row[1], margin + narrowLabel, y, narrowValue, infoRowH, {
      maxFont: 21,
      minFont: 17,
      vertical: "middle",
    });
    drawBorderRect(ctx, margin + narrowLabel + narrowValue, y, midLabel, infoRowH, lightFill, border);
    drawWrappedText(ctx, row[2], margin + narrowLabel + narrowValue, y, midLabel, infoRowH, {
      maxFont: 19,
      minFont: 17,
      weight: "700",
      vertical: "middle",
    });
    drawBorderRect(ctx, margin + narrowLabel + narrowValue + midLabel, y, midValue, infoRowH, "#ffffff", border);
    drawWrappedText(ctx, row[3], margin + narrowLabel + narrowValue + midLabel, y, midValue, infoRowH, {
      maxFont: 21,
      minFont: 17,
      vertical: "middle",
    });
  });

  const portalsY = topY + infoRowH * 4;
  drawBorderRect(ctx, margin, portalsY, fullWidth, 120, "#ffffff", border);
  drawWrappedText(ctx, "Portales del Adolescente:", margin, portalsY, 330, 38, {
    maxFont: 19,
    minFont: 19,
    weight: "700",
    padding: 14,
  });
  drawWrappedText(ctx, formatChecklist(PORTAL_OPTIONS, data.portales_adolescente), margin, portalsY + 48, fullWidth, 68, {
    maxFont: 15,
    minFont: 13,
    padding: 14,
  });

  drawBorderRect(ctx, margin, portalsY + 120, fullWidth, 64, "#ffffff", border);
  drawWrappedText(ctx, "Metas del joven:", margin, portalsY + 120, 230, 64, {
    maxFont: 19,
    minFont: 19,
    weight: "700",
    vertical: "middle",
    padding: 14,
  });
  drawWrappedText(ctx, formatChecklist(GOAL_OPTIONS, data.metas_joven, data.metas_otro), margin + 220, portalsY + 120, fullWidth - 220, 64, {
    maxFont: 15,
    minFont: 13,
    vertical: "middle",
    padding: 14,
  });

  const academicY = portalsY + 198;
  const halfWidth = (contentWidth - 8) / 2;

  drawSectionBox(ctx, "Estándares:", data.estandares, margin, academicY, halfWidth, 220, {
    titleFill: "#ffffff",
    titleHeight: 48,
    titleFont: 19,
    bodyMaxFont: 16,
    bodyMinFont: 13,
    bodyTopGap: 12,
  });

  drawSectionBox(ctx, "Expectativas e indicadores:", data.expectativas_indicadores, margin + halfWidth + 8, academicY, halfWidth, 220, {
    titleFill: "#ffffff",
    titleHeight: 48,
    titleFont: 19,
    bodyMaxFont: 16,
    bodyMinFont: 13,
    bodyTopGap: 12,
  });

  drawSectionBox(ctx, "Idea Grande:", data.idea_grande, margin, academicY + 220, fullWidth, 150, {
    titleFill: "#ffffff",
    titleHeight: 48,
    titleFont: 19,
    bodyMaxFont: 16,
    bodyMinFont: 13,
    bodyTopGap: 12,
  });

  drawSectionBox(ctx, "Objetivos:", data.objetivos, margin, academicY + 370, halfWidth, 174, {
    titleFill: "#ffffff",
    titleHeight: 48,
    titleFont: 19,
    bodyMaxFont: 16,
    bodyMinFont: 13,
    bodyTopGap: 12,
  });

  drawSectionBox(ctx, "Taxonomía y nivel:", data.taxonomia_nivel, margin + halfWidth + 8, academicY + 370, halfWidth, 174, {
    titleFill: "#ffffff",
    titleHeight: 48,
    titleFont: 19,
    bodyMaxFont: 16,
    bodyMinFont: 13,
    bodyTopGap: 12,
  });

  drawSectionBox(ctx, "Materiales para el guía:", data.materiales_guia, margin, academicY + 544, halfWidth, 190, {
    titleFill: "#ffffff",
    titleHeight: 48,
    titleFont: 19,
    bodyMaxFont: 16,
    bodyMinFont: 13,
    bodyTopGap: 12,
  });

  drawSectionBox(ctx, "Materiales para el estudiante:", data.materiales_estudiante, margin + halfWidth + 8, academicY + 544, halfWidth, 190, {
    titleFill: "#ffffff",
    titleHeight: 48,
    titleFont: 19,
    bodyMaxFont: 16,
    bodyMinFont: 13,
    bodyTopGap: 12,
  });
}

function drawExtendedPageTwo(canvas, data) {
  const { ctx, width, height, margin, contentWidth, border, lightFill } = getExtendedLayout(canvas);
  const fullWidth = contentWidth;
  const leftWidth = 350;
  const rightWidth = 420;
  const centerWidth = fullWidth - leftWidth - rightWidth;
  const startY = 132;
  const headerH = 84;
  const introH = 132;
  const sectionRows = [
    { type: "label", title: "Primer periodo (presentación/lección)", height: 50 },
    { type: "content", title: "Día 1", value: data.primer_periodo_dia1, height: 122 },
    { type: "content", title: "Día 2", value: data.primer_periodo_dia2, height: 108 },
    { type: "label", title: "Segundo periodo (seguimientos)", height: 50 },
    { type: "content", title: "Día 1", value: data.segundo_periodo_dia1, height: 108 },
    { type: "content", title: "Día 2", value: data.segundo_periodo_dia2, height: 108 },
    { type: "label", title: "Tercer periodo (avalúo/evaluación)", height: 50 },
    { type: "content", title: "Día 2-3", value: data.tercer_periodo_dia23, height: 136 },
  ];
  const sequenceHeight = introH + sectionRows.reduce((sum, row) => sum + row.height, 0);

  clearExtendedCanvas(ctx, width, height);
  drawExtendedSectionTitle(ctx, width, "SECUENCIA Y LECCIONES DE TRABAJO");

  drawBorderRect(ctx, margin, startY, leftWidth, headerH, lightFill, border);
  drawWrappedText(ctx, "1A. Apoyo o acomodos o modificaciones\n(Diferenciación)", margin, startY, leftWidth, headerH, {
    maxFont: 17,
    minFont: 14,
    weight: "700",
    vertical: "middle",
  });

  drawBorderRect(ctx, margin + leftWidth, startY, centerWidth, headerH, lightFill, border);
  drawWrappedText(ctx, "1. Actividades de aprendizaje para todo el grupo", margin + leftWidth, startY, centerWidth, headerH, {
    maxFont: 19,
    minFont: 16,
    weight: "700",
    align: "center",
    vertical: "middle",
  });

  drawBorderRect(ctx, margin + leftWidth + centerWidth, startY, rightWidth, headerH, lightFill, border);
  drawWrappedText(ctx, "1B. Retos adicionales para aumentar la complejidad\n(Diferenciación)", margin + leftWidth + centerWidth, startY, rightWidth, headerH, {
    maxFont: 17,
    minFont: 14,
    weight: "700",
    vertical: "middle",
  });

  drawBorderRect(ctx, margin, startY + headerH, leftWidth, sequenceHeight, "#ffffff", border);
  drawWrappedText(ctx, data.apoyo_diferenciacion, margin, startY + headerH, leftWidth, sequenceHeight, {
    maxFont: 16,
    minFont: 13,
    padding: 14,
  });

  drawBorderRect(ctx, margin + leftWidth + centerWidth, startY + headerH, rightWidth, sequenceHeight, "#ffffff", border);
  drawWrappedText(ctx, data.retos_adicionales, margin + leftWidth + centerWidth, startY + headerH, rightWidth, sequenceHeight, {
    maxFont: 16,
    minFont: 13,
    padding: 14,
  });

  drawBorderRect(ctx, margin + leftWidth, startY + headerH, centerWidth, introH, "#ffffff", border);
  drawWrappedText(ctx, data.actividades_grupo, margin + leftWidth, startY + headerH, centerWidth, introH, {
    maxFont: 17,
    minFont: 13,
    padding: 14,
  });

  let currentY = startY + headerH + introH;
  sectionRows.forEach((row) => {
    drawBorderRect(ctx, margin + leftWidth, currentY, centerWidth, row.height, row.type === "label" ? lightFill : "#ffffff", border);

    if (row.type === "label") {
      drawWrappedText(ctx, row.title, margin + leftWidth, currentY, centerWidth, row.height, {
        maxFont: 17,
        minFont: 14,
        weight: "700",
        align: "center",
        vertical: "middle",
      });
    } else {
      drawWrappedText(ctx, row.title, margin + leftWidth, currentY, centerWidth, 24, {
        maxFont: 16,
        minFont: 14,
        weight: "700",
        align: "center",
        vertical: "middle",
      });
      drawWrappedText(ctx, row.value, margin + leftWidth, currentY + 30, centerWidth, row.height - 30, {
        maxFont: 15,
        minFont: 12,
        padding: 14,
      });
    }

    currentY += row.height;
  });
}

function drawExtendedPageThree(canvas, data) {
  const { ctx, width, height, margin, contentWidth, border, lightFill } = getExtendedLayout(canvas);
  const fullWidth = contentWidth;
  const topY = 96;
  const modeLabelWidth = 340;
  const modeDayWidth = (fullWidth - modeLabelWidth) / 3;
  const modeHeight = 1030;
  const modes = [data.modos_dia1, data.modos_dia2, data.modos_dia3];

  clearExtendedCanvas(ctx, width, height);

  drawBorderRect(ctx, margin, topY, fullWidth, 46, lightFill, border);
  drawWrappedText(ctx, "Acomodos razonables o adaptaciones curriculares", margin, topY, fullWidth, 46, {
    maxFont: 19,
    minFont: 19,
    weight: "700",
    vertical: "middle",
    padding: 14,
  });

  drawBorderRect(ctx, margin, topY + 46, fullWidth, 46, "#ffffff", border);
  drawWrappedText(ctx, formatChecklist(ACCOMMODATION_OPTIONS, data.acomodos_razonables, data.acomodos_otros), margin, topY + 46, fullWidth, 46, {
    maxFont: 16,
    minFont: 14,
    vertical: "middle",
    padding: 14,
  });

  drawBorderRect(ctx, margin, topY + 92, fullWidth, 46, lightFill, border);
  drawWrappedText(ctx, "Escuelas en Mejoramiento Escolar", margin, topY + 92, fullWidth, 46, {
    maxFont: 19,
    minFont: 19,
    weight: "700",
    vertical: "middle",
    padding: 14,
  });

  drawBorderRect(ctx, margin, topY + 138, fullWidth, 74, "#ffffff", border);
  drawWrappedText(ctx, data.escuelas_mejoramiento, margin, topY + 138, fullWidth, 74, {
    maxFont: 16,
    minFont: 13,
    padding: 14,
    vertical: "middle",
  });

  const modeY = topY + 212;
  drawBorderRect(ctx, margin, modeY, modeLabelWidth, modeHeight, "#ffffff", border);
  drawWrappedText(ctx, "Modos de instrucción\npara promover la\nrespuesta activa del\nestudiante", margin, modeY, modeLabelWidth, modeHeight, {
    maxFont: 17,
    minFont: 14,
    weight: "700",
    vertical: "middle",
    padding: 12,
  });

  modes.forEach((selected, index) => {
    const x = margin + modeLabelWidth + modeDayWidth * index;
    drawBorderRect(ctx, x, modeY, modeDayWidth, modeHeight, "#ffffff", border);
    drawWrappedText(ctx, `Día ${index + 1}`, x, modeY, modeDayWidth, 36, {
      maxFont: 17,
      minFont: 17,
      weight: "700",
      padding: 14,
    });
    drawWrappedText(ctx, formatInstructionModeLines(selected).join("\n"), x, modeY + 38, modeDayWidth, modeHeight - 38, {
      maxFont: 15,
      minFont: 13,
      padding: 14,
      lineRatio: 1.28,
    });
  });
}

function drawExtendedPageFour(canvas, data) {
  const { ctx, width, height, margin, contentWidth, border, lightFill } = getExtendedLayout(canvas);
  const fullWidth = contentWidth;
  const leftWidth = 720;
  const rightWidth = fullWidth - leftWidth;
  const topY = 100;
  const headerH = 46;
  const bodyH = 1180;

  clearExtendedCanvas(ctx, width, height);

  drawBorderRect(ctx, margin, topY, leftWidth, headerH, lightFill, border);
  drawWrappedText(ctx, "Estrategias de enseñanza:", margin, topY, leftWidth, headerH, {
    maxFont: 19,
    minFont: 19,
    weight: "700",
    vertical: "middle",
    padding: 14,
  });

  drawBorderRect(ctx, margin + leftWidth, topY, rightWidth, headerH, lightFill, border);
  drawWrappedText(ctx, "Trabajos de Seguimiento o Mapa de trabajo con:", margin + leftWidth, topY, rightWidth, headerH, {
    maxFont: 18,
    minFont: 16,
    weight: "700",
    vertical: "middle",
    padding: 14,
  });

  drawBorderRect(ctx, margin, topY + headerH, leftWidth, bodyH, "#ffffff", border);
  drawLinesInColumns(
    ctx,
    formatChecklistLines(STRATEGY_OPTIONS, data.estrategias_ensenanza, "Otro", data.estrategias_otro),
    margin,
    topY + headerH,
    leftWidth,
    bodyH,
    {
      columns: 1,
      maxFont: 16,
      minFont: 13,
      padding: 14,
    }
  );

  drawBorderRect(ctx, margin + leftWidth, topY + headerH, rightWidth, bodyH, "#ffffff", border);
  drawLinesInColumns(
    ctx,
    formatChecklistLines(FOLLOW_UP_OPTIONS, data.trabajos_seguimiento, "Otro", data.trabajos_otro),
    margin + leftWidth,
    topY + headerH,
    rightWidth,
    bodyH,
    {
      columns: 2,
      gap: 18,
      maxFont: 15,
      minFont: 12,
      padding: 14,
    }
  );
}

function drawExtendedPageFive(canvas, data) {
  const { ctx, width, height, margin, contentWidth, border, lightFill } = getExtendedLayout(canvas);
  const fullWidth = contentWidth;
  const topY = 120;
  const headerH = 46;
  const dayLabelH = 40;
  const reflectionHeight = 1120;
  const dayWidth = fullWidth / 5;
  const reflections = [
    data.reflexion_lunes,
    data.reflexion_martes,
    data.reflexion_miercoles,
    data.reflexion_jueves,
    data.reflexion_viernes,
  ];

  clearExtendedCanvas(ctx, width, height);

  drawBorderRect(ctx, margin, topY, fullWidth, headerH, lightFill, border);
  drawWrappedText(ctx, "Reflexión sobre las lecciones u observaciones", margin, topY, fullWidth, headerH, {
    maxFont: 19,
    minFont: 19,
    weight: "700",
    vertical: "middle",
    padding: 14,
  });

  DAY_NAMES.forEach((day, index) => {
    const x = margin + dayWidth * index;
    drawBorderRect(ctx, x, topY + headerH, dayWidth, reflectionHeight, "#ffffff", border);
    drawWrappedText(ctx, day, x, topY + headerH, dayWidth, dayLabelH, {
      maxFont: 17,
      minFont: 17,
      padding: 14,
    });
    drawWrappedText(ctx, reflections[index], x, topY + headerH + dayLabelH, dayWidth, reflectionHeight - dayLabelH, {
      maxFont: 15,
      minFont: 12,
      padding: 14,
    });
  });
}

function renderPreview() {
  const template = getTemplate();
  const data = getCurrentData();
  previewTitle.textContent = template.name;
  previewMeta.textContent = `${template.pageDescriptors.length} página(s) en vista previa.`;

  if (template.id === "regular") {
    drawRegularPageOne(state.pageCanvases[0], data);
    drawRegularSingleRowPage(state.pageCanvases[1], data, "Objetivos", "objetivos", {
      rowHeight: 1260,
      cellMaxFont: 20,
      cellMinFont: 11,
    });
    drawRegularSingleRowPage(
      state.pageCanvases[2],
      data,
      "Secuencia de actividades\nde aprendizaje\nInicio",
      "inicio",
      {
        rowHeight: 1260,
        labelMaxFont: 24,
        labelMinFont: 18,
        cellMaxFont: 19,
        cellMinFont: 11,
      }
    );
    drawRegularSingleRowPage(state.pageCanvases[3], data, "Desarrollo", "desarrollo", {
      rowHeight: 1260,
      cellMaxFont: 19,
      cellMinFont: 11,
    });
    drawRegularSingleRowPage(state.pageCanvases[4], data, "Desarrollo\n(continuación)", "desarrollo_continuacion", {
      rowHeight: 1260,
      labelMaxFont: 24,
      cellMaxFont: 19,
      cellMinFont: 11,
    });
    drawRegularSingleRowPage(state.pageCanvases[5], data, "Cierre", "cierre", {
      rowHeight: 1260,
      cellMaxFont: 19,
      cellMinFont: 11,
    });
    drawRegularPageSeven(state.pageCanvases[6], data);
    drawRegularPageEight(state.pageCanvases[7], data);
  } else {
    drawExtendedPageOne(state.pageCanvases[0], data);
    drawExtendedPageTwo(state.pageCanvases[1], data);
    drawExtendedPageThree(state.pageCanvases[2], data);
    drawExtendedPageFour(state.pageCanvases[3], data);
    drawExtendedPageFive(state.pageCanvases[4], data);
  }

  document.title = `${template.name} - Plan Builder`;
}

function dataUrlToBytes(dataUrl) {
  const base64 = dataUrl.split(",")[1] || "";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return bytes;
}

function buildPdfBlob(images) {
  const encoder = new TextEncoder();
  const objects = [];
  const pageIds = [];

  const makeObject = (id, parts) => {
    let size = 0;
    parts.forEach((part) => {
      size += part.length;
    });

    const bytes = new Uint8Array(size);
    let offset = 0;
    parts.forEach((part) => {
      bytes.set(part, offset);
      offset += part.length;
    });

    objects.push({ id, bytes });
  };

  makeObject(1, [encoder.encode("<< /Type /Catalog /Pages 2 0 R >>")]);

  images.forEach((image, index) => {
    const pageId = 3 + index * 3;
    const imageId = pageId + 1;
    const contentId = pageId + 2;
    pageIds.push(pageId);

    makeObject(imageId, [
      encoder.encode(
        `<< /Type /XObject /Subtype /Image /Width ${image.width} /Height ${image.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.bytes.length} >>\nstream\n`
      ),
      image.bytes,
      encoder.encode("\nendstream"),
    ]);

    const content = `q\n${image.pdfWidth} 0 0 ${image.pdfHeight} 0 0 cm\n/Im${index + 1} Do\nQ\n`;
    makeObject(contentId, [
      encoder.encode(`<< /Length ${content.length} >>\nstream\n${content}endstream`),
    ]);

    makeObject(pageId, [
      encoder.encode(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${image.pdfWidth} ${image.pdfHeight}] /Resources << /XObject << /Im${
          index + 1
        } ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>`
      ),
    ]);
  });

  makeObject(2, [
    encoder.encode(`<< /Type /Pages /Count ${pageIds.length} /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] >>`),
  ]);

  objects.sort((left, right) => left.id - right.id);

  const fileParts = [encoder.encode("%PDF-1.4\n")];
  const offsets = [0];
  let position = fileParts[0].length;

  objects.forEach((object) => {
    offsets[object.id] = position;
    const header = encoder.encode(`${object.id} 0 obj\n`);
    const footer = encoder.encode("\nendobj\n");
    fileParts.push(header, object.bytes, footer);
    position += header.length + object.bytes.length + footer.length;
  });

  const xrefStart = position;
  const count = objects.length + 1;
  let xref = `xref\n0 ${count}\n0000000000 65535 f \n`;
  for (let id = 1; id < count; id += 1) {
    xref += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
  }
  fileParts.push(encoder.encode(xref));
  fileParts.push(encoder.encode(`trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`));

  return new Blob(fileParts, { type: "application/pdf" });
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1200);
}

function copyTextToClipboard(text, successMessage, errorMessage) {
  if (!navigator.clipboard) {
    setStatus(errorMessage);
    return;
  }

  navigator.clipboard
    .writeText(text)
    .then(() => setStatus(successMessage))
    .catch(() => setStatus(errorMessage));
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getWordDensityClass(value) {
  const length = String(value || "").trim().length;
  if (length > 700) return "xxdense";
  if (length > 420) return "xdense";
  if (length > 220) return "dense";
  return "";
}

function formatWordBlock(value, extraClass = "") {
  const text = String(value || "").trim();
  const densityClass = getWordDensityClass(text);
  const className = ["word-block", densityClass, extraClass].filter(Boolean).join(" ");

  if (!text) {
    return `<div class="${className}"><p class="word-line">&nbsp;</p></div>`;
  }

  const lines = text.split("\n");
  return `<div class="${className}">${lines
    .map((line) => `<p class="word-line">${line.trim() ? escapeHtml(line) : "&nbsp;"}</p>`)
    .join("")}</div>`;
}

function buildWordChecklist(options, selected, extra = "") {
  return formatWordBlock(formatChecklist(options, selected, extra), "checklist");
}

function buildWordChecklistLines(options, selected, extraLabel = "", extraValue = "") {
  return formatWordBlock(formatChecklistLines(options, selected, extraLabel, extraValue).join("\n"), "checklist lines");
}

function getWordDocumentTitle(template, data) {
  if (template.id === "regular") {
    return (data.encabezado_documento || data.materia)
      ? `${data.encabezado_documento || data.materia} | Plan semanal del maestro regular`
      : "Plan semanal del maestro regular";
  }

  return "PLANIFICACIÓN SEMANAL";
}

function buildWordPageHeader(data, title) {
  const weekValue = String(data.semana || "").trim();
  const weekLabel = weekValue
    ? /^semana\b/i.test(weekValue)
      ? weekValue
      : `Semana ${weekValue}`
    : "Semana";

  return `
    <div class="word-page-header">
      <div class="word-subtitle">${escapeHtml(weekLabel)}</div>
      <div class="word-divider"></div>
    </div>
  `;
}

function joinWordPages(pages) {
  return pages
    .map((page, index) =>
      index === 0
        ? page
        : `<p class="page-cut" style="page-break-before: always; margin: 0; line-height: 0; font-size: 0; height: 0;">&nbsp;</p>${page}`
    )
    .join("");
}

function buildWordInfoColgroup() {
  return `
    <colgroup>
      <col style="width:16%" />
      <col style="width:34%" />
      <col style="width:16%" />
      <col style="width:34%" />
    </colgroup>
  `;
}

function buildWordWeekColgroup(includeSide = true) {
  return `
    <colgroup>
      ${includeSide ? `<col style="width:15%" />` : ""}
      ${DAY_NAMES.map(() => `<col style="width:${includeSide ? "17" : "20"}%" />`).join("")}
    </colgroup>
  `;
}

function buildRegularWordWeekHeader() {
  return `
    <tr>
      <th class="week-head side-head">Elementos</th>
      ${DAY_NAMES.map((day) => `<th class="week-head">${escapeHtml(day.toLowerCase())}</th>`).join("")}
    </tr>
  `;
}

function buildWordWeekDataRow(label, values, options = {}) {
  const {
    centered = false,
    height = "",
    rowClass = "",
    sideClass = "",
    cellClass = "",
  } = options;
  const heightStyle = height ? `height:${height}; mso-height-source:exactly;` : "";
  const rowHeightAttr = heightStyle ? ` style="${heightStyle}"` : "";
  const heightAttr = heightStyle ? ` style="${heightStyle}"` : "";
  const sideClassName = ["side-head", sideClass].filter(Boolean).join(" ").trim();
  const contentClass = [centered ? "centered" : "", cellClass].filter(Boolean).join(" ").trim();

  return `
    <tr class="${rowClass}"${rowHeightAttr}>
      <th class="${sideClassName}"${heightAttr}>${escapeHtml(label)}</th>
      ${values
        .map((value) => `<td class="${cellClass}"${heightAttr}>${formatWordBlock(value, contentClass)}</td>`)
        .join("")}
    </tr>
  `;
}

function buildRegularWordPageOne(data) {
  const title = (data.encabezado_documento || data.materia)
    ? `${data.encabezado_documento || data.materia} | Plan semanal del maestro regular`
    : "Plan semanal del maestro regular";

  return `
    <div class="page regular-page regular-page-one">
      ${buildWordPageHeader(data, title)}
      <table class="word-table info-table">
        ${buildWordInfoColgroup()}
        <tr>
          <th class="field-label">Nombre del maestro:</th>
          <td>${formatWordBlock(data.nombre_maestro)}</td>
          <th class="field-label">Fecha:</th>
          <td>${formatWordBlock(data.fecha)}</td>
        </tr>
        <tr>
          <th class="field-label">Grado:</th>
          <td>${formatWordBlock(data.grado)}</td>
          <th class="field-label">Materia:</th>
          <td>${formatWordBlock(data.materia)}</td>
        </tr>
        <tr>
          <th class="field-label">Tema:</th>
          <td>${formatWordBlock(data.tema)}</td>
          <th class="field-label">Unidad:</th>
          <td>${formatWordBlock(data.unidad)}</td>
        </tr>
      </table>

      <table class="word-table split-table">
        <colgroup>
          <col style="width:50%" />
          <col style="width:50%" />
        </colgroup>
        <tr>
          <th class="field-title">Temas transversales:</th>
          <th class="field-title">Temas generadores:</th>
        </tr>
        <tr>
          <td>${buildWordChecklistLines(REGULAR_TRANSVERSAL_OPTIONS, data.temas_transversales)}</td>
          <td>${buildWordChecklistLines(REGULAR_GENERATOR_OPTIONS, data.temas_generadores)}</td>
        </tr>
      </table>

      <table class="word-table week-table">
        ${buildWordWeekColgroup(true)}
        ${buildRegularWordWeekHeader()}
        ${buildWordWeekDataRow("Estándares", getRegularDayValues(data, "estandares"), {
          centered: true,
          height: "1.08in",
          rowClass: "standards-row",
        })}
        ${buildWordWeekDataRow("Expectativas o indicadores", getRegularDayValues(data, "expectativas"), {
          height: "1.55in",
          rowClass: "expectations-row",
        })}
      </table>

    </div>
  `;
}

function buildRegularWordSingleRowPage(data, title, prefix) {
  const heading = (data.encabezado_documento || data.materia)
    ? `${data.encabezado_documento || data.materia} | Plan semanal del maestro regular`
    : "Plan semanal del maestro regular";

  return `
    <div class="page regular-page regular-page-single">
      ${buildWordPageHeader(data, heading)}
      <table class="word-table week-table">
        ${buildWordWeekColgroup(true)}
        ${buildRegularWordWeekHeader()}
        ${buildWordWeekDataRow(title, getRegularDayValues(data, prefix), {
          height: "4.92in",
          rowClass: "single-content-row",
          sideClass: "single-side-head",
          cellClass: "single-content-cell",
        })}
      </table>
    </div>
  `;
}

function buildRegularWordPageSeven(data) {
  const heading = (data.encabezado_documento || data.materia)
    ? `${data.encabezado_documento || data.materia} | Plan semanal del maestro regular`
    : "Plan semanal del maestro regular";
  const rows = [
    ["Integración con otras materias", "integracion_otras_materias"],
    ["Iniciativa o proyecto innovador", "iniciativa_proyecto"],
    ["Evaluaciones (Avalúos)", "evaluaciones"],
    ["Acomodos razonables o adaptaciones curriculares (Especificar según subgrupo)", "acomodos"],
    ["Instrucción diferenciada", "instruccion_diferenciada"],
    ["Materiales", "materiales"],
  ];

  return `
    <div class="page regular-page regular-page-seven">
      ${buildWordPageHeader(data, heading)}
      <table class="word-table week-table compact-week-table">
        ${buildWordWeekColgroup(true)}
        ${buildRegularWordWeekHeader()}
        ${buildWordWeekDataRow(rows[0][0], getRegularDayValues(data, rows[0][1]), {
          height: "0.72in",
          rowClass: "integration-row",
          cellClass: "compact-content-cell",
        })}
        ${buildWordWeekDataRow(rows[1][0], getRegularDayValues(data, rows[1][1]), {
          height: "0.82in",
          rowClass: "initiative-row",
          cellClass: "compact-content-cell",
        })}
        ${buildWordWeekDataRow(rows[2][0], getRegularDayValues(data, rows[2][1]), {
          height: "1.08in",
          rowClass: "evaluation-row",
          cellClass: "compact-content-cell",
        })}
        ${buildWordWeekDataRow(rows[3][0], getRegularDayValues(data, rows[3][1]), {
          height: "1.28in",
          rowClass: "accommodation-row",
          cellClass: "compact-content-cell",
        })}
        ${buildWordWeekDataRow(rows[4][0], getRegularDayValues(data, rows[4][1]), {
          height: "0.82in",
          rowClass: "differentiation-row",
          cellClass: "compact-content-cell",
        })}
        ${buildWordWeekDataRow(rows[5][0], getRegularDayValues(data, rows[5][1]), {
          height: "0.96in",
          rowClass: "materials-row",
          cellClass: "compact-content-cell",
        })}
      </table>
    </div>
  `;
}

function buildRegularWordPageEight(data) {
  const heading = (data.encabezado_documento || data.materia)
    ? `${data.encabezado_documento || data.materia} | Plan semanal del maestro regular`
    : "Plan semanal del maestro regular";

  return `
    <div class="page regular-page regular-page-eight final">
      ${buildWordPageHeader(data, heading)}
      <table class="word-table box-table reflection-table">
        <tr><th class="field-title">Reflexión sobre la lección u observaciones:</th></tr>
        <tr><td>${formatWordBlock(
          `• ¿Se lograron los objetivos del día?\n• ¿Los estudiantes se mostraron motivados y participaron activamente de la clase?\n\n${
            data.reflexion_observaciones || ""
          }`
        )}</td></tr>
      </table>
      <table class="word-table box-table recommendations-table">
        <tr><th class="field-title">Recomendaciones o cambios</th></tr>
        <tr><td>${formatWordBlock(data.recomendaciones_cambios)}</td></tr>
      </table>
      <table class="word-table box-table note-table">
        <tr><th class="field-title">Nota aclaratoria</th></tr>
        <tr><td>${formatWordBlock(data.nota_aclaratoria)}</td></tr>
      </table>
    </div>
  `;
}

function buildRegularWordPages(data) {
  return joinWordPages([
    buildRegularWordPageOne(data),
    buildRegularWordSingleRowPage(data, "Objetivos", "objetivos"),
    buildRegularWordSingleRowPage(data, "Secuencia de actividades de aprendizaje - Inicio", "inicio"),
    buildRegularWordSingleRowPage(data, "Desarrollo", "desarrollo"),
    buildRegularWordSingleRowPage(data, "Desarrollo (continuación)", "desarrollo_continuacion"),
    buildRegularWordSingleRowPage(data, "Cierre", "cierre"),
    buildRegularWordPageSeven(data),
    buildRegularWordPageEight(data),
  ]);
}

function buildExtendedWordPages(data) {
  const pageHeader = buildWordPageHeader(data, "PLANIFICACIÓN SEMANAL");
  const halfCols = `<col style="width:50%" /><col style="width:50%" />`;

  return joinWordPages([
    `
      <div class="page">
        ${pageHeader}
        <table class="word-table info-table">
          ${buildWordInfoColgroup()}
          <tr><th class="field-label">Nombre:</th><td>${formatWordBlock(data.nombre)}</td><th class="field-label">Escuela:</th><td>${formatWordBlock(data.escuela)}</td></tr>
          <tr><th class="field-label">Materia:</th><td>${formatWordBlock(data.materia)}</td><th class="field-label">Grados:</th><td>${formatWordBlock(data.grados)}</td></tr>
          <tr><th class="field-label">Semana:</th><td>${formatWordBlock(data.semana)}</td><th class="field-label">Tema del Ciclo:</th><td>${formatWordBlock(data.tema_ciclo)}</td></tr>
          <tr><th class="field-label">Ambiente:</th><td>${formatWordBlock(data.ambiente)}</td><th class="field-label">Unidad Temática:</th><td>${formatWordBlock(data.unidad_tematica)}</td></tr>
        </table>
        <table class="word-table box-table">
          <tr><th class="field-title">Portales del Adolescente</th></tr>
          <tr><td>${buildWordChecklistLines(PORTAL_OPTIONS, data.portales_adolescente)}</td></tr>
        </table>
        <table class="word-table box-table">
          <tr><th class="field-title">Metas del joven</th></tr>
          <tr><td>${buildWordChecklistLines(GOAL_OPTIONS, data.metas_joven, "Otro", data.metas_otro)}</td></tr>
        </table>
        <table class="word-table split-table">
          <colgroup>${halfCols}</colgroup>
          <tr><th class="field-title">Estándares</th><th class="field-title">Expectativas e indicadores</th></tr>
          <tr><td>${formatWordBlock(data.estandares)}</td><td>${formatWordBlock(data.expectativas_indicadores)}</td></tr>
        </table>
        <table class="word-table box-table">
          <tr><th class="field-title">Idea Grande</th></tr>
          <tr><td>${formatWordBlock(data.idea_grande)}</td></tr>
        </table>
        <table class="word-table split-table">
          <colgroup>${halfCols}</colgroup>
          <tr><th class="field-title">Objetivos</th><th class="field-title">Taxonomía y nivel</th></tr>
          <tr><td>${formatWordBlock(data.objetivos)}</td><td>${formatWordBlock(data.taxonomia_nivel)}</td></tr>
        </table>
        <table class="word-table split-table">
          <colgroup>${halfCols}</colgroup>
          <tr><th class="field-title">Materiales para el guía</th><th class="field-title">Materiales para el estudiante</th></tr>
          <tr><td>${formatWordBlock(data.materiales_guia)}</td><td>${formatWordBlock(data.materiales_estudiante)}</td></tr>
        </table>
      </div>
    `,
    `
      <div class="page">
        ${pageHeader}
        <table class="word-table sequence-table">
          <colgroup>
            <col style="width:24%" />
            <col style="width:46%" />
            <col style="width:30%" />
          </colgroup>
          <tr>
            <th class="field-title">1A. Apoyo o acomodos o modificaciones (Diferenciación)</th>
            <th class="field-title">1. Actividades de aprendizaje para todo el grupo</th>
            <th class="field-title">1B. Retos adicionales para aumentar la complejidad</th>
          </tr>
          <tr>
            <td>${formatWordBlock(data.apoyo_diferenciacion)}</td>
            <td>${formatWordBlock(data.actividades_grupo)}</td>
            <td>${formatWordBlock(data.retos_adicionales)}</td>
          </tr>
        </table>
        <table class="word-table box-table">
          <tr><th class="field-title">Primer periodo (presentación/lección)</th></tr>
          <tr><td>${formatWordBlock(`Día 1\n${data.primer_periodo_dia1}\n\nDía 2\n${data.primer_periodo_dia2}`)}</td></tr>
        </table>
        <table class="word-table box-table">
          <tr><th class="field-title">Segundo periodo (seguimientos)</th></tr>
          <tr><td>${formatWordBlock(`Día 1\n${data.segundo_periodo_dia1}\n\nDía 2\n${data.segundo_periodo_dia2}`)}</td></tr>
        </table>
        <table class="word-table box-table">
          <tr><th class="field-title">Tercer periodo (avalúo/evaluación)</th></tr>
          <tr><td>${formatWordBlock(`Día 2-3\n${data.tercer_periodo_dia23}`)}</td></tr>
        </table>
      </div>
    `,
    `
      <div class="page">
        ${pageHeader}
        <table class="word-table box-table">
          <tr><th class="field-title">Acomodos razonables o adaptaciones curriculares</th></tr>
          <tr><td>${buildWordChecklistLines(ACCOMMODATION_OPTIONS, data.acomodos_razonables, "Otros", data.acomodos_otros)}</td></tr>
        </table>
        <table class="word-table box-table">
          <tr><th class="field-title">Escuelas en Mejoramiento Escolar</th></tr>
          <tr><td>${formatWordBlock(data.escuelas_mejoramiento)}</td></tr>
        </table>
        <table class="word-table split-table">
          <colgroup>
            <col style="width:33.33%" />
            <col style="width:33.33%" />
            <col style="width:33.33%" />
          </colgroup>
          <tr><th class="field-title">Día 1</th><th class="field-title">Día 2</th><th class="field-title">Día 3</th></tr>
          <tr>
            <td>${formatWordBlock(formatInstructionModeLines(data.modos_dia1).join("\n"))}</td>
            <td>${formatWordBlock(formatInstructionModeLines(data.modos_dia2).join("\n"))}</td>
            <td>${formatWordBlock(formatInstructionModeLines(data.modos_dia3).join("\n"))}</td>
          </tr>
        </table>
      </div>
    `,
    `
      <div class="page">
        ${pageHeader}
        <table class="word-table split-table">
          <colgroup>${halfCols}</colgroup>
          <tr><th class="field-title">Estrategias de enseñanza</th><th class="field-title">Trabajos de Seguimiento o Mapa de trabajo con</th></tr>
          <tr>
            <td>${formatWordBlock(formatSelectedList(data.estrategias_ensenanza, data.estrategias_otro))}</td>
            <td>${formatWordBlock(formatSelectedList(data.trabajos_seguimiento, data.trabajos_otro))}</td>
          </tr>
        </table>
      </div>
    `,
    `
      <div class="page final">
        ${pageHeader}
        <table class="word-table week-table">
          ${buildWordWeekColgroup(false)}
          <tr>${DAY_NAMES.map((day) => `<th class="week-head">${escapeHtml(day)}</th>`).join("")}</tr>
          <tr>
            <td>${formatWordBlock(data.reflexion_lunes)}</td>
            <td>${formatWordBlock(data.reflexion_martes)}</td>
            <td>${formatWordBlock(data.reflexion_miercoles)}</td>
            <td>${formatWordBlock(data.reflexion_jueves)}</td>
            <td>${formatWordBlock(data.reflexion_viernes)}</td>
          </tr>
        </table>
      </div>
    `,
  ]);
}

function buildWordHtml(template, data) {
  const orientation = template.pageDescriptors[0]?.orientation || "landscape";
  const pageWidthIn = orientation === "portrait" ? 8.5 : 11;
  const pageHeightIn = orientation === "portrait" ? 11 : 8.5;
  const marginIn = 0.28;
  const documentTitle = getWordDocumentTitle(template, data);
  const pageSize =
    orientation === "portrait"
      ? `size: ${pageWidthIn}in ${pageHeightIn}in; mso-header:h1; mso-header-margin:0.18in;`
      : `size: ${pageWidthIn}in ${pageHeightIn}in; mso-page-orientation: landscape; mso-header:h1; mso-header-margin:0.18in;`;

  const pages = template.id === "regular" ? buildRegularWordPages(data) : buildExtendedWordPages(data);

  return `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
          xmlns:w="urn:schemas-microsoft-com:office:word"
          xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8" />
        <title>Plan Builder</title>
        <!--[if gte mso 9]>
        <xml>
          <w:WordDocument>
            <w:View>Print</w:View>
            <w:Zoom>100</w:Zoom>
            <w:DoNotOptimizeForBrowser/>
          </w:WordDocument>
        </xml>
        <![endif]-->
        <style>
          @page Section1 { ${pageSize} margin: ${marginIn}in; }
          div.Section1 { page: Section1; }
          body {
            margin: 0;
            padding: 0;
            color: #181512;
            font-family: Georgia, "Times New Roman", serif;
          }
          body, table, td, th, p, div, span {
            font-family: Georgia, "Times New Roman", serif;
          }
          .Section1 {
            width: ${pageWidthIn - marginIn * 2}in;
            margin: 0 auto;
          }
          .page {
            width: 100%;
            display: block;
            padding-bottom: 0;
            page-break-inside: avoid;
          }
          .page-cut {
            margin: 0;
            padding: 0;
            line-height: 0;
            font-size: 0;
            height: 0;
            border: 0;
            page-break-before: always;
            break-before: page;
          }
          .word-doc-header {
            margin: 0;
            text-align: center;
            font-size: 19pt;
            font-weight: 700;
            line-height: 1.08;
            color: #181512;
          }
          .word-page-header {
            page-break-inside: avoid;
            page-break-after: avoid;
            break-inside: avoid;
            break-after: avoid-page;
            mso-pagination: widow-orphan lines-together;
          }
          .word-subtitle {
            font-size: 11pt;
            font-weight: 700;
            color: #4e632a;
            margin: 0 0 8pt 2pt;
            page-break-after: avoid;
            mso-pagination: widow-orphan lines-together;
          }
          .word-divider {
            border-top: 1pt solid #d4d0c5;
            margin: 0 0 12pt 0;
            page-break-after: avoid;
          }
          .word-page-header + .word-table {
            page-break-before: avoid;
            break-before: avoid-page;
          }
          .word-table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
            mso-table-layout-alt: fixed;
            border: 1.15pt solid #7b7f69;
            margin: 0 0 12pt 0;
            background: #ffffff;
          }
          .word-table th,
          .word-table td {
            border: 1pt solid #7b7f69;
            mso-border-alt: solid #7b7f69 .75pt;
            padding: 5pt 6pt;
            mso-padding-alt: 5pt 6pt 5pt 6pt;
            vertical-align: top;
            font-size: 10pt;
            font-weight: 600;
            word-break: break-word;
            overflow-wrap: anywhere;
            line-height: 1.14;
            page-break-inside: avoid;
          }
          .word-table tr {
            page-break-inside: avoid;
          }
          .word-table th {
            font-weight: 700;
          }
          .field-label,
          .field-title,
          .side-head {
            background: #eef3e0;
          }
          .info-table .field-label {
            text-align: center;
            vertical-align: middle;
            font-size: 10.8pt;
          }
          .info-table td {
            font-size: 10.2pt;
          }
          .field-title {
            text-align: left;
            font-size: 10.8pt;
          }
          .week-head {
            background: #88a44d;
            color: #ffffff;
            text-align: center;
            font-size: 10.6pt;
            padding-top: 4pt;
            padding-bottom: 4pt;
          }
          .side-head {
            text-align: center;
            vertical-align: middle;
            font-size: 10.8pt;
            line-height: 1.1;
          }
          .word-block {
            line-height: 1.16;
          }
          .word-line {
            margin: 0 0 2pt 0;
          }
          .word-block.centered {
            text-align: center;
          }
          .word-block.checklist {
            font-size: 9pt;
            line-height: 1.18;
          }
          .word-block.checklist.lines .word-line {
            margin: 0 0 1.25pt 0;
          }
          .word-block.dense {
            font-size: 9pt;
            line-height: 1.14;
          }
          .word-block.xdense {
            font-size: 8pt;
            line-height: 1.08;
          }
          .word-block.xxdense {
            font-size: 7.5pt;
            line-height: 1.04;
          }
          .compact-week-table td {
            font-size: 9pt;
          }
          .compact-week-table .side-head {
            font-size: 10.2pt;
          }
          .regular-page-one .standards-row td,
          .regular-page-one .standards-row th {
            vertical-align: middle;
          }
          .regular-page-one .expectations-row td {
            vertical-align: top;
          }
          .regular-page-single .single-side-head {
            font-size: 10.4pt;
          }
          .regular-page-single .single-content-cell {
            vertical-align: top;
            font-size: 10.1pt;
          }
          .regular-page-seven .compact-content-cell {
            vertical-align: top;
          }
          .regular-page-eight .reflection-table td {
            height: 3.2in;
          }
          .regular-page-eight .recommendations-table td {
            height: 1.45in;
          }
          .regular-page-eight .note-table td {
            height: 1.05in;
          }
          .box-table td {
            font-size: 10pt;
          }
          .footnote {
            font-size: 8.5pt;
            color: #3b3b3b;
            margin-top: 3pt;
          }
        </style>
      </head>
      <body>
        <div style="mso-element:header" id="h1">
          <p class="word-doc-header">${escapeHtml(documentTitle)}</p>
        </div>
        <div class="Section1">${pages}</div>
      </body>
    </html>
  `;
}

function downloadPdf() {
  try {
    renderPreview();
    const template = getTemplate();
    const data = getCurrentData();
    const images = state.pageCanvases.map((canvas, index) => {
      const descriptor = template.pageDescriptors[index];
      const isPortrait = descriptor.orientation === "portrait";
      return {
        bytes: dataUrlToBytes(canvas.toDataURL("image/jpeg", 0.94)),
        width: canvas.width,
        height: canvas.height,
        pdfWidth: isPortrait ? 612 : 792,
        pdfHeight: isPortrait ? 792 : 612,
      };
    });
    const pdfBlob = buildPdfBlob(images);
    downloadBlob(pdfBlob, makeFileName(template.filePrefix, data.semana || data.fecha || data.unidad_tematica || "documento"));
    setStatus("PDF descargado.");
  } catch (error) {
    console.error(error);
    setStatus("No se pudo generar el PDF.");
  }
}

function downloadWord() {
  try {
    renderPreview();
    const template = getTemplate();
    const data = getCurrentData();
    const wordHtml = buildWordHtml(template, data);
    const blob = new Blob([wordHtml], { type: "application/msword" });
    downloadBlob(blob, makeFileName(template.filePrefix, data.semana || data.fecha || data.unidad_tematica || "documento").replace(/\.pdf$/i, ".doc"));
    setStatus("Documento Word descargado.");
  } catch (error) {
    console.error(error);
    setStatus("No se pudo generar el archivo Word.");
  }
}

function copyTemplate() {
  copyTextToClipboard(
    getBlankTemplate(getTemplate()),
    "Formato copiado al portapapeles.",
    "No se pudo copiar automáticamente."
  );
}

copyButton.addEventListener("click", copyTemplate);
resetButton.addEventListener("click", () => {
  applyTemplateText(getBlankTemplate(getTemplate()));
  setStatus("Formato en blanco restaurado.");
});
clearAllButton.addEventListener("click", () => {
  input.value = "";
  renderPreview();
  setStatus("Todo fue borrado. El cuadro de texto quedó vacío.");
});
copyChatGptButton.addEventListener("click", () => {
  copyTextToClipboard(
    getChatGptPrompt(getTemplate()),
    "Instrucciones para ChatGPT copiadas.",
    "No se pudieron copiar las instrucciones."
  );
});
copyChatGptTemplateButton.addEventListener("click", () => {
  const prompt = [
    getChatGptPrompt(getTemplate()),
    "",
    "Formato actual:",
    "",
    input.value.trimEnd(),
  ].join("\n");
  copyTextToClipboard(
    prompt,
    "Prompt y formato actual copiados.",
    "No se pudo copiar el prompt completo."
  );
});
downloadButton.addEventListener("click", downloadPdf);
downloadWordButton.addEventListener("click", downloadWord);
input.addEventListener("input", scheduleRender);

function initialize() {
  switchTemplate("regular");
}

initialize();
