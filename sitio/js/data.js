/* Datos de niveles: plan de estudios del “Plan curricular 2027” y del Boletín Informativo 2027.
   Perfiles del estudiante: brochures de Matrículas.
   Cualquier cambio de contenido se hace aquí. Celdas: número, "-" (no aplica),
   {v, rs} = celda que abarca rs filas, null = celda absorbida por la fila anterior,
   {v, cs:"all"} = celda que abarca todas las columnas de grado. */
(function () {
  var C = {
    red: '#DE0612', green: '#009642', lgreen: '#2ACC6C', blue6: '#0070B7', blue5: '#3696D8',
    purple: '#9654B4', magenta: '#C04FD6', teal: '#14967F', slate: '#30485A', gold: '#F1B300', orange: '#FC7E00', navy: '#00366C'
  };

  window.LC_LEVELS = {
    kinder: {
      name: 'Inicial', grades: ['3 años', '4 años', '5 años'], gradeShort: ['3 años', '4 años', '5 años'],
      schedule: '8:15 a.m. – 1:00 p.m.', img: 'assets/img/fotos/k-bloques.webp',
      imgAlt: 'Niñas y niños de Inicial con uniforme, sonriendo y con las manos en alto',
      intro: 'Para niñas y niños de 3, 4 y 5 años. Aprenden jugando, explorando y con el acompañamiento cercano de docentes y familias.',
      price: 500,
      plan: [
        { area: 'Matemática', color: C.red, rows: [['Matemática', 4, 4, 4], ['Razonamiento matemático', 2, 2, 3]] },
        { area: 'Comunicación', color: C.blue5, rows: [['Comunicación', 4, 4, 4], ['Razonamiento verbal', 2, 2, 2], ['Plan lector', 1, 1, 1]] },
        { area: 'Personal social', color: C.navy, rows: [['Personal social', 3, 3, 3]] },
        { area: 'Ciencia y ambiente', color: C.green, rows: [['Ciencia y ambiente', 2, 2, 2]] },
        { area: 'Psicomotricidad', color: C.orange, rows: [['Psicomotricidad', 2, 2, 1]] },
        { area: 'Inglés', color: C.purple, rows: [['Inglés', 3, 3, 3]] },
        { area: 'Talleres', color: C.magenta, rows: [['Digital Explorers', 1, 1, 1], ['Early Arts & Creativity', 1, 1, 1]] }
      ],
      totals: [25, 25, 25],
      profile: [
        { t: 'Curioso e inquisitivo', d: 'Interés por descubrir el mundo, formulando preguntas y explorando a través del juego y la observación.', c: C.red, i: 'magnifying-glass' },
        { t: 'Desarrollo de la imaginación y creatividad', d: 'Participación en actividades artísticas y juegos simbólicos que estimulan el pensamiento divergente.', c: C.green, i: 'lightbulb' },
        { t: 'Exposición inicial al inglés', d: 'Introducción lúdica al inglés a través de canciones y juegos, fomentando un oído receptivo.', c: C.lgreen, i: 'globe-hemisphere-west' },
        { t: 'Desarrollo de habilidades artísticas', d: 'Exploración de distintas expresiones artísticas (dibujo, pintura y música) para fomentar la creatividad.', c: C.blue5, i: 'palette' },
        { t: 'Introducción a la actividad física', d: 'Desarrolla habilidades motrices básicas mediante juegos, promoviendo la importancia de la actividad física.', c: C.purple, i: 'person-simple-run' },
        { t: 'Desarrollo de la fe', d: 'Desarrollo de espiritualidad y valores fundamentales, promoviendo el respeto y la gratitud.', c: C.slate, i: 'hands-praying' },
        { t: 'Competencia socioemocional', d: 'Habilidades para reconocer y gestionar emociones, interactuar con otros y comprender normas de convivencia.', c: C.gold, i: 'smiley', dark: true },
        { t: 'Autonomía emergente', d: 'Desarrollo de independencia en actividades cotidianas, fomentando la autorregulación.', c: C.orange, i: 'hand-fist' }
      ]
    },

    primaria: {
      name: 'Primaria', grades: ['1.º grado', '2.º grado', '3.º grado', '4.º grado', '5.º grado', '6.º grado'], gradeShort: ['1.º', '2.º', '3.º', '4.º', '5.º', '6.º'],
      schedule: '8:00 a.m. – 1:40 p.m.', img: 'assets/img/fotos/p-8071.webp',
      imgAlt: 'Estudiante de primaria y compañero con uniforme, sentados y sonriendo',
      intro: 'De 1.º a 6.º grado. Bases sólidas en matemática, comunicación, ciencias, inglés y programación, con formación en fe y valores.',
      price: 520,
      plan: [
        { area: 'Matemática', color: C.red, rows: [['Aritmética', 4, 4, 3, 2, 2, 2], ['Álgebra', 2, 2, 2, 2, 2, 2], ['Geometría', 2, 2, 2, 2, 2, 2], ['Razonamiento matemático', 2, 2, 2, 2, 2, 2]] },
        { area: 'Comunicación', color: C.blue5, rows: [['Lenguaje y gramática', 5, 5, 4, 2, 2, 2], ['Plan lector (producción de textos)', 3, 3, 2, 2, 2, 2], ['Literatura', '-', '-', '-', 2, 2, 2], ['Razonamiento verbal', 2, 2, 2, 2, 2, 2]] },
        { area: 'Inglés', color: C.purple, rows: [['Inglés', 4, 4, 4, 4, 4, 4]] },
        { area: 'Personal social', color: C.navy, rows: [['Personal social', 2, 2, 3, '-', '-', '-'], ['Historia', '-', '-', '-', 2, 2, 2], ['Geografía', '-', '-', '-', 2, 2, 2]] },
        { area: 'Arte y cultura', color: C.gold, rows: [['Arte y cultura', 2, 2, 2, 2, 2, 2]] },
        { area: 'Ciencia y tecnología', color: C.green, rows: [['Ciencia y tecnología', 2, 2, 4, '-', '-', '-'], ['Laboratorio STEAM (Física)', '-', '-', '-', 1, 1, 1], ['Química', '-', '-', '-', 2, 2, 2], ['Biología', '-', '-', '-', 2, 2, 2]] },
        { area: 'Educación física', color: C.orange, rows: [['Habilidades deportivas', 2, 2, 2, 2, 2, 2]] },
        { area: 'Educación religiosa', color: C.lgreen, rows: [['Educación religiosa', 1, 1, 1, 1, 1, 1]] },
        { area: 'Informática', color: C.magenta, rows: [['Informática y programación', 2, 2, 2, 2, 2, 2]] },
        { area: 'Tutoría', color: C.teal, rows: [['Tutoría y orientación educativa', 1, 1, 1, 1, 1, 1]] }
      ],
      totals: [36, 36, 36, 37, 37, 37],
      totalsNote: 'De 4.º a 6.º grado hay una hora más: un día a la semana ingresan a las 7:15 a.m.',
      profile: [
        { t: 'Aprendiz autónomo y reflexivo', d: 'Capacidad para planificar y evaluar su propio aprendizaje, desarrollando hábitos de estudio.', c: C.red, i: 'magnifying-glass' },
        { t: 'Responsabilidad global', d: 'Conciencia del rol en la comunidad global y participación en proyectos de bienestar.', c: C.green, i: 'lightbulb' },
        { t: 'Habilidades y dominio básico de inglés', d: 'Comunicación básica en inglés y reconocimiento del idioma como herramienta de acceso a la información.', c: C.lgreen, i: 'globe-hemisphere-west' },
        { t: 'Desarrollo de habilidades artísticas y creativas', d: 'Exploración de formas de arte para expresar creatividad y emociones.', c: C.blue6, i: 'palette' },
        { t: 'Desarrollo de habilidades deportivas', d: 'Desarrolla habilidades motrices básicas mediante juegos, promoviendo la importancia de la actividad física.', c: C.blue5, i: 'person-simple-run' },
        { t: 'Desarrollo de la fe', d: 'Fortalecimiento de la espiritualidad a través de la enseñanza de valores religiosos.', c: C.purple, i: 'hands-praying' },
        { t: 'Conciencia socioemocional y ética', d: 'Desarrollo de empatía, sentido de justicia y respeto hacia los demás.', c: C.magenta, i: 'smiley' },
        { t: 'Pensamiento crítico y resolución de problemas', d: 'Análisis de situaciones, identificación de problemas y propuestas de soluciones creativas.', c: C.teal, i: 'brain' },
        { t: 'Colaborador y comunicador eficaz', d: 'Participación en actividades colaborativas y habilidades de comunicación oral y escrita.', c: C.gold, i: 'hand-fist', dark: true },
        { t: 'Competencias digitales iniciales', d: 'Uso seguro y crítico de herramientas tecnológicas en la búsqueda de información.', c: C.orange, i: 'desktop' }
      ]
    },

    secundaria: {
      name: 'Secundaria', grades: ['1.º año', '2.º año', '3.º año', '4.º año', '5.º año'], gradeShort: ['1.º', '2.º', '3.º', '4.º', '5.º'],
      schedule: '7:15 a.m. – 1:40 p.m.', img: 'assets/img/fotos/s-lab-quimica.webp',
      imgAlt: 'Dos estudiantes de secundaria con uniforme levantando el pulgar',
      intro: 'De 1.º a 5.º año. Pensamiento científico, inglés, emprendimiento y tecnología, con formación en fe y servicio.',
      price: 540,
      plan: [
        { area: 'Matemática', color: C.red, rows: [['Aritmética', 2, 2, 2, 2, 2], ['Razonamiento matemático', 2, 2, 2, 2, 2], ['Álgebra', 2, 2, 2, 2, 2], ['Geometría', 2, 2, 2, 2, 2], ['Trigonometría', 2, 2, 2, 2, 2], ['Estadística', '-', '-', '-', 1, 1]] },
        { area: 'Comunicación', color: C.blue5, rows: [['Lenguaje y gramática', 2, 2, 2, 2, 2], ['Razonamiento verbal', 2, 2, 2, 3, 3], ['Plan lector', 2, 2, 2, 1, 1], ['Literatura', 2, 2, 2, 2, 2]] },
        { area: 'Inglés', color: C.purple, rows: [['Inglés', 4, 4, 4, 4, 4]] },
        { area: 'Arte y cultura', color: C.gold, rows: [['Arte y cultura', 2, 2, 2, 1, 1]] },
        { area: 'Ciencia y tecnología', color: C.green, rows: [['Biología', 2, 2, 2, 2, 2], ['Química', 2, 2, 2, 2, 2], ['Física', 2, 2, 2, 2, 2]] },
        { area: 'Desarrollo personal, ciudadanía y cívica', color: C.blue6, rows: [['Historia universal', 2, 2, 2, 2, 2]] },
        { area: 'Ciencias sociales', color: C.navy, rows: [['Geografía', 2, 2, 2, 2, 2], ['Historia y economía', 1, 1, 1, 1, 1]] },
        { area: 'Educación física', color: C.orange, rows: [['Habilidades deportivas', 2, 2, 2, 2, 2]] },
        { area: 'Educación religiosa', color: C.lgreen, rows: [['Educación religiosa', 1, 1, 1, 1, 1]] },
        { area: 'Educación para el trabajo', color: C.magenta, rows: [['Educación para el trabajo', 2, 2, 2, 2, 2]] },
        { area: 'Tutoría', color: C.teal, rows: [['Tutoría', 1, 1, 1, 1, 1]] }
      ],
      totals: [41, 41, 41, 41, 41],
      profile: [
        { t: 'Pensador crítico y analítico', d: 'Capacidad para analizar y evaluar información de manera crítica, aplicando pensamiento científico.', c: C.red, i: 'magnifying-glass' },
        { t: 'Liderazgo y trabajo en equipo', d: 'Habilidades de liderazgo colaborativo, fomentando inclusión y respeto mutuo.', c: C.green, i: 'users-three' },
        { t: 'Cultura de aprendizaje permanente', d: 'Valoración del aprendizaje continuo y adaptación a entornos diversos.', c: C.lgreen, i: 'book-open' },
        { t: 'Dominio intermedio-avanzado del inglés', d: 'Comunicación fluida en inglés, comprendiendo textos académicos y argumentando coherentemente.', c: C.blue6, i: 'globe-hemisphere-west' },
        { t: 'Desarrollo de habilidades artísticas y deportivas', d: 'Uso de las artes como medio de expresión personal y cultural.', c: C.blue5, i: 'person-simple-run' },
        { t: 'Desarrollo de la fe', d: 'Reflexión crítica sobre la fe y participación activa en prácticas religiosas y de servicio.', c: C.purple, i: 'hands-praying' },
        { t: 'Competencias digitales avanzadas', d: 'Uso creativo y ético de herramientas digitales para producción de contenido y análisis de datos.', c: C.magenta, i: 'desktop' },
        { t: 'Autoconocimiento y autogestión', d: 'Enfoque en el bienestar integral, gestionando tiempo y emociones eficazmente.', c: C.teal, i: 'smiley' },
        { t: 'Innovador y emprendedor', d: 'Generación de ideas originales y transformación de estas en proyectos prácticos.', c: C.gold, i: 'lightbulb', dark: true },
        { t: 'Competencias globales y ciudadano responsable', d: 'Comprensión de problemas globales y acción local para soluciones sostenibles.', c: C.orange, i: 'hand-fist' }
      ]
    }
  };

  /* Fotos que se intercalan (js/app.js → [data-rotate="tema"]). Cada tema reúne fotos de lo mismo:
     un recuadro de Primaria solo alterna con otras fotos de Primaria, el de deporte con otras de deporte, etc.
     Archivo: assets/img/fotos/<nombre>.webp (y <nombre>-sm.webp, miniatura de 640 px).
     [nombre, texto alternativo, encuadre opcional (object-position)]. Para sumar una foto: agréguela al tema. */
  window.LC_PHOTOS = {
    // Fotos grupales: portada, cabeceras, tarjetas grandes y pop-up
    kinder: [
      ['k-bloques', 'Niñas y niños de Inicial armando bloques en su mesa'],
      ['k-logro', 'Niñas y niños de Inicial con trajes típicos en el Día del Logro'],
      ['i-aula', 'Aula de Inicial con niñas y niños en mesas de colores']
    ],
    primaria: [
      ['p-8071', 'Dos estudiantes de Primaria con su tangram en la tiendita del aula', '50% 30%'],
      ['p-8103', 'Estudiante de Primaria explicando su proyecto a su profesora y a un compañero', '50% 35%']
    ],
    // Retratos individuales: solo en recuadros secundarios (miniaturas)
    'kinder-retratos': [
      ['k-alfabeto', 'Niño de Inicial mostrando el abecedario que hizo con chapitas', '50% 30%'],
      ['k-aula', 'Niña de Inicial sonriendo con los brazos en alto en su aula', '50% 25%']
    ],
    'primaria-retratos': [
      ['p-8066', 'Estudiante de Primaria sonriendo junto a su proyecto del Día del Logro', '50% 25%'],
      ['p-8069', 'Estudiante de Primaria junto a su problema de matemática', '50% 25%'],
      ['p-8075', 'Estudiante de Primaria junto a la tienda que armó para aprender matemática', '50% 25%'],
      ['p-8087', 'Estudiante de Primaria presentando su proyecto sobre las palabras', '60% 30%'],
      ['p-8097', 'Estudiante de Primaria con su cordón de honor en el Día del Logro', '50% 25%'],
      ['p-8099', 'Estudiante de primer grado con su diploma del Día del Logro', '50% 25%'],
      ['p-8129', 'Estudiante de Primaria con su pasaporte de viaje por el Perú', '50% 30%'],
      ['p-8073', 'Estudiante de Primaria en la feria del Día del Logro', '50% 25%'],
      ['p-8090', 'Estudiante de Primaria frente a su mural de animales y palabras', '60% 30%']
    ],
    ciencias: [
      ['c-8135', 'Estudiante de Primaria con mandil exponiendo el aparato locomotor', '40% 35%'],
      ['c-8136', 'Estudiante de Primaria con mandil y micrófono explicando su proyecto de ciencias', '45% 30%']
    ],
    secundaria: [
      ['s-lab-quimica', 'Estudiantes de Secundaria con la tabla periódica en el laboratorio de química'],
      ['s-lab-anatomia', 'Estudiantes de Secundaria y su profesor con el modelo anatómico en el laboratorio'],
      ['s-biblioteca', 'Estudiantes de Secundaria leyendo en la biblioteca'],
      ['s-lab-pipeta', 'Profesor midiendo con una pipeta junto a estudiantes de Secundaria'],
      ['s-computo', 'Profesor acompañando a estudiantes de Secundaria en el laboratorio de cómputo']
    ],
    laboratorio: [
      ['s-lab-anatomia', 'Estudiantes y su profesor con el modelo anatómico en el laboratorio de ciencias'],
      ['s-lab-quimica', 'Estudiantes con la tabla periódica en el laboratorio de química'],
      ['s-lab-pipeta', 'Profesor midiendo con una pipeta junto a estudiantes en el laboratorio']
    ],
    computo: [
      ['s-computo', 'Profesor acompañando a estudiantes en el laboratorio de cómputo'],
      ['computo-sala', 'Laboratorio de cómputo con un estudiante en cada computadora']
    ],
    biblioteca: [
      ['s-biblioteca', 'Estudiantes leyendo en la biblioteca']
    ],
    deporte: [
      ['deporte-campo', 'Estudiantes en educación física en el campo deportivo']
    ],
    inicial: [
      ['i-kids-1', 'Espacio Kids de Inicial con módulos de espuma y casitas de colores'],
      ['i-kids-2', 'Módulos de espuma y casitas de madera en el patio de Inicial'],
      ['i-kids-3', 'Patio techado de Inicial con módulos de colores y casitas', '50% 60%'],
      ['i-kids-4', 'Pasillo de bienvenida del espacio Kids de Inicial']
    ],
    aulas: [
      ['i-aula', 'Aula de Inicial con niñas y niños en mesas de colores'],
      ['k-bloques', 'Niñas y niños de Inicial trabajando en su mesa de clase']
    ],
    // Portada del inicio: estudiantes aprendiendo en clase
    clase: [
      ['k-bloques', 'Niñas y niños de Inicial de La Católica armando bloques en su mesa'],
      ['s-lab-quimica', 'Estudiantes de Secundaria en el laboratorio de química de La Católica'],
      ['s-lab-anatomia', 'Estudiantes de Secundaria y su profesor en el laboratorio de ciencias de La Católica'],
      ['s-computo', 'Estudiantes de La Católica en el laboratorio de cómputo']
    ]
  };

  window.LC_GALLERY = [
    ['assets/img/fotos/deporte-campo.webp', 'Patio principal'],
    ['assets/img/fotos/i-kids-1.webp', 'Patio inicial'],
    ['assets/img/infra-area-recreativa.webp', 'Área recreativa'],
    ['assets/img/fotos/i-aula.webp', 'Aulas de clase'],
    ['assets/img/fotos/s-lab-anatomia.webp', 'Laboratorio de ciencias'],
    ['assets/img/infra-terraza.webp', 'Terraza'],
    ['assets/img/fotos/s-computo.webp', 'Laboratorio de cómputo'],
    ['assets/img/fotos/s-biblioteca.webp', 'Biblioteca']
  ];

  /* Profesores (Nosotros). PENDIENTE: nombres reales, fotos y datos de cada docente.
     Para poner la foto: foto: 'assets/img/docentes/archivo.webp'. Un campo vacío se muestra como “Por completar”. */
  window.LC_TEACHERS = [
    { nombre: 'Nombre por confirmar', cargo: 'Docente de Inicial', nivel: 'Inicial', local: 'Sede principal', cursos: 'Aula de Inicial', formacion: '', experiencia: '', frase: '' },
    { nombre: 'Nombre por confirmar', cargo: 'Docente de Inicial', nivel: 'Inicial', local: 'Católica Kids', cursos: 'Aula de Inicial', formacion: '', experiencia: '', frase: '' },
    { nombre: 'Nombre por confirmar', cargo: 'Tutor de Primaria', nivel: 'Primaria', local: 'Sede principal', cursos: 'Tutoría y áreas de Primaria', formacion: '', experiencia: '', frase: '' },
    { nombre: 'Nombre por confirmar', cargo: 'Docente de Inglés', nivel: 'Primaria y Secundaria', local: 'Sede principal', cursos: 'Inglés', formacion: '', experiencia: '', frase: '' },
    { nombre: 'Nombre por confirmar', cargo: 'Docente de Matemática', nivel: 'Secundaria', local: 'Sede principal', cursos: 'Matemática', formacion: '', experiencia: '', frase: '' },
    { nombre: 'Nombre por confirmar', cargo: 'Docente de Ciencia y Tecnología', nivel: 'Secundaria', local: 'Sede principal', cursos: 'Ciencia y Tecnología', formacion: '', experiencia: '', frase: '' },
    { nombre: 'Nombre por confirmar', cargo: 'Docente de Educación Física', nivel: 'Todos los niveles', local: 'Sede principal', cursos: 'Educación Física', formacion: '', experiencia: '', frase: '' },
    { nombre: 'Nombre por confirmar', cargo: 'Docente de Educación Religiosa', nivel: 'Todos los niveles', local: 'Sede principal', cursos: 'Educación Religiosa', formacion: '', experiencia: '', frase: '' }
  ];

  /* Admisión 2027 — Boletín Informativo 2027 (16/11/2026) y Calendarización 2027.
     Vacantes disponibles por grado (Inicial suma la Sede principal y Católica Kids). */
  window.LC_ADMISION = {
    year: 2027,
    openDate: '2027-01-01',       // presentación de solicitudes de estudiantes nuevos
    closeDate: '2027-02-15',      // fin de la asignación de vacantes y pago de matrícula
    startDate: '2027-03-08',
    email: 'contacto2027@iep-lacatolica.edu.pe',
    prices: { Inicial: 500, Primaria: 520, Secundaria: 540 },
    seatsByGrade: {
      Inicial: { '3 años': 36, '4 años': 12, '5 años': 10 },
      Primaria: { '1.º grado': 17, '2.º grado': 2, '3.º grado': 0, '4.º grado': 10, '5.º grado': 22, '6.º grado': 2 },
      Secundaria: { '1.º año': 5, '2.º año': 9, '3.º año': 16, '4.º año': 12, '5.º año': 1 }
    },
    seats: { Inicial: 58, Primaria: 53, Secundaria: 43 },
    classSize: { Inicial: '14 a 18', Primaria: '24', Secundaria: '24' },
    // Cronograma de matrícula para estudiantes nuevos (y ratificación de antiguos)
    phases: [
      { from: '2026-12-17', to: '2026-12-31', label: 'Ratificación de estudiantes antiguos', who: 'antiguos', note: 'Por Cubicol. Desde el 31 de diciembre se liberan las vacantes no ratificadas.' },
      { from: '2027-01-01', to: '2027-01-01', label: 'Presentación de solicitudes', note: 'Desde el 1 de enero recibimos las solicitudes de estudiantes nuevos.' },
      { from: '2027-01-04', to: '2027-02-08', label: 'Revisión de solicitudes', note: 'Revisamos cada solicitud y nos comunicamos con la familia.' },
      { from: '2027-01-04', to: '2027-02-15', label: 'Asignación de vacante y pago de matrícula', note: 'Con la vacante asignada, se paga la matrícula para asegurarla.' },
      { from: '2027-01-11', to: '2027-02-26', label: 'Entrega de documentos', note: 'DNI y, si viene de otro colegio, los documentos de traslado.' },
      { from: '2027-01-18', to: '2027-02-26', label: 'Registro en el SIAGIE', note: 'El colegio registra al estudiante en el sistema del Minedu.' }
    ],
    // Año escolar 2027
    year2027: {
      terms: [
        { name: 'I bimestre', from: '2027-03-08', to: '2027-05-14', units: 'Unidades I y II' },
        { name: 'II bimestre', from: '2027-05-17', to: '2027-07-23', units: 'Unidades III y IV' },
        { name: 'Vacaciones', from: '2027-07-26', to: '2027-08-11', rest: true },
        { name: 'III bimestre', from: '2027-08-12', to: '2027-10-12', units: 'Unidades V y VI' },
        { name: 'IV bimestre', from: '2027-10-13', to: '2027-12-17', units: 'Unidades VII y VIII' }
      ],
      events: [
        { date: '2027-03-08', label: 'Inicio de clases' },
        { date: '2027-03-29', label: 'Reunión general de padres de Inicial' },
        { date: '2027-03-30', label: 'Reunión general de padres de Primaria' },
        { date: '2027-03-31', label: 'Reunión general de padres de Secundaria' },
        { date: '2027-12-17', label: 'Último día de clases' },
        { date: '2027-12-20', label: 'Ceremonia de graduación' },
        { date: '2027-12-23', label: 'Clausura del año escolar' }
      ]
    },
    faq: [
      { q: '¿Cuánto cuesta la matrícula y la pensión?', k: 'precio costo cuesta mensualidad pagar pago monto cuota ingreso soles', a: 'En 2027 la matrícula y cada pensión cuestan lo mismo: S/ 500 en Inicial, S/ 520 en Primaria y S/ 540 en Secundaria. Son 10 pensiones, de marzo a diciembre. No cobramos cuota de ingreso.', link: '#inversion' },
      { q: '¿Cuándo vence cada pensión?', k: 'vencimiento fecha pago mes mensualidad plazo', a: 'El último día de cada mes, de marzo a noviembre. La de diciembre vence el 17 de diciembre, último día de clases. No se cobran pensiones adelantadas.', link: '#inversion' },
      { q: '¿Desde cuándo puedo solicitar una vacante?', k: 'inscripcion inscribir postular admision cuando empieza fecha separar', a: 'Desde el 1 de enero de 2027. La asignación de vacantes y el pago de la matrícula van del 4 de enero al 15 de febrero. Si nos deja sus datos hoy, le avisamos apenas se abra.', link: '#cronograma' },
      { q: '¿Qué documentos necesito?', k: 'requisitos papeles dni partida traslado ficha constancia', a: 'DNI del estudiante y de los padres o apoderado. Si viene de otro colegio: ficha única de matrícula, constancia de no adeudo, informe de progreso y constancia de comportamiento.', link: '#requisitos' },
      { q: '¿Cuál es el horario de clases?', k: 'hora horas entrada salida ingreso sale entran', a: 'Inicial de 8:15 a.m. a 1:00 p.m.; Primaria de 8:00 a.m. a 1:40 p.m.; Secundaria de 7:15 a.m. a 1:40 p.m. De 4.º a 6.º de Primaria, un día a la semana ingresan a las 7:15 a.m.' },
      { s: 3, q: '¿Cuántos alumnos hay por aula?', k: 'estudiantes salon cantidad ninos aula tamano', a: 'En Inicial, 14 en 3 y 4 años y 18 en 5 años. En Primaria y Secundaria, 24 por aula. Cada aula reserva 2 vacantes para estudiantes con necesidades educativas especiales.' },
      { q: '¿Qué edad debe tener para Inicial?', k: 'edad anos inicial nido kinder pequeno', a: 'Inicial recibe a niñas y niños de 3, 4 y 5 años. Funciona en dos locales: la sede principal de Jr. Tarapacá 634 y Católica Kids, en Pasaje San Martín.' },
      { q: '¿Hay que comprar libros?', k: 'libros utiles material lista textos', a: 'Solo el libro de inglés, y los padres participan en su elección. El material educativo se entrega durante el I bimestre y los útiles se piden de forma progresiva.' },
      { s: 5, q: '¿Cuándo inician las clases?', k: 'inicio empiezan comienzan fin terminan vacaciones calendario', a: 'Empiezan el 8 de marzo y terminan el 17 de diciembre de 2027. La clausura es el 23 de diciembre. Las vacaciones de medio año son del 26 de julio al 11 de agosto.', link: '#calendario' },
      { s: 1, q: '¿Dónde queda el colegio?', k: 'direccion ubicacion ubicados sede sedes local mapa llegar queda', a: 'Tenemos dos sedes en Cajamarca. La sede principal está en Jr. Tarapacá 634 (Inicial, Primaria y Secundaria). Católica Kids, el local de Inicial, está en Pasaje San Martín.', link: '#ubicacion' },
      { q: '¿Cuántas vacantes quedan?', k: 'vacantes cupos disponibles quedan lugar espacio', a: 'Para 2027 hay {total} vacantes para estudiantes nuevos: {Inicial} en Inicial, {Primaria} en Primaria y {Secundaria} en Secundaria.', link: '#vacantes' },
      { q: '¿Cómo entro a Cubicol?', k: 'cubicol intranet plataforma notas asistencia usuario contrasena clave ingresar', a: 'Cubicol es la plataforma del colegio para ver notas, asistencia y comunicados, y ratificar la matrícula. Ingrese con el usuario que le dio el colegio. Si no lo tiene, pídalo por WhatsApp.', link: 'https://iep-lacatolica.cubicol.pe/principal/login' },
      { s: 2, q: '¿Cuántas sedes hay en Inicial?', k: 'sedes sede local locales nido kinder', a: 'Dos. Inicial funciona en la sede principal, Jr. Tarapacá 634, y en Católica Kids, Pasaje San Martín. Primaria y Secundaria están en la sede principal.', link: '#ubicacion' },
      { s: 4, q: '¿Cuál es el teléfono?', k: 'telefono numero celular llamar contacto whatsapp correo comunicarme', a: 'Llámenos o escríbanos por WhatsApp al 944 795 791. También puede escribir a contacto2027@iep-lacatolica.edu.pe.' },
      { s: 6, q: '¿Hay cursos vacacionales?', k: 'cursos vacacional vacacionales vacaciones utiles verano ciclo semillero preuniversitario enero febrero', a: 'Sí: Vacaciones útiles 2027 desde el lunes 4 de enero, en Jr. Tarapacá 634. Primaria (1.º a 6.º) S/ 500 o S/ 450 con pronto pago hasta el 31 de diciembre; Secundaria con Semilleros y Ciclo Preuniversitario. Vea programas, horarios e inscripción:', link: 'vacaciones.html' },
      { s: 7, q: '¿Dictan talleres?', k: 'taller talleres dictan extracurricular deporte deportes futbol voley zumba arte dibujo pintura musica danza oratoria', a: 'Sí. Talleres deportivos (fútbol, vóley mixto y zumba), culturales (dibujo y pintura, música, danza tradicional, oratoria y liderazgo) y concursos escolares.', link: 'propuesta.html#talleres' },
      { q: '¿Puedo visitar el colegio antes de matricular?', k: 'visita conocer recorrido cita instalaciones', a: 'Sí. Escríbanos por WhatsApp y coordinamos una visita.' }
    ]
  };
})();
