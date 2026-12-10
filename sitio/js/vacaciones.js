/* “La Católica” — Vacaciones útiles 2027 (Primaria, Secundaria y Ciclo Preuniversitario).
   Datos tomados de los documentos del colegio. Funciones puras (probadas con `node --test tests/`)
   + interfaz que solo corre en el navegador: buscador por grado, horario, calendario,
   cuenta regresiva del pronto pago y formulario de inscripción que abre WhatsApp. */
(function () {
  'use strict';

  var WA = 'https://wa.me/51944795791';
  var EARLY_END = new Date(2026, 11, 31, 23, 59, 59); // Pronto pago: hasta el 31 de diciembre
  var START = new Date(2027, 0, 4, 8, 0, 0);          // Inicio de clases: lunes 4 de enero
  var HOLIDAY = '2027-02-08';                          // Feriado: lunes 8 de febrero

  /* Áreas: dan el color de cada curso en el horario */
  var AREA = {
    'Comunicación': 'letras', 'Plan Lector': 'letras', 'Lenguaje y Gramática': 'letras', 'Lenguaje': 'letras',
    'Raz. Verbal': 'letras', 'Historia y Geografía': 'letras',
    'Ciencia y Tecnología': 'ciencias', 'Química': 'ciencias', 'Química I': 'ciencias', 'Física': 'ciencias', 'Biología': 'ciencias',
    'Raz. Matemático': 'mate', 'Aritmética': 'mate', 'Geometría': 'mate', 'Geometría I': 'mate', 'Geometría II': 'mate',
    'Álgebra': 'mate', 'Trigonometría': 'mate', 'Lógica': 'mate'
  };

  var PER_P = [['8:30', '9:20'], ['9:20', '10:10'], ['10:10', '11:00'], ['11:20', '12:10'], ['12:10', '1:00']];
  var PER_S = [['7:40', '8:30'], ['8:30', '9:20'], ['9:20', '10:10'], ['10:10', '11:00'], ['11:20', '12:10'], ['12:10', '1:00']];
  var BRK_P = { after: 2, label: 'Recreo', t: '11:00 – 11:20' };
  var BRK_S = { after: 3, label: 'Receso', t: '11:00 – 11:20' };
  var CURSOS_P23 = [
    { area: 'letras', name: 'Letras', items: ['Lenguaje y Gramática'] },
    { area: 'mate', name: 'Matemática', items: ['Razonamiento Matemático', 'Aritmética', 'Geometría', 'Álgebra'] },
    { area: 'ciencias', name: 'Ciencias', items: ['Física', 'Química'] }
  ];
  /* Horario: [curso, primer bloque, cuántos bloques seguidos]. Primaria según el documento 2027 más reciente
     (el mismo horario para 3.º–4.º y 5.º–6.º). */
  function prim23() {
    return {
      Lunes: [['Lenguaje y Gramática', 0, 3], ['Física', 3, 2]],
      'Miércoles': [['Raz. Matemático', 0, 2], ['Geometría', 2, 1], ['Álgebra', 3, 2]],
      Viernes: [['Química', 0, 2], ['Geometría', 2, 1], ['Aritmética', 3, 2]]
    };
  }
  var SEDE_P = 'Jr. Tarapacá 634 (local principal)';
  var SEDE_I = 'Sede San Martín (Pasaje San Martín)';

  var PROGRAMS = {
    huellitas: {
      level: 'Inicial', name: 'Mis primeras huellitas', who: 'niñas y niños de 2 años', kicker: 'Estimulación temprana',
      focus: 'Su hijo de 2 años va a despegar este verano.',
      days: 'Lunes, miércoles y viernes', hours: '9:00 – 11:30 a. m.', weeks: 7, end: '2027-02-19', wd: [1, 3, 5],
      price: 350, place: SEDE_I, photo: 'assets/img/fotos/i-kids-1.webp',
      work: [
        ['ph-chat-circle-dots', 'Lenguaje', 'Que hable con claridad y se exprese sin frustrarse.'],
        ['ph-hand', 'Motricidad', 'Manos listas para escribir, cuerpo listo para moverse.'],
        ['ph-sneaker', 'Independencia', 'Que coma solo, vaya al baño solo y se vista solo.'],
        ['ph-smiley', 'Social', 'Que haga amigos, comparta y pierda el miedo.']
      ]
    },
    genios: {
      level: 'Inicial', name: 'Pequeños genios', who: 'niñas y niños de 3 a 5 años', kicker: 'Reforzamiento y estimulación lúdica',
      focus: 'No es solo cuidarlo: es adelantarlo. Aulas especializadas por materias.',
      days: 'Lunes, miércoles y viernes', hours: '8:30 a. m. – 12:30 p. m.', weeks: 7, end: '2027-02-19', wd: [1, 3, 5],
      price: 400, place: SEDE_I, photo: 'assets/img/fotos/k-bloques.webp', extra: 'Incluye todos los materiales.',
      work: [
        ['ph-calculator', 'Matemática', ''],
        ['ph-book-open-text', 'Comunicación', ''],
        ['ph-plant', 'Ciencias', ''],
        ['ph-hand', 'Motricidad', '']
      ]
    },
    prim1: {
      level: 'Primaria', name: 'Programa 1', who: '1.º y 2.º grado de Primaria', kicker: 'Reforzamiento académico',
      focus: 'Enfoque en lectoescritura y base matemática.',
      days: 'Lunes, miércoles y viernes', hours: '8:30 a. m. – 1:00 p. m.', weeks: 6, end: '2027-02-15', wd: [1, 3, 5],
      price: 500, place: SEDE_P, photo: 'assets/img/fotos/p-8069.webp',
      courses: [
        { area: 'letras', name: 'Comunicación', items: ['Escritura', 'Plan Lector', 'Ortografía'] },
        { area: 'ciencias', name: 'Ciencias', items: ['Ciencia y Tecnología'] },
        { area: 'mate', name: 'Matemática', items: ['Raz. Matemático', 'Geometría', 'Álgebra', 'Aritmética'] }
      ],
      periods: PER_P, brk: BRK_P,
      sched: {
        Lunes: [['Comunicación', 0, 3], ['Raz. Matemático', 3, 2]],
        'Miércoles': [['Ciencia y Tecnología', 0, 3], ['Aritmética', 3, 2]],
        Viernes: [['Comunicación', 0, 1], ['Álgebra', 1, 2], ['Geometría', 3, 2]]
      }
    },
    prim2: {
      level: 'Primaria', name: 'Programa 2', who: '3.º y 4.º grado de Primaria', kicker: 'Reforzamiento académico',
      focus: 'Nivelación y adelanto escolar en ciencias y letras para un excelente desempeño en 2027.',
      days: 'Lunes, miércoles y viernes', hours: '8:30 a. m. – 1:00 p. m.', weeks: 6, end: '2027-02-15', wd: [1, 3, 5],
      price: 500, place: SEDE_P, photo: 'assets/img/fotos/p-8087.webp',
      courses: CURSOS_P23, periods: PER_P, brk: BRK_P, sched: prim23()
    },
    prim3: {
      level: 'Primaria', name: 'Programa 3', who: '5.º y 6.º grado de Primaria', kicker: 'Reforzamiento académico',
      focus: 'Nivelación y adelanto escolar en ciencias y letras para un excelente desempeño en 2027.',
      days: 'Lunes, miércoles y viernes', hours: '8:30 a. m. – 1:00 p. m.', weeks: 6, end: '2027-02-15', wd: [1, 3, 5],
      price: 500, place: SEDE_P, photo: 'assets/img/fotos/p-8103.webp',
      courses: CURSOS_P23, periods: PER_P, brk: BRK_P, sched: prim23()
    },
    sem1: {
      level: 'Secundaria', name: 'Semillero 1', who: '1.º y 2.º año de Secundaria', kicker: 'Metodología preuniversitaria',
      focus: 'Sienta bases sólidas en ciencias y letras con metodología preuniversitaria.',
      days: 'Lunes, miércoles y viernes', hours: '7:40 a. m. – 1:00 p. m.', sim: 'Sábados, 8:00 – 10:00 a. m.',
      weeks: 7, end: '2027-02-19', wd: [1, 3, 5], price: 550, place: SEDE_P, photo: 'assets/img/fotos/s-lab-quimica.webp',
      courses: [
        { area: 'mate', name: 'Matemática', items: ['Álgebra', 'Aritmética', 'Geometría', 'Trigonometría', 'Raz. Matemático'] },
        { area: 'ciencias', name: 'Ciencias', items: ['Física', 'Química', 'Biología'] },
        { area: 'letras', name: 'Letras', items: ['Lenguaje'] }
      ],
      periods: PER_S, brk: BRK_S,
      sched: {
        Lunes: [['Álgebra', 0, 2], ['Biología', 2, 2], ['Trigonometría', 4, 2]],
        'Miércoles': [['Lenguaje', 0, 2], ['Geometría', 2, 2], ['Física', 4, 2]],
        Viernes: [['Aritmética', 0, 2], ['Raz. Matemático', 2, 2], ['Química', 4, 2]]
      }
    },
    sem2: {
      level: 'Secundaria', name: 'Semillero 2', who: '3.º y 4.º año de Secundaria', kicker: 'Mayor exigencia académica',
      focus: 'Cinco días de clases a la semana, por la misma inversión que Semillero 1.',
      days: 'Lunes a viernes', hours: '7:40 a. m. – 1:00 p. m. (martes y jueves, salida 11:00 a. m.)', sim: 'Sábados, 8:00 – 10:30 a. m.',
      weeks: 7, end: '2027-02-19', wd: [1, 2, 3, 4, 5], price: 550, place: SEDE_P, short: ['Martes', 'Jueves'], photo: 'assets/img/fotos/s-lab-pipeta.webp',
      courses: [
        { area: 'mate', name: 'Matemática', items: ['Álgebra', 'Aritmética', 'Geometría I', 'Geometría II', 'Trigonometría', 'Raz. Matemático', 'Lógica'] },
        { area: 'ciencias', name: 'Ciencias', items: ['Química I', 'Física', 'Biología'] },
        { area: 'letras', name: 'Letras', items: ['Lenguaje', 'Raz. Verbal', 'Historia y Geografía'] }
      ],
      periods: PER_S, brk: BRK_S,
      sched: {
        Lunes: [['Química I', 0, 2], ['Álgebra', 2, 2], ['Lógica', 4, 2]],
        Martes: [['Lenguaje', 0, 2], ['Raz. Matemático', 2, 2]],
        'Miércoles': [['Geometría I', 0, 2], ['Biología', 2, 2], ['Aritmética', 4, 2]],
        Jueves: [['Raz. Verbal', 0, 2], ['Trigonometría', 2, 2]],
        Viernes: [['Geometría II', 0, 2], ['Historia y Geografía', 2, 2], ['Física', 4, 2]]
      }
    },
    pre: {
      level: 'Secundaria', name: 'Ciclo Preuniversitario', who: '5.º año de Secundaria y egresados', kicker: 'Ciclo intensivo',
      focus: 'Preparación integral de alto rendimiento, enfocada en el ingreso directo a la universidad.',
      days: 'Lunes a viernes, doble turno', hours: '7:30 a. m. – 1:00 p. m. y 3:30 – 7:00 p. m.', sim: 'Sábados, con cuadro de méritos',
      weeks: 8, end: '2027-02-26', wd: [1, 2, 3, 4, 5], price: 850, cuotas: true, place: SEDE_P, photo: 'assets/img/fotos/s-biblioteca.webp',
      courses: [
        { area: 'ciencias', name: 'Ciencias', items: [] },
        { area: 'mate', name: 'Matemáticas', items: [] },
        { area: 'letras', name: 'Letras', items: [] },
        { area: 'apt', name: 'Aptitud Académica', items: [] }
      ],
      turnos: [
        { t: 'Turno mañana', h: '7:30 a. m. – 1:00 p. m.', d: 'Clases teóricas y resolución de problemas por áreas: Ciencias, Matemáticas, Letras y Aptitud Académica.' },
        { t: 'Turno tarde', h: '3:30 – 7:00 p. m.', d: 'Seminarios prácticos, talleres de reforzamiento, maratones académicas y asesoría personalizada.' },
        { t: 'Sábados', h: 'Examen simulacro', d: 'Examen tipo admisión con publicación del cuadro de méritos.' }
      ]
    }
  };

  var GRADES = [
    { id: 'i2', label: '2 años', level: 'Inicial', prog: 'huellitas' },
    { id: 'i3', label: '3 años', level: 'Inicial', prog: 'genios' },
    { id: 'i4', label: '4 años', level: 'Inicial', prog: 'genios' },
    { id: 'i5', label: '5 años', level: 'Inicial', prog: 'genios' },
    { id: 'p1', label: '1.º grado', level: 'Primaria', prog: 'prim1' },
    { id: 'p2', label: '2.º grado', level: 'Primaria', prog: 'prim1' },
    { id: 'p3', label: '3.º grado', level: 'Primaria', prog: 'prim2' },
    { id: 'p4', label: '4.º grado', level: 'Primaria', prog: 'prim2' },
    { id: 'p5', label: '5.º grado', level: 'Primaria', prog: 'prim3' },
    { id: 'p6', label: '6.º grado', level: 'Primaria', prog: 'prim3' },
    { id: 's1', label: '1.º año', level: 'Secundaria', prog: 'sem1' },
    { id: 's2', label: '2.º año', level: 'Secundaria', prog: 'sem1' },
    { id: 's3', label: '3.º año', level: 'Secundaria', prog: 'sem2' },
    { id: 's4', label: '4.º año', level: 'Secundaria', prog: 'sem2' },
    { id: 's5', label: '5.º año', level: 'Secundaria', prog: 'pre' },
    { id: 'eg', label: 'Egresado', level: 'Secundaria', prog: 'pre' }
  ];

  /* Talleres de verano. per: 'al mes' solo donde el documento dice que el cobro es mensual. */
  var TALLERES = [
    { id: 'primeras', group: 'Inicial', icon: 'ph-sun', name: 'Mis primeras vacaciones', who: '3 y 4 años', place: SEDE_I,
      focus: 'Juego sensorial, lenguaje, autonomía y motricidad fina.',
      slots: [{ d: 'Martes y jueves', h: '9:00 – 10:30 a. m.' }], price: 230, per: 'al mes', sessions: '8 sesiones al mes · desde la semana del 4 de enero' },
    { id: 'hablo', group: 'Inicial', icon: 'ph-chat-circle-text', name: 'Hablo feliz', sub: 'Habilidades comunicativas', who: '3, 4 y 5 años', place: SEDE_I, tag: 'Con psicóloga',
      focus: 'Taller para niñas y niños de Inicial, a cargo de una psicóloga.',
      by: 'Psicóloga Roxana Asencio', incl: 'Material e informes semanales', promo: 'Promociones para estudiantes de Católica Kids: consúltelas por WhatsApp.',
      items: ['Pronunciación clara (R, S, L, RR y trabadas)', 'Que arme oraciones completas', 'Que cuente lo que hizo en el cole sin trabarse', 'Vocabulario y comprensión', 'Ejercicios de soplo y praxias, jugando'],
      slots: [{ d: 'Martes y jueves', h: '11:00 a. m. – 12:15 p. m.' }], price: 250, per: 'al mes', sessions: '8 sesiones al mes · inicio: 4 de enero' },
    { id: 'computo', group: 'Primaria y Secundaria', icon: 'ph-desktop', name: 'Computación', who: 'Primaria y Secundaria', place: SEDE_P,
      slots: [{ who: 'Primaria', d: 'Martes', h: '8:30 – 11:00 a. m.' }, { who: 'Secundaria', d: 'Jueves', h: '8:30 – 11:00 a. m.' }], price: 110, per: '' },
    { id: 'ingles', group: 'Primaria y Secundaria', icon: 'ph-translate', name: 'Inglés', who: 'Primaria y Secundaria', place: SEDE_P,
      slots: [{ who: 'Primaria', d: 'Martes', h: '11:00 a. m. – 1:00 p. m.' }, { who: 'Secundaria', d: 'Jueves', h: '11:00 a. m. – 1:00 p. m.' }], price: 100, per: '' },
    { id: 'futbol', group: 'Primaria y Secundaria', icon: 'ph-soccer-ball', name: 'Fútbol', who: 'Niños y jóvenes', place: SEDE_P,
      slots: [{ who: 'Niños', d: 'Martes y jueves', h: '9:00 – 10:30 a. m.' }, { who: 'Jóvenes', d: 'Martes y jueves', h: '10:30 a. m. – 12:00 m.' }], price: 80, per: '', sessions: '8 sesiones al mes' },
    { id: 'musica', group: 'Primaria y Secundaria', icon: 'ph-music-notes', name: 'Música', who: 'Primaria y Secundaria', place: SEDE_P,
      slots: [{ d: 'Martes y jueves', h: '4:00 – 5:30 p. m.' }], price: 120, per: '', sessions: '8 sesiones al mes' },
    { id: 'danza', group: 'Primaria y Secundaria', icon: 'ph-person-simple-tai-chi', name: 'Danza', who: 'Niños y jóvenes', place: SEDE_P,
      slots: [{ who: 'Niños', d: 'Lunes y miércoles', h: '4:00 – 5:30 p. m.' }, { who: 'Jóvenes', d: 'Lunes y miércoles', h: '5:30 – 7:00 p. m.' }], price: 80, per: 'al mes', sessions: '8 sesiones al mes' },
    { id: 'memoria', group: 'Primaria y Secundaria', icon: 'ph-brain', name: 'Memoria, atención y concentración', who: 'Niños y jóvenes', place: SEDE_P, tag: 'Con psicóloga',
      slots: [{ who: 'Jóvenes', d: 'Martes y jueves', h: '9:00 – 10:30 a. m.' }, { who: 'Niños', d: 'Martes y jueves', h: '10:30 a. m. – 12:00 m.' }], price: 200, per: 'al mes', sessions: '8 sesiones al mes · materiales incluidos' }
  ];
  function taller(id) {
    for (var i = 0; i < TALLERES.length; i++) if (TALLERES[i].id === id) return TALLERES[i];
    return null;
  }
  function tallerPrice(t) { return 'S/ ' + t.price + (t.per ? ' ' + t.per : ''); }

  function grade(id) {
    for (var i = 0; i < GRADES.length; i++) if (GRADES[i].id === id) return GRADES[i];
    return null;
  }
  function programFor(id) { var g = grade(id); return g ? g.prog : null; }
  function gradeName(id) {
    var g = grade(id);
    if (!g) return '';
    if (g.level === 'Inicial') return g.label + ' (Inicial)';
    return g.id === 'eg' ? 'Egresado de Secundaria' : g.label + ' de ' + g.level;
  }

  /* Precio por estudiante.
     Inicial: precio fijo (los documentos no indican pronto pago ni descuento por hermanos).
     Primaria: S/ 500; S/ 450 con pronto pago (hasta el 31/12) o si se inscriben 2 o más (hermanos o amigos). No se suman.
     Secundaria: precio del ciclo; S/ 50 menos con pronto pago; con 2 o más estudiantes hay precio especial (lo confirma el colegio). */
  function priceFor(progId, now, count) {
    var p = PROGRAMS[progId];
    if (!p) return null;
    var early = now <= EARLY_END, group = (count || 1) >= 2;
    if (p.level === 'Inicial') return { base: p.price, price: p.price, reason: '', special: false };
    if (p.level === 'Primaria') {
      var off = early || group;
      return { base: p.price, price: off ? 450 : p.price, reason: early ? 'pronto' : (group ? 'grupo' : ''), special: false };
    }
    return { base: p.price, price: early ? p.price - 50 : p.price, reason: early ? 'pronto' : '', special: group };
  }

  function quote(kids, now) {
    var list = (kids || []).filter(function (k) { return programFor(k.grade); });
    var items = list.map(function (k) {
      var prog = programFor(k.grade);
      return { name: k.name || '', grade: k.grade, prog: prog, p: priceFor(prog, now, list.length) };
    });
    var total = 0, base = 0, special = false;
    items.forEach(function (it) { total += it.p.price; base += it.p.base; special = special || it.p.special; });
    return { items: items, total: total, saving: base - total, special: special };
  }

  /* Fase de la campaña: pronto pago → inscripciones → en curso → terminado */
  function phase(now) {
    if (now <= EARLY_END) return 'pronto';
    if (now < START) return 'abiertas';
    if (now <= new Date(2027, 1, 26, 23, 59, 59)) return 'curso';
    return 'fin';
  }
  function countdown(now, to) {
    var ms = Math.max(0, to - now);
    return { ms: ms, d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 };
  }

  function iso(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  /* Días del ciclo: clase, recuperación (Primaria recupera el feriado el lunes 15) y simulacro (sábados, Secundaria) */
  function classDays(progId) {
    var p = PROGRAMS[progId], out = [];
    if (!p) return out;
    var d = new Date(2027, 0, 4), last = p.end;
    for (; iso(d) <= last; d.setDate(d.getDate() + 1)) {
      var k = iso(d), wd = d.getDay();
      if (k === HOLIDAY) continue;
      if (p.wd.indexOf(wd) >= 0) out.push({ date: k, type: (p.level === 'Primaria' && k === p.end) ? 'recup' : 'clase' });
      else if (wd === 6 && p.sim) out.push({ date: k, type: 'sim' });
    }
    if (p.sim) { // simulacro semanal: el último es el sábado que sigue a la última semana de clases
      var e = new Date(last + 'T12:00:00'); e.setDate(e.getDate() + 1);
      if (e.getDay() === 6) out.push({ date: iso(e), type: 'sim' });
    }
    return out;
  }

  function soles(n) { return 'S/ ' + n; }

  function waText(f, now) {
    var q = quote(f.kids, now);
    var lines = ['Hola, deseo inscribir ' + (q.items.length > 1 ? 'a mis hijos' : 'a mi hijo(a)') + ' en Vacaciones útiles 2027 de “La Católica”.',
      'Padre, madre o apoderado: ' + f.padre];
    q.items.forEach(function (it, i) {
      var p = PROGRAMS[it.prog];
      lines.push((i + 1) + '. ' + it.name + ' — ' + gradeName(it.grade) + ' → ' + p.name + ' (' + soles(it.p.price) + ')');
    });
    var extra = q.items.some(function (it) { return it.p.reason === 'pronto'; }) ? ' con pronto pago' : (q.items.some(function (it) { return it.p.reason === 'grupo'; }) ? ' con descuento por hermanos o amigos' : '');
    lines.push('Total referencial: ' + soles(q.total) + extra + '.');
    if (q.special) lines.push('Somos 2 o más estudiantes: quisiera conocer el precio especial de Secundaria.');
    var tl = (f.talleres || []).map(taller).filter(Boolean);
    if (tl.length) lines.push('También me interesan estos talleres: ' + tl.map(function (t) { return t.name + ' (' + tallerPrice(t) + ')'; }).join(', ') + '.');
    lines.push('¿Me indican cómo realizar el pago para asegurar la vacante?');
    return lines.join('\n');
  }

  var LCVac = {
    PROGRAMS: PROGRAMS, GRADES: GRADES, TALLERES: TALLERES, AREA: AREA, WA: WA, EARLY_END: EARLY_END, START: START, HOLIDAY: HOLIDAY,
    programFor: programFor, gradeName: gradeName, priceFor: priceFor, quote: quote, phase: phase,
    countdown: countdown, classDays: classDays, waText: waText
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = LCVac; return; }
  window.LCVac = LCVac;

  /* =====================================================================
     Interfaz (solo navegador)
     ===================================================================== */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var html = document.documentElement;
  function full() { return html.classList.contains('motion-full'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function now() { return new Date(); }
  var state = { grade: 'p3' };

  /* ---------- Fase y cuenta regresiva ---------- */
  function initPhase() {
    var ph = phase(now());
    html.setAttribute('data-vu-phase', ph);
    $$('[data-vu-when]').forEach(function (el) { el.hidden = el.getAttribute('data-vu-when').split(' ').indexOf(ph) < 0; });
    var boxes = $$('[data-vu-count]');
    if (!boxes.length) return;
    function tick() {
      var t = now(), to = phase(t) === 'pronto' ? EARLY_END : START, c = countdown(t, to);
      boxes.forEach(function (b) {
        ['d', 'h', 'm', 's'].forEach(function (k) {
          var el = $('[data-u="' + k + '"]', b);
          if (!el) return;
          var v = k === 'd' ? String(c.d) : ('0' + c[k]).slice(-2);
          if (el.textContent !== v) {
            el.textContent = v;
            if (full() && k !== 's') { el.classList.remove('is-tick'); void el.offsetWidth; el.classList.add('is-tick'); }
          }
        });
      });
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Buscador por grado → programa ---------- */
  function areaOf(c) { return AREA[c] || 'mate'; }

  function scheduleTable(p) {
    var days = Object.keys(p.sched), rows = [];
    var occ = days.map(function () { return []; });
    for (var r = 0; r < p.periods.length; r++) {
      var cells = '<th scope="row">' + p.periods[r][0] + '<span> – ' + p.periods[r][1] + '</span></th>';
      days.forEach(function (day, di) {
        if (occ[di][r]) return;
        var b = p.sched[day].filter(function (x) { return x[1] === r; })[0];
        if (b) {
          for (var k = 0; k < b[2]; k++) occ[di][r + k] = true;
          cells += '<td rowspan="' + b[2] + '"><span class="vu-blk vu-blk--' + areaOf(b[0]) + '" style="--i:' + (di + r) + '">' + esc(b[0]) + '</span></td>';
        } else {
          var tuesdayOut = (p.short || []).indexOf(day) >= 0 && r >= p.brk.after + 1;
          if (tuesdayOut) {
            var span = p.periods.length - r;
            for (var j = 0; j < span; j++) occ[di][r + j] = true;
            cells += '<td rowspan="' + span + '"><span class="vu-blk vu-blk--out">Salida 11:00</span></td>';
          } else { // bloque libre: se une con los siguientes libres del mismo tramo (antes o después del recreo)
            var run = 1, stop = r <= p.brk.after ? p.brk.after : p.periods.length - 1;
            while (r + run <= stop && !p.sched[day].some(function (x) { return x[1] === r + run; })) run++;
            for (var q = 0; q < run; q++) occ[di][r + q] = true;
            cells += '<td rowspan="' + run + '"><span class="vu-blk vu-blk--free" aria-label="Sin curso">—</span></td>';
          }
        }
      });
      rows.push('<tr>' + cells + '</tr>');
      if (r === p.brk.after) rows.push('<tr class="vu-brk"><th scope="row">' + p.brk.t + '</th><td colspan="' + days.length + '">' + p.brk.label + '</td></tr>');
    }
    return '<div class="vu-table-wrap"><table class="vu-table vu-table--' + days.length + '"><caption class="visually-hidden">Horario de ' + esc(p.name) + '</caption>' +
      '<thead><tr><th scope="col">Hora</th>' + days.map(function (d) { return '<th scope="col">' + d + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.join('') + '</tbody></table></div>';
  }

  function scheduleDays(p) {
    var days = Object.keys(p.sched);
    var tabs = days.map(function (d, i) {
      return '<button type="button" class="vu-day' + (i === 0 ? ' is-on' : '') + '" aria-pressed="' + (i === 0) + '" data-day="' + i + '">' + d.slice(0, 3) + '</button>';
    }).join('');
    var lists = days.map(function (d, i) {
      var brkDone = false, items = p.sched[d].map(function (b, k) {
        var from = p.periods[b[1]][0], to = p.periods[b[1] + b[2] - 1][1], pre = '';
        if (!brkDone && b[1] > p.brk.after) { brkDone = true; pre = '<li class="vu-slot vu-slot--brk"><span class="vu-slot__t">' + p.brk.t + '</span><b>' + p.brk.label + '</b></li>'; }
        return pre + '<li class="vu-slot vu-slot--' + areaOf(b[0]) + '" style="--i:' + k + '"><span class="vu-slot__t">' + from + ' – ' + to + '</span><b>' + esc(b[0]) + '</b></li>';
      }).join('');
      if ((p.short || []).indexOf(d) >= 0) items += '<li class="vu-slot vu-slot--out"><span class="vu-slot__t">11:00</span><b>Salida</b></li>';
      return '<ol class="vu-dlist"' + (i ? ' hidden' : '') + ' data-dlist="' + i + '" aria-label="' + d + '">' + items + '</ol>';
    }).join('');
    return '<div class="vu-days"><div class="vu-days__tabs" role="group" aria-label="Día">' + tabs + '</div>' + lists + '</div>';
  }

  function renderProgram(id, animate) {
    var host = $('[data-vu-prog]');
    if (!host) return;
    var g = grade(id), pid = g.prog, p = PROGRAMS[pid], pr = priceFor(pid, now(), 1);
    var courses = (p.courses || []).map(function (c) {
      return '<li class="vu-area vu-area--' + c.area + '"><b>' + c.name + '</b>' + (c.items.length ? '<span>' + c.items.map(esc).join(' · ') + '</span>' : '') + '</li>';
    }).join('');
    var facts = [
      ['ph-calendar-dots', 'Días', p.days],
      ['ph-clock', 'Horario', p.hours],
      ['ph-hourglass-medium', 'Duración', p.weeks + ' semanas · del 4 de enero al ' + (pid === 'pre' ? 'cierre del ciclo' : (p.level === 'Primaria' ? 'lunes 15 de febrero' : 'viernes 19 de febrero'))],
      ['ph-map-pin', 'Lugar', p.place]
    ];
    if (p.sim) facts.push(['ph-exam', 'Examen simulacro', p.sim]);
    var priceHtml = '<div class="vu-price">' +
      (pr.price < pr.base ? '<s>' + soles(pr.base) + '</s>' : '') +
      '<b>' + soles(pr.price) + '</b><span>' + p.weeks + ' semanas completas' + (p.cuotas ? ' · consulte el pago en 2 cuotas' : '') + (p.extra ? ' · ' + esc(p.extra) : '') + '</span>' +
      (pr.reason === 'pronto' ? '<em><i class="ph-fill ph-lightning" aria-hidden="true"></i>Precio de pronto pago hasta el 31 de diciembre</em>' : '') +
      '</div>';
    var body = p.work
      ? '<ul class="vu-work">' + p.work.map(function (w, i) { return '<li style="--i:' + i + '"><i class="ph-fill ' + w[0] + '" aria-hidden="true"></i><span><b>' + esc(w[1]) + '</b>' + (w[2] ? esc(w[2]) : '') + '</span></li>'; }).join('') + '</ul>'
      : p.turnos
      ? '<ol class="vu-turnos">' + p.turnos.map(function (t, i) { return '<li style="--i:' + i + '"><span class="vu-turnos__h">' + esc(t.h) + '</span><b>' + esc(t.t) + '</b><p>' + esc(t.d) + '</p></li>'; }).join('') + '</ol>'
      : scheduleTable(p) + scheduleDays(p) + '<p class="vu-note">El horario puede presentar ligeras variaciones, manteniendo siempre la totalidad de los cursos.</p>';

    var markup =
      '<div class="vu-prog__head">' +
        '<figure class="vu-prog__photo"><img src="' + p.photo.replace(/\.webp$/, '-sm.webp') + '" srcset="' + p.photo.replace(/\.webp$/, '-sm.webp') + ' 640w, ' + p.photo + ' 1200w" sizes="(min-width: 820px) 300px, 90vw" alt="" width="640" height="480" loading="lazy" decoding="async"></figure>' +
        '<div class="vu-prog__intro">' +
          '<p class="vu-prog__kicker">' + esc(p.kicker) + ' · ' + esc(p.who) + '</p>' +
          '<h3 class="vu-prog__name">' + esc(p.name) + '</h3>' +
          '<p class="vu-prog__focus">' + esc(p.focus) + '</p>' +
          '<ul class="vu-facts">' + facts.map(function (f) { return '<li><i class="ph-fill ' + f[0] + '" aria-hidden="true"></i><span><small>' + f[1] + '</small>' + esc(f[2]) + '</span></li>'; }).join('') + '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="vu-prog__grid">' +
        '<div><h4 class="vu-sub">' + (p.work ? '¿Qué trabajamos?' : p.turnos ? 'Cómo es la semana' : 'Horario semanal') + '</h4>' + body + '</div>' +
        '<aside class="vu-prog__side">' +
          (courses ? '<h4 class="vu-sub">Cursos</h4><ul class="vu-areas">' + courses + '</ul>' : '') +
          priceHtml +
          '<a class="btn btn--gold btn--xl btn--shine vu-prog__cta" href="#inscripcion" data-vu-enroll>Inscribir en ' + esc(p.name) + ' <i class="ph-fill ph-arrow-right" aria-hidden="true"></i></a>' +
        '</aside>' +
      '</div>';

    function swap() {
      host.innerHTML = markup;
      host.setAttribute('data-level', p.level.toLowerCase());
      host.classList.remove('is-out');
      if (animate && full()) { host.classList.add('is-in'); requestAnimationFrame(function () { requestAnimationFrame(function () { host.classList.remove('is-in'); }); }); }
      $$('.vu-day', host).forEach(function (b) {
        b.addEventListener('click', function () {
          var k = b.getAttribute('data-day');
          $$('.vu-day', host).forEach(function (x) { var on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
          $$('[data-dlist]', host).forEach(function (l) { l.hidden = l.getAttribute('data-dlist') !== k; });
        });
      });
      $('[data-vu-enroll]', host).addEventListener('click', function () { prefillFirst(state.grade); });
    }
    if (animate && full() && host.innerHTML) { host.classList.add('is-out'); setTimeout(swap, 220); } else swap();
  }

  function selectGrade(id, animate) {
    if (!grade(id)) return;
    var changedProg = programFor(id) !== programFor(state.grade);
    state.grade = id;
    $$('[data-grade]').forEach(function (b) { var on = b.getAttribute('data-grade') === id; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
    var out = $('[data-vu-picked]');
    if (out) out.textContent = gradeName(id) + ' → ' + PROGRAMS[programFor(id)].name;
    if (changedProg || !animate) renderProgram(id, animate);
    if (animate) showGroup(grade(id).level === 'Inicial' ? GROUPS[0] : GROUPS[1]);
    setCalendar(programFor(id));
  }

  function initFinder() {
    $$('[data-grade]').forEach(function (b) {
      b.addEventListener('click', function () { selectGrade(b.getAttribute('data-grade'), true); });
    });
    selectGrade(state.grade, false);
    // Tarjetas de la portada: abren el programa de ese nivel más abajo
    $$('[data-vu-go]').forEach(function (a) {
      a.addEventListener('click', function () { selectGrade(a.getAttribute('data-vu-go'), true); });
    });
  }

  /* ---------- Aviso amarillo de arriba: se cierra con la X (vuelve en la próxima visita) ---------- */
  function initVbar() {
    var x = $('[data-vbar-close]');
    if (x) x.addEventListener('click', function () {
      document.documentElement.classList.add('vbar-off');
      var c = $('.header-cta'); if (c) c.focus();
    });
    var cta = $('.header-cta');
    if (cta) { cta.textContent = 'Inscribirme'; cta.setAttribute('href', '#inscripcion'); }
  }

  /* ---------- Calendario de verano (se enciende con el scroll) ---------- */
  var cal = { prog: null, days: [], cells: [], lit: -1 };
  var MONTHS = [{ y: 2027, m: 0, name: 'Enero' }, { y: 2027, m: 1, name: 'Febrero' }];

  function buildCalendar() {
    var host = $('[data-vu-cal]');
    if (!host) return;
    host.innerHTML = MONTHS.map(function (M) {
      var first = new Date(M.y, M.m, 1), lead = (first.getDay() + 6) % 7, n = new Date(M.y, M.m + 1, 0).getDate(), cells = '';
      for (var i = 0; i < lead; i++) cells += '<span class="vu-cal__pad" aria-hidden="true"></span>';
      for (var d = 1; d <= n; d++) {
        var k = iso(new Date(M.y, M.m, d));
        cells += '<span class="vu-cal__d" data-date="' + k + '"><span>' + d + '</span></span>';
      }
      return '<div class="vu-cal__month"><h3>' + M.name + ' <small>2027</small></h3>' +
        '<div class="vu-cal__wk" aria-hidden="true"><span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span></div>' +
        '<div class="vu-cal__grid">' + cells + '</div></div>';
    }).join('');
    var hol = $('[data-date="' + HOLIDAY + '"]', host);
    if (hol) { hol.classList.add('is-hol'); hol.title = 'Feriado: lunes 8 de febrero'; }
    var st = $('[data-date="2027-01-04"]', host);
    if (st) st.classList.add('is-start');
  }

  function setCalendar(pid) {
    var host = $('[data-vu-cal]');
    if (!host || cal.prog === pid) return;
    cal.prog = pid;
    var p = PROGRAMS[pid];
    cal.days = classDays(pid);
    $$('.vu-cal__d', host).forEach(function (c) { c.className = c.className.replace(/\s?is-(clase|sim|recup|lit|end)\b/g, ''); c.removeAttribute('aria-label'); });
    cal.cells = cal.days.map(function (d) {
      var c = $('[data-date="' + d.date + '"]', host);
      if (c) {
        c.classList.add('is-' + d.type);
        c.setAttribute('aria-label', d.date.slice(8).replace(/^0/, '') + ': ' + (d.type === 'sim' ? 'examen simulacro' : d.type === 'recup' ? 'clase de recuperación' : 'clase'));
      }
      return c;
    });
    var endCell = $('[data-date="' + p.end + '"]', host);
    if (endCell) endCell.classList.add('is-end');
    var nClase = cal.days.filter(function (d) { return d.type !== 'sim'; }).length;
    var nSim = cal.days.length - nClase;
    $$('[data-vu-cal-prog]').forEach(function (el) { el.textContent = p.name; });
    $$('[data-vu-cal-total]').forEach(function (el) { el.textContent = nClase; });
    var sim = $('[data-vu-cal-sim]');
    if (sim) { sim.hidden = !nSim; $('b', sim).textContent = nSim; }
    $$('[data-vu-cal-pick]').forEach(function (b) { var on = b.getAttribute('data-vu-cal-pick') === pid; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
    var note = $('[data-vu-cal-note]');
    if (note) note.textContent = p.level === 'Inicial'
      ? 'El lunes 8 de febrero es feriado. Cierre del ciclo: viernes 19 de febrero.'
      : p.level === 'Primaria'
      ? 'El lunes 8 de febrero es feriado: esa clase se recupera el lunes 15, día de cierre.'
      : (pid === 'pre' ? 'Sin clases el feriado del lunes 8 de febrero. Ciclo de 8 semanas: el colegio confirmará la fecha exacta de cierre.' : 'Sin clases el feriado del lunes 8 de febrero. Cierre: viernes 19 de febrero.');
    cal.lit = -1;
    paintCalendar();
  }

  function paintCalendar() {
    var host = $('[data-vu-cal]');
    if (!host || !cal.cells.length) return;
    var n = cal.cells.length, k = n;
    if (full()) {
      var r = host.getBoundingClientRect(), vh = innerHeight;
      var p = (vh * 0.85 - r.top) / (r.height + vh * 0.15);
      k = Math.round(Math.max(0, Math.min(1, p)) * n);
    }
    if (k === cal.lit) return;
    cal.lit = k;
    cal.cells.forEach(function (c, i) { if (c) c.classList.toggle('is-lit', i < k); });
    var shown = cal.days.slice(0, k).filter(function (d) { return d.type !== 'sim'; }).length;
    var out = $('[data-vu-cal-count]');
    if (out) out.textContent = shown;
    var bar = $('[data-vu-cal-bar]');
    if (bar) bar.style.transform = 'scaleX(' + (k / n).toFixed(3) + ')';
  }

  function initCalendar() {
    buildCalendar();
    $$('[data-vu-cal-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        var pid = b.getAttribute('data-vu-cal-pick');
        var g = GRADES.filter(function (x) { return x.prog === pid; })[0];
        selectGrade(g.id, true);
      });
    });
    var ticking = false;
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; paintCalendar(); }); } }
    addEventListener('scroll', req, { passive: true });
    addEventListener('resize', req);
  }

  /* ---------- Inscripción: varios hijos, total en vivo y WhatsApp ---------- */
  var MAX_KIDS = 5;
  function gradeOptions(sel) {
    var groups = { Inicial: [], Primaria: [], Secundaria: [] };
    GRADES.forEach(function (g) { groups[g.level].push('<option value="' + g.id + '"' + (g.id === sel ? ' selected' : '') + '>' + g.label + (g.id === 'eg' ? ' de Secundaria' : '') + '</option>'); });
    return '<option value="">Elija el grado</option>' + Object.keys(groups).map(function (k) { return '<optgroup label="' + k + '">' + groups[k].join('') + '</optgroup>'; }).join('');
  }

  var kidSeq = 0;
  function kidRow(sel) {
    var n = ++kidSeq;
    var li = document.createElement('li');
    li.className = 'vu-kid';
    li.innerHTML =
      '<div class="field"><label for="vk-n' + n + '">Nombre del estudiante</label>' +
        '<input id="vk-n' + n + '" name="kn" type="text" autocomplete="off" required aria-describedby="vk-en' + n + '"><p class="field__error" id="vk-en' + n + '" aria-live="polite"></p></div>' +
      '<div class="field"><label for="vk-g' + n + '">Grado</label>' +
        '<select id="vk-g' + n + '" name="kg" required aria-describedby="vk-eg' + n + '">' + gradeOptions(sel) + '</select><p class="field__error" id="vk-eg' + n + '" aria-live="polite"></p></div>' +
      '<button type="button" class="vu-kid__rm" data-kid-rm aria-label="Quitar a este estudiante"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>';
    return li;
  }

  function kidsOf(form) {
    return $$('.vu-kid', form).map(function (li) { return { name: $('[name="kn"]', li).value.trim(), grade: $('[name="kg"]', li).value, li: li }; });
  }

  var lastTotal = 0;
  function animateNumber(el, to) {
    var from = lastTotal; lastTotal = to;
    if (!full() || from === to) { el.textContent = to; return; }
    var t0 = performance.now(), dur = 500;
    (function step(t) {
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  function updateSummary(form) {
    var kids = kidsOf(form), q = quote(kids, now());
    var list = $('[data-vu-sum-list]'), empty = $('[data-vu-sum-empty]');
    list.innerHTML = q.items.map(function (it) {
      var p = PROGRAMS[it.prog];
      return '<li><span><b>' + esc(it.name || 'Estudiante') + '</b><small>' + esc(gradeName(it.grade)) + ' · ' + esc(p.name) + '</small></span>' +
        '<span class="vu-sum__p">' + (it.p.price < it.p.base ? '<s>' + soles(it.p.base) + '</s>' : '') + soles(it.p.price) + '</span></li>';
    }).join('');
    empty.hidden = q.items.length > 0;
    $('.vu-sum__total').hidden = !q.items.length;
    animateNumber($('[data-vu-total]'), q.total);
    var save = $('[data-vu-saving]');
    save.hidden = !q.saving;
    $('b', save).textContent = soles(q.saving);
    $('[data-vu-special]').hidden = !q.special;
    var tl = $('[data-vu-sum-tl]'), w = wanted().map(taller).filter(Boolean);
    if (tl) { tl.hidden = !w.length; $('span', tl).textContent = w.map(function (t) { return t.name + ' (' + tallerPrice(t) + ')'; }).join(', ') + (w.length > 1 ? ' · se pagan aparte' : ' · se paga aparte'); }
    $('[data-vu-add]').disabled = kids.length >= MAX_KIDS;
    $$('[data-kid-rm]', form).forEach(function (b) { b.hidden = kids.length < 2; });
    var bar = $('[data-vu-bar-total]');
    if (bar) bar.textContent = q.items.length ? soles(q.total) : '';
  }

  var RULES = {
    padre: function (v) { return v.trim().length >= 3 ? '' : 'Escriba su nombre completo.'; },
    kn: function (v) { return v.trim().length >= 2 ? '' : 'Escriba el nombre del estudiante.'; },
    kg: function (v) { return v ? '' : 'Elija el grado.'; }
  };
  function check(el, shake) {
    var msg = RULES[el.name](el.value), field = el.closest('.field');
    field.classList.toggle('is-invalid', !!msg);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    $('.field__error', field).textContent = msg;
    if (msg && shake) { field.classList.remove('shake'); void field.offsetWidth; field.classList.add('shake'); }
    return !msg;
  }

  function prefillFirst(gid) {
    var form = $('#vu-form');
    if (!form) return;
    var first = $('.vu-kid [name="kg"]', form);
    if (first && !first.value) { first.value = gid; updateSummary(form); }
    else {
      var has = kidsOf(form).some(function (k) { return k.grade === gid; });
      if (!has && kidsOf(form).length < MAX_KIDS) { addKid(form, gid); }
    }
  }
  function addKid(form, gid) {
    var row = kidRow(gid || '');
    $('[data-vu-kids]', form).appendChild(row);
    if (full()) { row.classList.add('is-new'); requestAnimationFrame(function () { requestAnimationFrame(function () { row.classList.remove('is-new'); }); }); }
    updateSummary(form);
    return row;
  }

  function initForm() {
    var form = $('#vu-form');
    if (!form) return;
    addKid(form, '');
    $('[data-vu-add]').addEventListener('click', function () { var r = addKid(form, ''); $('input', r).focus(); });
    form.addEventListener('click', function (e) {
      var rm = e.target.closest('[data-kid-rm]');
      if (!rm) return;
      var li = rm.closest('.vu-kid');
      var go = function () { li.remove(); updateSummary(form); var f = $('.vu-kid input', form); if (f) f.focus(); };
      if (full()) { li.classList.add('is-gone'); setTimeout(go, 220); } else go();
    });
    form.addEventListener('input', function (e) {
      if (e.target.closest('.is-invalid')) check(e.target);
      updateSummary(form);
      var note = $('[data-vu-note]', form);
      if (note.classList.contains('is-sent')) { note.textContent = note.getAttribute('data-txt'); note.classList.remove('is-sent'); }
    });
    form.addEventListener('change', function (e) { if (e.target.name === 'kg') { if (e.target.closest('.is-invalid')) check(e.target); updateSummary(form); } });
    form.addEventListener('focusout', function (e) { if (RULES[e.target.name] && e.target.value) check(e.target); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var els = [form.elements.padre].concat($$('[name="kn"], [name="kg"]', form));
      var bad = els.filter(function (el) { return !check(el, true); });
      if (bad.length) { bad[0].focus(); return; }
      var text = waText({ padre: form.elements.padre.value.trim(), kids: kidsOf(form), talleres: wanted() }, now());
      window.open(WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      var note = $('[data-vu-note]', form);
      if (!note.getAttribute('data-txt')) note.setAttribute('data-txt', note.textContent);
      note.textContent = 'Listo: abrimos WhatsApp con su mensaje. Si no se abrió, escríbanos al 944 795 791.';
      note.classList.add('is-sent');
    });
  }

  /* ---------- Talleres: pestañas por nivel y “Me interesa” enlazado al formulario ---------- */
  var GROUPS = ['Inicial', 'Primaria y Secundaria'];
  function tallerCard(t) {
    var slots = t.slots.map(function (x) {
      return '<li>' + (x.who ? '<b>' + esc(x.who) + '</b>' : '') + '<span>' + esc(x.d) + '</span><span>' + esc(x.h) + '</span></li>';
    }).join('');
    return '<article class="vu-tl" data-tl="' + t.id + '">' +
      '<div class="vu-tl__top"><i class="ph-fill ' + t.icon + '" aria-hidden="true"></i>' + (t.tag ? '<span class="vu-tl__tag">' + esc(t.tag) + '</span>' : '') + '</div>' +
      '<h3 class="vu-tl__name">' + esc(t.name) + (t.sub ? '<small>' + esc(t.sub) + '</small>' : '') + '</h3>' +
      '<p class="vu-tl__who">' + esc(t.who) + '</p>' +
      (t.focus ? '<p class="vu-tl__focus">' + esc(t.focus) + '</p>' : '') +
      (t.items ? '<ul class="vu-tl__items">' + t.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      '<ul class="vu-tl__slots">' + slots + '</ul>' +
      '<p class="vu-tl__price"><b>S/ ' + t.price + '</b>' + (t.per ? '<span>' + t.per + '</span>' : '') + '</p>' +
      (t.sessions ? '<p class="vu-tl__meta">' + esc(t.sessions) + '</p>' : '') +
      (t.incl ? '<p class="vu-tl__meta"><i class="ph-fill ph-check-circle" aria-hidden="true"></i>Incluye: ' + esc(t.incl) + '</p>' : '') +
      (t.by ? '<p class="vu-tl__meta"><i class="ph-fill ph-user" aria-hidden="true"></i>' + esc(t.by) + '</p>' : '') +
      '<p class="vu-tl__meta"><i class="ph-fill ph-map-pin" aria-hidden="true"></i>' + esc(t.place) + '</p>' +
      (t.promo ? '<p class="vu-tl__promo"><i class="ph-fill ph-gift" aria-hidden="true"></i>' + esc(t.promo) + '</p>' : '') +
      '<button type="button" class="vu-tl__btn" data-tl-want="' + t.id + '" aria-pressed="false"><i class="ph-fill ph-heart" aria-hidden="true"></i><span>Me interesa</span></button>' +
    '</article>';
  }
  function showGroup(g) {
    $$('[data-tl-tab]').forEach(function (b) { var on = b.getAttribute('data-tl-tab') === g; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
    $$('[data-tl-group]').forEach(function (el) { el.hidden = el.getAttribute('data-tl-group') !== g; });
  }
  function wanted() { return $$('[name="taller"]:checked').map(function (c) { return c.value; }); }
  function syncWant() {
    var w = wanted();
    $$('[data-tl-want]').forEach(function (b) {
      var on = w.indexOf(b.getAttribute('data-tl-want')) >= 0;
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('is-on', on);
      $('span', b).textContent = on ? 'En su inscripción' : 'Me interesa';
    });
    var n = $('[data-tl-count]');
    if (n) { n.hidden = !w.length; n.textContent = w.length === 1 ? '1 taller elegido' : w.length + ' talleres elegidos'; }
  }
  function initTalleres() {
    var host = $('[data-vu-talleres]'), pick = $('[data-vu-tl-pick]');
    if (host) {
      host.innerHTML = GROUPS.map(function (g) {
        return '<div class="vu-tl-grid" data-tl-group="' + g + '"' + (g === GROUPS[1] ? '' : ' hidden') + '>' +
          TALLERES.filter(function (t) { return t.group === g; }).map(tallerCard).join('') + '</div>';
      }).join('');
      $$('[data-tl-tab]').forEach(function (b) { b.addEventListener('click', function () { showGroup(b.getAttribute('data-tl-tab')); }); });
      host.addEventListener('click', function (e) {
        var b = e.target.closest('[data-tl-want]');
        if (!b) return;
        var c = $('[name="taller"][value="' + b.getAttribute('data-tl-want') + '"]');
        if (!c) return;
        c.checked = !c.checked;
        syncWant();
        var form = $('#vu-form');
        if (form) updateSummary(form);
      });
      showGroup(GROUPS[1]);
    }
    if (pick) {
      pick.innerHTML = GROUPS.map(function (g) {
        return '<p class="vu-tlpick__g">' + g + '</p><div class="vu-tlpick__row">' + TALLERES.filter(function (t) { return t.group === g; }).map(function (t) {
          return '<label class="vu-chk"><input type="checkbox" name="taller" value="' + t.id + '"><span>' + esc(t.name) + ' <small>' + tallerPrice(t) + '</small></span></label>';
        }).join('') + '</div>';
      }).join('');
      pick.addEventListener('change', function () { syncWant(); });
    }
    syncWant();
  }

  /* ---------- Barra fija “Inscribir” (celular) ---------- */
  function initBar() {
    var bar = $('.vu-bar');
    if (!bar) return;
    var hero = $('.vu-hero'), formSec = $('#inscripcion'), seen = { hero: true, form: false, foot: false };
    function upd() { bar.classList.toggle('is-shown', !seen.hero && !seen.form && !seen.foot && !document.body.classList.contains('menu-open')); }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { seen[x.target === hero ? 'hero' : x.target === formSec ? 'form' : 'foot'] = x.isIntersecting; });
      upd();
    }, { rootMargin: '0px 0px -20% 0px' });
    [hero, formSec, $('.footer, footer')].forEach(function (el) { if (el) io.observe(el); });
  }

  /* ---------- Línea de beneficios que se dibuja al bajar ---------- */
  function initIncl() {
    var items = $$('[data-vu-incl] li');
    if (!items.length) return;
    if (!full() || !('IntersectionObserver' in window)) { items.forEach(function (li) { li.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -12% 0px' });
    items.forEach(function (li, i) { li.style.setProperty('--i', i % 4); io.observe(li); });
  }

  initPhase();
  initCalendar();
  initVbar();
  initFinder();
  initTalleres();
  initForm();
  initBar();
  initIncl();
  paintCalendar();
})();
