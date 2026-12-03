// Práctica con preguntas: cuestionario de un módulo, simulacro de cada parcial, repaso de lo fallado e integral con reloj.
import { $, esc, shuffle } from '../nucleo/dom.js';
import { PARCIALES, PREGUNTAS, preguntaPorId, parcial, leccionesDe, modulosDe, modulo } from '../temario/indice.js';
import { montarCuestionario } from '../estudio/opcion-multiple.js';
import { respuestas, mejores, guardarMejor, paraRepasar, siguienteLeccion } from '../estudio/progreso.js';

// Primero las que fallaste, después las que nunca respondiste, al final las que acertaste
const peso = (q) => (respuestas[q.id]?.ok === false ? 0 : respuestas[q.id] ? 2 : 1);

export function vistaCuestionarioModulo(main, m) {
  document.title = `Cuestionario: ${m.title}`;
  document.body.dataset.unit = m.unit;
  const pool = PREGUNTAS.filter((q) => q.module === m.id);
  const qs = shuffle(pool).sort((a, b) => peso(a) - peso(b)).slice(0, 15);
  main.innerHTML = `
    <article class="lesson quiz-page">
      <p class="crumb"><a href="#/${leccionesDe(m.id)[0].id}">Unidad ${m.tema}: ${m.title}</a></p>
      <h1>Cuestionario del módulo</h1>
      <p class="tldr">${qs.length} preguntas de las ${pool.length} del módulo. Aparecen primero las que fallaste y las que nunca respondiste.${mejores[m.id] != null ? ` Tu mejor resultado: ${mejores[m.id]} %.` : ''}</p>
      <div class="quiz-mount"></div>
    </article>`;
  montarCuestionario($('.quiz-mount', main), qs, { mode: 'exam', onFinish: (pct) => guardarMejor(m.id, pct) });
}

export function vistaSimulacro(main, uid) {
  const u = parcial(uid);
  if (!u) { location.replace(`#/simulacro/${modulo(siguienteLeccion().module).unit}`); return; }
  document.title = `Simulacro ${u.title.toLowerCase()}, Comunicando Ando`;
  document.body.dataset.unit = u.id;
  const mods = modulosDe(u.id);
  // Reparte las preguntas entre las unidades para que ninguna domine
  const repartir = (pool, max) => {
    const porMod = mods.map((m) => shuffle(pool.filter((q) => q.module === m.id))).filter((a) => a.length);
    const out = [];
    for (let i = 0; out.length < max && porMod.some((a) => a[i]); i++) shuffle(porMod).forEach((a) => a[i] && out.length < max && out.push(a[i]));
    return out;
  };
  const qs = repartir(PREGUNTAS, 20);
  main.innerHTML = `
    <article class="lesson quiz-page">
      <nav class="filtro" aria-label="Elegir el simulacro">${PARCIALES.map((x) => `<a class="btn sm" data-u="${x.id}" href="#/simulacro/${x.id}"${x === u ? ' aria-current="page"' : ''}>${x.title}</a>`).join('')}<a class="btn sm" data-u="int" href="#/integral">Integral</a></nav>
      <h1>Simulacro · ${u.name}</h1>
      <p class="tldr">${qs.length} preguntas mezcladas de las unidades ${[...new Set(mods.map((m) => m.tema))].join(', ')} (${u.name.toLowerCase()}). Respondé todas y corregí al final. Después podés practicar con los <a href="#/parciales">exámenes resueltos</a>.</p>
      <div class="quiz-mount"></div>
    </article>`;
  montarCuestionario($('.quiz-mount', main), shuffle(qs), { mode: 'exam' });
}

export function vistaRepaso(main) {
  document.title = 'Repasar, Comunicando Ando';
  const ids = paraRepasar();
  const qs = ids.map(id => preguntaPorId[id]).filter(Boolean);
  const calculos = ids.map(id => respuestas[id].calculo).filter(Boolean);
  main.innerHTML = `
    <article class="lesson quiz-page">
      <h1>Repasar</h1>
      ${ids.length ? `<p class="tldr">Volvé a intentar las actividades pendientes. Al resolverlas bien, salen de tu lista.</p>
        ${calculos.length ? `<h2>Ejercicios de cálculo</h2><ul class="lista-recursos">${calculos.map(c => `<li><a href="#/practica/${esc(c.modulo)}/${esc(c.id)}"><span class="recurso-tipo">Unidad ${esc(modulo(c.modulo).number)}</span><strong>${esc(c.titulo)}</strong></a></li>`).join('')}</ul>` : ''}
        ${qs.length ? '<h2>Preguntas</h2><div class="quiz-mount"></div>' : ''}`
        : `<p class="tldr">No tenés actividades pendientes. Acá vas a encontrar las preguntas y los cálculos que necesites volver a practicar.</p>
           <p class="acciones">${PARCIALES.map((u, i) => `<a class="btn${i ? '' : ' primary'}" href="#/simulacro/${u.id}">Simulacro · ${u.name}</a>`).join('')}<a class="btn" href="#/integral">Integral</a></p>`}
    </article>`;
  if (qs.length) montarCuestionario($('.quiz-mount', main), qs, { mode: 'review' });
}

// Integral: 25 preguntas de las diez unidades y un reloj opcional de 90 minutos. Devuelve la limpieza del reloj.
export function vistaIntegral(main) {
  document.title = 'Integral, Comunicando Ando';
  document.body.dataset.unit = 'int';
  const grupos = [...new Set(PREGUNTAS.map(q => q.module))].map(id => shuffle(PREGUNTAS.filter(q => q.module === id)));
  const porUnidad = grupos.flatMap(preguntas => preguntas.slice(0, 2));
  const qs = shuffle([...porUnidad, ...shuffle(grupos.flatMap(preguntas => preguntas.slice(2))).slice(0, 5)]);
  let reloj = null;
  const parar = () => { clearInterval(reloj); reloj = null; };
  main.innerHTML = `
    <article class="lesson quiz-page">
      <nav class="filtro" aria-label="Elegir el simulacro">${PARCIALES.map((x) => `<a class="btn sm" data-u="${x.id}" href="#/simulacro/${x.id}">${x.title}</a>`).join('')}<a class="btn sm" data-u="int" href="#/integral" aria-current="page">Integral</a></nav>
      <h1>Integral</h1>
      <p class="tldr">Practicá con ${qs.length} preguntas que recorren las diez unidades y revisá la corrección por tema al terminar.</p>
      <div class="note"><p>Podés activar un reloj de 90 minutos para este simulacro de estudio. Cuando llegue a cero se corregirán tus respuestas.</p></div>
      <div class="reloj-fila"><button class="btn primary" type="button" data-act="reloj">Empezar el reloj</button><span class="reloj" role="timer" aria-label="Tiempo restante" hidden>90:00</span></div>
      <section class="check-sec"><h2>Parte teórica</h2><div class="quiz-mount"></div></section>
      <section class="practice"><h2>Práctica escrita</h2><p>Resolvé los ejercicios de los <a href="#/parciales">parciales e integrales del archivo</a> y contrastá tu procedimiento con la resolución.</p></section>
    </article>`;
  const mount = $('.quiz-mount', main);
  montarCuestionario(mount, qs, { mode: 'exam', from: false, onFinish: () => { parar(); main.querySelector('[data-act="reloj"]')?.remove(); } });
  $('[data-act="reloj"]', main).addEventListener('click', (e) => {
    e.currentTarget.remove();
    const t = $('.reloj', main);
    t.hidden = false;
    const fin = Date.now() + 90 * 60 * 1000;
    reloj = setInterval(() => {
      const queda = Math.max(0, fin - Date.now());
      t.textContent = `${String(Math.floor(queda / 60000)).padStart(2, '0')}:${String(Math.floor((queda % 60000) / 1000)).padStart(2, '0')}`;
      t.classList.toggle('poco', queda < 10 * 60 * 1000);
      if (!queda) { parar(); t.textContent = 'Tiempo cumplido'; $('[data-act="grade"]', mount)?.click(); }
    }, 1000);
  });
  return parar;
}
