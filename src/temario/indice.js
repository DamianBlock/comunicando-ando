import { unidades } from './unidades.js';
import { examenes } from './examenes.js';
import { preguntasPractica } from './preguntas-practica.js';
import { esc } from '../nucleo/dom.js';

// Los tramos agrupan el recorrido de lectura. Los exámenes conservan su título original.
const PARCIALES = [
  { id: 'p1', title: 'Unidades 1 a 3', name: 'Señales y medios' },
  { id: 'p2', title: 'Unidades 4 a 6', name: 'Información y canal' },
  { id: 'p3', title: 'Unidades 7 a 10', name: 'Transmisión y redes' },
];
const MODULOS = unidades.map(u => ({
  ...u, id: `u${u.number}`, tema: u.number, unit: PARCIALES[u.number <= 3 ? 0 : u.number <= 6 ? 1 : 2].id,
  pdf: `apuntes/unidad-${String(u.number).padStart(2, '0')}.pdf`,
}));
const LECCIONES = MODULOS.flatMap(m => m.lessons.map(l => ({ ...l, id: l.slug, module: m.id })));
const EXAMENES = examenes;
const preguntasOriginales = LECCIONES.flatMap(l => l.quiz.map((q, i) => ({
  id: `${l.id}:${i}`, module: l.module, lesson: l, q: esc(q.question), o: q.options.map(esc), a: q.correct, e: esc(q.explanation),
})));
const leccionPorId = Object.fromEntries(LECCIONES.map(l => [l.id, l]));
const adicionales = preguntasPractica.map(q => ({
  id: q.id, module: leccionPorId[q.lesson].module, lesson: leccionPorId[q.lesson],
  q: esc(q.question), o: q.options.map(esc), a: q.correct, e: esc(q.explanation),
  tipo: q.tipo, figura: q.figura,
}));
const PREGUNTAS = [...preguntasOriginales, ...adicionales];
const preguntaPorId = Object.fromEntries(PREGUNTAS.map(q => [q.id, q]));
const unidadesConPractica = new Set(adicionales.map(q => q.module));
export { unidadesConPractica };
const leccionesDe = id => LECCIONES.filter(l => l.module === id);
const modulosDe = id => MODULOS.filter(m => m.unit === id);
const modulo = id => MODULOS.find(m => m.id === id);
const parcial = id => PARCIALES.find(p => p.id === id);
const etiqueta = m => `Unidad ${m.number}`;
export { PARCIALES, MODULOS, LECCIONES, EXAMENES, PREGUNTAS, preguntaPorId, leccionesDe, modulosDe, modulo, parcial, etiqueta };
