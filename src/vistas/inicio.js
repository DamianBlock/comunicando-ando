import { PARCIALES, LECCIONES, PREGUNTAS, EXAMENES, leccionesDe, modulosDe } from '../temario/indice.js';
import { esc } from '../nucleo/dom.js';
import { hechas, hechasDe, siguienteLeccion, paraRepasar } from '../estudio/progreso.js';
import { montarRecorrido } from './laboratorio.js';

function filaModulo(m) {
  const ls = leccionesDe(m.id), hechas = hechasDe(m.id);
  return `<li><a class="mod" href="#/${ls[0].id}"><span class="mod-tag">Unidad ${m.number}</span>
  <span class="mod-tit">${esc(m.title)}</span><span class="mod-blurb">${ls.map(l=>esc(l.title)).join(' · ')}</span>
  <span class="mod-estado"><span class="mod-medidor" aria-hidden="true"><span style="width:${100*hechas/ls.length}%"></span></span><small>${hechas} de ${ls.length} lecciones</small></span></a></li>`;
}
function vistaInicio(main) {
  const siguiente = siguienteLeccion(), pendientes = paraRepasar().length;
  document.title = 'Comunicando Ando · Comunicaciones de Datos';
  main.innerHTML = `<article class="inicio"><section class="hero"><div class="hero-texto">
    <p class="hero-materia">Comunicaciones de Datos · UTN Facultad Regional Tucumán</p>
    <h1>Del mensaje a la señal</h1>
    <p class="lede">¿Cómo llega un bit al otro lado del enlace? Recorré las señales, el canal y los equipos en ${LECCIONES.length} lecciones. Practicá con ${PREGUNTAS.length} preguntas y consultá las diapositivas de cada unidad.</p>
    <div class="hero-acciones"><a class="btn primary" href="#/${siguiente.id}">${hechas.size?'Continuar el recorrido':'Empezar la primera lección'}</a><a class="btn" href="${pendientes?'#/repaso':'#/parciales'}">${pendientes?`Repasar preguntas (${pendientes})`:'Ver exámenes resueltos'}</a></div>
    <p class="inicio-practicar"><a href="#/practica">Ir a la práctica por unidad</a></p>
    </div><div data-recorrido></div></section>
    <a class="reales" href="#/parciales"><span class="reales-n">${EXAMENES.reduce((n,e)=>n+e.tasks.length,0)}</span><span class="reales-t"><b>Consignas con resolución</b>Parciales, recuperatorios, integral y cuestionarios del archivo de estudio.</span></a>
    ${PARCIALES.map(g=>`<section class="parcial" data-u="${g.id}"><header class="parcial-cabeza"><h2>${g.name}<span>${g.title}</span></h2><a class="btn sm" href="#/simulacro/${g.id}">Practicar este tramo</a></header><ul class="mods">${modulosDe(g.id).map(filaModulo).join('')}</ul></section>`).join('')}
    <footer class="pie-guia"><p>Guía de estudio de estudiantes. Formato adaptado de <a href="https://github.com/Franco704/disenando-ando">Diseñando Ando</a>.</p><a href="https://github.com/DamianBlock/comunicando-ando">Ver el repositorio en GitHub</a></footer></article>`;
  montarRecorrido(main.querySelector('[data-recorrido]'));
}
export { vistaInicio };
