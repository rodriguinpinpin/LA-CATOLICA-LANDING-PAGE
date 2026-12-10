const test = require('node:test');
const assert = require('node:assert/strict');
const V = require('../sitio/js/vacaciones.js');

const DIC = new Date(2026, 11, 10, 10, 0);   // antes del 31 de diciembre: pronto pago
const ENE = new Date(2027, 0, 2, 10, 0);     // después del pronto pago, antes de empezar

test('programFor: cada grado va a su programa', () => {
  assert.equal(V.programFor('p1'), 'prim1');
  assert.equal(V.programFor('p4'), 'prim2');
  assert.equal(V.programFor('p6'), 'prim3');
  assert.equal(V.programFor('s2'), 'sem1');
  assert.equal(V.programFor('s3'), 'sem2');
  assert.equal(V.programFor('s5'), 'pre');
  assert.equal(V.programFor('eg'), 'pre');
  assert.equal(V.programFor('x'), null);
  assert.equal(V.programFor('i2'), 'huellitas');
  assert.equal(V.programFor('i3'), 'genios');
  assert.equal(V.programFor('i5'), 'genios');
});

test('gradeName: Inicial se nombra por edad', () => {
  assert.equal(V.gradeName('i2'), '2 años (Inicial)');
  assert.equal(V.gradeName('p3'), '3.º grado de Primaria');
});

test('priceFor Inicial: precio fijo, sin pronto pago ni descuento por grupo', () => {
  assert.deepEqual(V.priceFor('huellitas', DIC, 1), { base: 350, price: 350, reason: '', special: false });
  assert.equal(V.priceFor('genios', DIC, 3).price, 400);
});

test('horario Primaria según el documento 2027 más reciente', () => {
  assert.deepEqual(V.PROGRAMS.prim2.sched.Lunes, [['Lenguaje y Gramática', 0, 3], ['Física', 3, 2]]);
  assert.deepEqual(V.PROGRAMS.prim3.sched, V.PROGRAMS.prim2.sched);
  assert.deepEqual(V.PROGRAMS.prim1.sched['Miércoles'], [['Ciencia y Tecnología', 0, 3], ['Aritmética', 3, 2]]);
});

test('priceFor Primaria: S/ 500, S/ 450 con pronto pago o con 2 o más, sin sumar descuentos', () => {
  assert.deepEqual(V.priceFor('prim1', ENE, 1), { base: 500, price: 500, reason: '', special: false });
  assert.equal(V.priceFor('prim2', DIC, 1).price, 450);
  assert.equal(V.priceFor('prim3', ENE, 2).price, 450);
  assert.equal(V.priceFor('prim3', DIC, 2).price, 450);
});

test('priceFor Secundaria: S/ 50 menos con pronto pago; con 2 o más hay precio especial', () => {
  assert.equal(V.priceFor('sem1', DIC, 1).price, 500);
  assert.equal(V.priceFor('sem2', ENE, 1).price, 550);
  assert.equal(V.priceFor('sem2', DIC, 1).price, 500);
  assert.equal(V.priceFor('pre', DIC, 1).price, 800);
  assert.equal(V.priceFor('pre', ENE, 2).special, true);
});

test('el pronto pago vale todo el 31 de diciembre', () => {
  assert.equal(V.priceFor('prim1', new Date(2026, 11, 31, 23, 0), 1).price, 450);
  assert.equal(V.priceFor('prim1', new Date(2027, 0, 1, 0, 1), 1).price, 500);
});

test('quote: suma, ahorro y precio especial', () => {
  const q = V.quote([{ name: 'Ana', grade: 'p3' }, { name: 'Luis', grade: 's1' }, { name: '', grade: '' }], ENE);
  assert.equal(q.items.length, 2);
  assert.equal(q.total, 450 + 550);
  assert.equal(q.saving, 50);
  assert.equal(q.special, true);
});

test('classDays Primaria: 18 clases, sin el feriado y con recuperación el lunes 15', () => {
  const d = V.classDays('prim1');
  assert.equal(d.length, 18);
  assert.ok(!d.some(x => x.date === '2027-02-08'));
  assert.deepEqual(d[0], { date: '2027-01-04', type: 'clase' });
  assert.deepEqual(d[d.length - 1], { date: '2027-02-15', type: 'recup' });
});

test('classDays Secundaria: Semillero 2 de lunes a viernes y simulacro cada sábado', () => {
  const d = V.classDays('sem2');
  assert.equal(d.filter(x => x.type === 'clase').length, 34);
  assert.equal(d.filter(x => x.type === 'sim').length, 7);
  assert.equal(V.classDays('sem1').filter(x => x.type === 'clase').length, 20);
  assert.equal(V.classDays('pre').filter(x => x.type === 'sim').length, 8);
});

test('classDays Inicial: lunes, miércoles y viernes hasta el 19 de febrero, sin recuperación ni simulacro', () => {
  const d = V.classDays('huellitas');
  assert.equal(d.length, 20);
  assert.ok(d.every(x => x.type === 'clase'));
  assert.equal(d[d.length - 1].date, '2027-02-19');
});

test('phase: pronto pago, abiertas, en curso', () => {
  assert.equal(V.phase(DIC), 'pronto');
  assert.equal(V.phase(ENE), 'abiertas');
  assert.equal(V.phase(new Date(2027, 0, 20)), 'curso');
  assert.equal(V.phase(new Date(2027, 2, 2)), 'fin');
});

test('countdown: días, horas y minutos hasta la meta', () => {
  const c = V.countdown(new Date(2026, 11, 30, 23, 59, 59), V.EARLY_END);
  assert.equal(c.d, 1);
  assert.equal(c.h, 0);
});

test('waText: mensaje con padre, cada hijo, programa y total', () => {
  const t = V.waText({ padre: 'María Pérez', kids: [{ name: 'Ana', grade: 'p3' }, { name: 'Luis', grade: 'p6' }] }, DIC);
  assert.match(t, /a mis hijos/);
  assert.match(t, /María Pérez/);
  assert.match(t, /1\. Ana — 3\.º grado de Primaria → Programa 2 \(S\/ 450\)/);
  assert.match(t, /2\. Luis — 6\.º grado de Primaria → Programa 3/);
  assert.match(t, /Total referencial: S\/ 900 con pronto pago/);
});

test('waText: Inicial y talleres de interés', () => {
  const t = V.waText({ padre: 'Rosa', kids: [{ name: 'Leo', grade: 'i2' }], talleres: ['hablo', 'futbol', 'nada'] }, DIC);
  assert.match(t, /a mi hijo\(a\)/);
  assert.match(t, /1\. Leo — 2 años \(Inicial\) → Mis primeras huellitas \(S\/ 350\)/);
  assert.match(t, /Total referencial: S\/ 350\./);
  assert.match(t, /talleres: Hablo feliz \(S\/ 250 al mes\), Fútbol \(S\/ 80\)/);
});

test('TALLERES: cada taller tiene nivel, días, horario y precio', () => {
  const ids = V.TALLERES.map(x => x.id);
  assert.deepEqual(ids, ['primeras', 'hablo', 'computo', 'ingles', 'futbol', 'musica', 'danza', 'memoria']);
  V.TALLERES.forEach(x => { assert.ok(x.group && x.name && x.price > 0 && x.slots.length, x.id); });
});
