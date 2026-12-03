import { esc } from '../nucleo/dom.js';
import { figura } from '../ui/figura.js';
import { figurasPorLeccion, ampliacionesPorLeccion } from '../temario/figuras.js';
import { LECCIONES, PREGUNTAS, EXAMENES, modulo, parcial, leccionesDe, unidadesConPractica } from '../temario/indice.js';
import { montarCuestionario } from '../estudio/opcion-multiple.js';
import { hechas, alternarHecha } from '../estudio/progreso.js';
import { pintarRiel } from '../ui/armazon.js';
import { montarRecorrido, montarCalculadora, calculadoras } from './laboratorio.js';
import { montarLinea, montarConstelacion } from './senales.js';

const parrafos = s => s.split(/\n+/).filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join('');
const linkPdf = (m, l) => `${m.pdf}#page=${l.sourcePages.match(/\d+/)[0]}`;
function solucion(titulo, pregunta, respuesta) {
  return `<article class="exercise"><header class="ex-head"><span class="ex-tag">${esc(titulo)}</span></header>
  <div class="ex-prompt">${parrafos(pregunta)}</div><details class="solution"><summary>Ver resolución</summary><div class="sol-body">${parrafos(respuesta)}</div></details></article>`;
}
const practicas = new Map([
  ['sistema-de-comunicacion', montarRecorrido], ['portadora-ask-fsk-psk', montarRecorrido],
  ['nrz-rz-manchester', montarLinea], ['ami-b8zs-hdb3', montarLinea], ['constelaciones-qam', montarConstelacion],
  ...['clasificacion-de-senales','presupuesto-de-enlace','capacidad-nyquist-shannon','simbolos-y-niveles'].map((id, i)=>[id, el=>montarCalculadora(el,calculadoras[i])]),
]);
function vistaLeccion(main, idx) {
  const l = LECCIONES[idx], m = modulo(l.module), grupo = parcial(m.unit), ls=leccionesDe(m.id);
  const prev=LECCIONES[idx-1], next=LECCIONES[idx+1];
  const preguntas = PREGUNTAS.filter(q => q.lesson === l);
  const nuevas = preguntas.filter(q => q.tipo);
  const secciones = l.sections.map((s, i) => {
    const figuras = (figurasPorLeccion[l.id] || []).filter(f => f.seccion === i);
    const notas = (ampliacionesPorLeccion[l.id] || []).filter(n => n.seccion === i);
    return `<h2>${esc(s.title)}</h2>${parrafos(s.body)}${notas.map(n => parrafos(n.texto)).join('')}
      ${figuras.length ? `<div class="figuras-leccion">${figuras.map(figura).join('')}</div>` : ''}`;
  }).join('');
  const examenes = EXAMENES.map(e=>({e, tareas:e.tasks.flatMap((t,i)=>t.lesson===l.id?[i+1]:[])})).filter(x=>x.tareas.length);
  document.body.dataset.unit = m.unit;
  document.title = `${l.title} · Comunicando Ando`;
  main.innerHTML = `<article class="lesson"><header class="lesson-head"><p class="crumb"><span class="estereotipo">${esc(grupo.name)}</span><a href="#/${ls[0].id}">Unidad ${m.number}</a></p>
    <div class="lesson-glyph" aria-hidden="true"><div class="traza"></div></div>
    <h1>${esc(l.title)}</h1><p class="lesson-pos">${esc(m.title)} · Lección ${ls.findIndex(x=>x.id===l.id)+1} de ${ls.length}</p></header>
    <p class="tldr">${esc(l.intro)}</p>
    <div class="goals"><p>En el apunte de la cátedra</p><a href="${linkPdf(m,l)}" target="_blank" rel="noopener">Unidad ${m.number} · págs. ${esc(l.sourcePages)} (PDF)</a></div>
    <div class="body">${secciones}</div>
    ${practicas.has(l.id)?'<section><h2>Laboratorio</h2><div data-lab></div></section>':''}
    <section class="practice"><h2>Ejercicio resuelto</h2>${solucion('Práctica de la lección',l.example.question,l.example.answer)}</section>
    <section class="check-sec"><h2>Comprobá lo que entendiste</h2><p class="sec-lede">Elegí una respuesta para ver la explicación. Podés volver a las preguntas que fallaste desde Repasar.</p><div class="quiz-mount"></div>
      ${nuevas.length ? `<details class="mas-preguntas"><summary>Más preguntas de esta lección (${nuevas.length})</summary><div class="quiz-adicional"></div></details>` : ''}</section>
    ${examenes.length?`<section><h2>Este tema en los exámenes</h2><ul>${examenes.map(({e,tareas})=>`<li><a href="#/parciales/${e.slug}/${tareas[0]}">${esc(e.title)}</a> · ${tareas.length===1?'consigna':'consignas'} ${tareas.join(', ')}</li>`).join('')}</ul></section>`:''}
    <div class="done-row"><button class="btn done-btn" type="button" aria-pressed="${hechas.has(l.id)}">${hechas.has(l.id)?'Lección completada':'Marcar como completada'}</button>
    <a class="btn" href="#/quiz/${m.id}">Cuestionario de la unidad</a>${unidadesConPractica.has(m.id) ? `<a class="btn" href="#/practica/${m.id}">Práctica de la unidad ${m.number}</a>` : ''}</div>
    <nav class="pager" aria-label="Lecciones">${prev?`<a class="prev" href="#/${prev.id}"><small>Anterior</small><strong>${esc(prev.title)}</strong></a>`:'<span></span>'}
    ${next?`<a class="next" href="#/${next.id}"><small>Siguiente</small><strong>${esc(next.title)}</strong></a>`:'<a class="next" href="#/integral"><small>Para cerrar</small><strong>Simulacro integral</strong></a>'}</nav></article>`;
  if (practicas.has(l.id)) practicas.get(l.id)(main.querySelector('[data-lab]'));
  const base = preguntas.filter(q => !q.tipo);
  montarCuestionario(main.querySelector('.quiz-mount'), base, {mode:'inline'});
  main.querySelector('.mas-preguntas')?.addEventListener('toggle', () => {
    montarCuestionario(main.querySelector('.quiz-adicional'), nuevas, {mode:'inline', inicio:base.length+1});
  }, { once:true });
  main.querySelector('.done-btn').addEventListener('click',e=>{
    const on=alternarHecha(l.id);
    e.currentTarget.setAttribute('aria-pressed',String(on));
    e.currentTarget.textContent=on?'Lección completada':'Marcar como completada';
  });
  pintarRiel(main);
}
export { vistaLeccion, parrafos, linkPdf };
