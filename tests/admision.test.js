const test = require('node:test');
const assert = require('node:assert/strict');
const LCAdm = require('../sitio/js/admision.js');

test('gradeForAge: Inicial desde 3 años', () => {
  assert.deepEqual(LCAdm.gradeForAge(3), { level: 'Inicial', grade: '3 años' });
});
test('gradeForAge: 6 años es 1.º de Primaria', () => {
  assert.deepEqual(LCAdm.gradeForAge(6), { level: 'Primaria', grade: '1.º grado' });
});
test('gradeForAge: 11 años es 6.º de Primaria', () => {
  assert.deepEqual(LCAdm.gradeForAge(11), { level: 'Primaria', grade: '6.º grado' });
});
test('gradeForAge: 12 años es 1.º de Secundaria', () => {
  assert.deepEqual(LCAdm.gradeForAge(12), { level: 'Secundaria', grade: '1.º año' });
});
test('gradeForAge: 16 años es 5.º de Secundaria', () => {
  assert.deepEqual(LCAdm.gradeForAge(16), { level: 'Secundaria', grade: '5.º año' });
});
test('gradeForAge: fuera de rango devuelve null', () => {
  assert.equal(LCAdm.gradeForAge(2), null);
  assert.equal(LCAdm.gradeForAge(17), null);
  assert.equal(LCAdm.gradeForAge(NaN), null);
});
test('parsePrefill: nivel sin mayúsculas y grado por índice', () => {
  assert.deepEqual(LCAdm.parsePrefill('?nivel=primaria&grado=2'), { nivel: 'Primaria', grado: '2.º grado' });
});
test('parsePrefill: valores inválidos quedan vacíos', () => {
  assert.deepEqual(LCAdm.parsePrefill('?nivel=Otro&grado=9'), { nivel: '', grado: '' });
});
test('parsePrefill: grado fuera de la lista del nivel queda vacío', () => {
  assert.deepEqual(LCAdm.parsePrefill('?nivel=Inicial&grado=7'), { nivel: 'Inicial', grado: '' });
});
test('parsePrefill: sin parámetros', () => {
  assert.deepEqual(LCAdm.parsePrefill(''), { nivel: '', grado: '' });
});
test('formUrl arma el enlace al formulario', () => {
  assert.equal(LCAdm.formUrl('Primaria', '2.º grado'), 'admision.html?nivel=Primaria&grado=2#solicitar');
});
test('waText incluye los datos y el año', () => {
  const t = LCAdm.waText({ nombre: 'Ana Ruiz', telefono: '987654321', nivel: 'Inicial', grado: '4 años' });
  ['Ana Ruiz', '987654321', 'Inicial · 4 años', '2027'].forEach((s) => assert.ok(t.includes(s), s));
});
test('parsePrefill: escape % malformado no rompe y queda vacío', () => {
  assert.deepEqual(LCAdm.parsePrefill('?nivel=%'), { nivel: '', grado: '' });
  assert.deepEqual(LCAdm.parsePrefill('?nivel=Inicial&grado=%E0%A4%A'), { nivel: 'Inicial', grado: '' });
});

test('daysUntil: días completos que faltan hasta el cierre', () => {
  assert.equal(LCAdm.daysUntil('2027-02-28', new Date(2026, 11, 2, 15, 30)), 88);
});
test('daysUntil: el mismo día es 0 y una fecha pasada también', () => {
  assert.equal(LCAdm.daysUntil('2027-02-28', new Date(2027, 1, 28, 9)), 0);
  assert.equal(LCAdm.daysUntil('2027-02-28', new Date(2027, 2, 5)), 0);
});

test('phaseStates: marca fases terminadas, en curso y próximas', () => {
  const phases = [
    { from: '2026-12-17', to: '2026-12-31' },
    { from: '2027-01-04', to: '2027-02-15' },
    { from: '2027-01-18', to: '2027-02-26' }
  ];
  assert.deepEqual(LCAdm.phaseStates(phases, new Date(2026, 11, 7)), ['next', 'next', 'next']);
  assert.deepEqual(LCAdm.phaseStates(phases, new Date(2026, 11, 31, 18)), ['now', 'next', 'next']);
  assert.deepEqual(LCAdm.phaseStates(phases, new Date(2027, 0, 20)), ['done', 'now', 'now']);
  assert.deepEqual(LCAdm.phaseStates(phases, new Date(2027, 1, 16)), ['done', 'done', 'now']);
});

test('matchFaq encuentra la pregunta por palabras clave, sin tildes ni mayúsculas', () => {
  const faq = [
    { q: '¿Cuánto cuesta la matrícula y la pensión?', a: 'S/ 500.', k: 'precio costo mensualidad pagar' },
    { q: '¿Dónde queda el colegio?', a: 'Jr. Tarapacá 634.', k: 'direccion ubicacion sede local mapa' },
    { q: '¿Cuál es el horario de clases?', a: '8:00 a.m.', k: 'hora entrada salida' }
  ];
  assert.equal(LCAdm.matchFaq('cuanto es la PENSION?', faq), 0);
  assert.equal(LCAdm.matchFaq('¿Dónde están ubicados?', faq), 1);
  assert.equal(LCAdm.matchFaq('a que hora salen', faq), 2);
  assert.equal(LCAdm.matchFaq('tienen piscina olímpica', faq), -1);
  assert.equal(LCAdm.matchFaq('', faq), -1);
});

test('visitText arma el mensaje de visita guiada con el nivel solo cuando hace falta', () => {
  const p = LCAdm.visitText({ padre: 'Ana Díaz', estudiante: 'Luis Pérez', grado: '3.º grado', nivel: 'Primaria' });
  assert.equal(p, 'Hola, deseo agendar una visita guiada a “La Católica”.\nPadre, madre o apoderado: Ana Díaz\nEstudiante: Luis Pérez\nGrado al que postula en 2027: 3.º grado de Primaria');
  const k = LCAdm.visitText({ padre: 'Ana', estudiante: 'Sofía', grado: '4 años', nivel: 'Inicial' });
  assert.match(k, /Grado al que postula en 2027: 4 años de Inicial$/);
});

// Preguntas reales de padres por WhatsApp: cada una debe llevar a su respuesta y salir al abrir el asistente
test('asistente: las 7 preguntas de los padres tienen respuesta y salen por defecto, en orden', () => {
  global.window = {};
  delete require.cache[require.resolve('../sitio/js/data.js')];
  require('../sitio/js/data.js');
  const faq = global.window.LC_ADMISION.faq;
  const asked = {
    'Dónde queda el colegio': '¿Dónde queda el colegio?',
    'Cuantas sedes son en inicial': '¿Cuántas sedes hay en Inicial?',
    'Cuántos alumnos son por aula': '¿Cuántos alumnos hay por aula?',
    'Cuál es el teléfono': '¿Cuál es el teléfono?',
    'Cuando inician las clases': '¿Cuándo inician las clases?',
    'Hay cursos vacacionales': '¿Hay cursos vacacionales?',
    'Dictan talleres': '¿Dictan talleres?'
  };
  Object.keys(asked).forEach((q) => {
    const i = LCAdm.matchFaq(q, faq);
    assert.ok(i >= 0, 'sin respuesta: ' + q);
    assert.equal(faq[i].q, asked[q], q);
  });
  assert.deepEqual(LCAdm.startFaq(faq).map((i) => faq[i].q), Object.values(asked));
  delete global.window;
});

test('parsePrefill: los enlaces antiguos con nivel=Kinder abren Inicial', () => {
  assert.deepEqual(LCAdm.parsePrefill('?nivel=Kinder&grado=2'), { nivel: 'Inicial', grado: '4 años' });
});
