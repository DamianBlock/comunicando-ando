import { esc } from '../nucleo/dom.js';
import { almacen } from '../nucleo/almacen.js';
import { MODULOS, PREGUNTAS, modulo, unidadesConPractica } from '../temario/indice.js';
import { montarCuestionario } from '../estudio/opcion-multiple.js';
import { registrar, respuestas } from '../estudio/progreso.js';
import { generadoresPorUnidad } from '../practica/generadores.js';

const modos = { vf: 'Verdadero o falso', mc: 'Opción múltiple' };
const ruta = (m, modo) => `#/practica/${m.id}${modo ? `/${modo}` : ''}`;
const banco = m => PREGUNTAS.filter(q => q.module === m.id && q.tipo);
const calculosDe = m => generadoresPorUnidad[m.id] || [];

function miga(m) {
  return `<p class="crumb"><a href="#/practica">Práctica por unidad</a> / <a href="${ruta(m)}">Unidad ${m.number}</a></p>`;
}
function estadistica(m) {
  const total = calculosDe(m).length;
  return `${banco(m).length} preguntas${total ? ` · ${total} tipos de cálculo` : ''}`;
}
function portada(main) {
  document.title = 'Práctica por unidad · Comunicando Ando';
  main.innerHTML = `<article class="lesson pagina-practica"><h1>Práctica por unidad</h1>
    <p class="tldr">Elegí una unidad para practicar con preguntas de la materia. En los ejercicios de cálculo podés comprobar tus resultados, consultar el paso a paso y probar con otros datos.</p>
    <ul class="lista-recursos indice-practica">${MODULOS.filter(m => unidadesConPractica.has(m.id)).map(m =>
      `<li data-u="${m.unit}"><a href="${ruta(m)}"><span class="recurso-tipo">Unidad ${m.number}</span><strong>${esc(m.title)}</strong><span class="datos-practica">${estadistica(m)}</span></a></li>`).join('')}</ul></article>`;
}
function unidad(main, m) {
  const preguntas = banco(m), calculos = calculosDe(m);
  main.innerHTML = `<article class="lesson pagina-practica">${miga(m)}<h1>${esc(m.title)}</h1>
    <h2>Preguntas de repaso</h2><ul class="lista-recursos tipos-practica">${Object.entries(modos).map(([id, titulo]) =>
      `<li><a href="${ruta(m,id)}"><strong>${titulo}</strong><span class="datos-practica">${preguntas.filter(q=>q.tipo===id).length} preguntas con corrección</span></a></li>`).join('')}</ul>
    ${calculos.length ? `<h2>Ejercicios de cálculo</h2><ul class="lista-recursos tipos-practica">${calculos.map(g =>
      `<li><a href="${ruta(m,g.id)}"><strong>${esc(g.titulo)}</strong></a></li>`).join('')}</ul>` : ''}
    <p class="volver-practica"><a href="#/${m.lessons[0].slug}">Volver a la teoría de la unidad ${m.number}</a></p></article>`;
}
function tanda(main, m, tipo) {
  const preguntas = banco(m).filter(q => q.tipo === tipo);
  const clave = `comunicando-practica-${m.id}-${tipo}`;
  const guardado = almacen.leer(clave, {});
  let i = Math.min(Math.max(0, Number(guardado?.i) || 0), preguntas.length);
  let seleccion = guardado?.seleccion || {};
  const guardar = () => almacen.guardar(clave, {i, seleccion});
  main.innerHTML = `<article class="lesson pagina-practica">${miga(m)}<h1>${modos[tipo]}</h1><div data-tanda></div></article>`;
  const panel = main.querySelector('[data-tanda]');
  function mostrar(enfocar = false) {
    if (i === preguntas.length) {
      const n = preguntas.filter(q => seleccion[q.id] === q.a).length;
      panel.innerHTML = `<h2 tabindex="-1">Tanda terminada</h2><p class="tldr">${n} de ${preguntas.length} respuestas correctas.</p>
        <div class="acciones"><a class="btn" href="#/repaso">Ir a Repasar</a><button type="button" class="btn" data-reiniciar>Volver a practicar</button></div>`;
      panel.querySelector('[data-reiniciar]').onclick = () => { i=0; seleccion={}; guardar(); mostrar(true); };
      if (enfocar) panel.querySelector('h2').focus();
      return;
    }
    const q = preguntas[i];
    panel.innerHTML = `<p tabindex="-1" class="pos-practica">Pregunta ${i+1} de ${preguntas.length}</p>
      <div class="pregunta-practica"></div><div class="acciones"><button type="button" class="btn" data-atras ${i===0?'disabled':''}>Anterior</button>
      <button type="button" class="btn primary" data-siguiente>${i+1===preguntas.length?'Ver resultado':'Siguiente'}</button></div>`;
    const siguiente = panel.querySelector('[data-siguiente]');
    siguiente.disabled = !Number.isInteger(seleccion[q.id]);
    montarCuestionario(panel.querySelector('.pregunta-practica'), [q], {
      mode:'review', seleccion, inicio:i+1, onAnswer: (pregunta, elegida) => {
        seleccion[pregunta.id] = elegida;
        guardar();
        siguiente.disabled = false;
      },
    });
    siguiente.onclick = () => { i++; guardar(); mostrar(true); };
    panel.querySelector('[data-atras]').onclick = () => { i--; guardar(); mostrar(true); };
    if (enfocar) panel.querySelector('.pos-practica').focus();
  }
  mostrar();
}

function leerNumero(texto) {
  const decimal = texto.trim().replace(/\u2212/g, '-').replace(',', '.');
  return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(decimal) ? Number(decimal) : NaN;
}
function calculo(main, m, generador) {
  const id = `calculo:${m.id}:${generador.id}`;
  let problema = respuestas[id]?.calculo?.problema || generador.generar();
  main.innerHTML = `<article class="lesson pagina-practica">${miga(m)}<h1>${esc(generador.titulo)}</h1><div data-problema></div>
    <p class="volver-practica"><a href="${ruta(m)}">Elegir otra actividad de la unidad ${m.number}</a></p></article>`;
  const panel = main.querySelector('[data-problema]');
  function mostrar() {
    panel.innerHTML = `<p class="enunciado-calculo" tabindex="-1">${esc(problema.pregunta)}</p>
      <form class="form-calculo"><div class="campos-calculo">${problema.campos.map((c,j) => `<label>
        <span>${esc(c.etiqueta)}</span><span class="magnitud"><input name="r${j}" type="text" inputmode="text" autocomplete="off" spellcheck="false" required>
        <span>${esc(c.unidad)}</span></span><small data-marca></small></label>`).join('')}</div>
      <p class="ayuda-calculo">Podés usar coma o punto decimal y notación científica, por ejemplo 1,5e-6.</p>
      <div class="acciones"><button type="submit" class="btn primary">Comprobar</button><button type="button" class="btn" data-otro>Otro con otros datos</button></div>
      <p class="feedback-calculo" role="status"></p></form>
      <details class="pasos-calculo"><summary>Ver resolución paso a paso</summary><ol>${problema.pasos.map(p =>
        `<li><strong>${esc(p.titulo)}</strong>${p.texto?`<p>${esc(p.texto)}</p>`:''}${p.cuenta?`<div class="cuenta">${esc(p.cuenta)}</div>`:''}</li>`).join('')}</ol></details>`;
    const form = panel.querySelector('form');
    const inputs = [...form.querySelectorAll('input')];
    const feedback = panel.querySelector('[role="status"]');
    inputs.forEach(input => input.addEventListener('input', () => {
      input.removeAttribute('aria-invalid');
      input.closest('label').querySelector('[data-marca]').textContent = '';
      feedback.textContent = '';
    }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const valores = inputs.map(input => leerNumero(input.value));
      const invalido = valores.findIndex(v => !Number.isFinite(v));
      if (invalido !== -1) {
        inputs[invalido].setAttribute('aria-invalid','true');
        feedback.textContent = `Revisá el número ingresado en «${problema.campos[invalido].etiqueta}».`;
        inputs[invalido].focus();
        return;
      }
      const correctos = problema.campos.map((c,j) => {
        const ok = Math.abs(valores[j] - c.valor) <= c.tolerancia + Number.EPSILON * Math.abs(c.valor);
        inputs[j].setAttribute('aria-invalid', String(!ok));
        inputs[j].closest('label').querySelector('[data-marca]').textContent = ok ? 'Correcto' : 'Revisá este valor';
        return ok;
      });
      const ok = correctos.every(Boolean);
      registrar({id}, ok, {modulo:m.id, id:generador.id, titulo:generador.titulo, problema});
      feedback.textContent = ok ? 'Todos los resultados son correctos.' : `${correctos.filter(Boolean).length} de ${correctos.length} resultados correctos. Podés revisar los pasos y volver a intentar.`;
    });
    panel.querySelector('[data-otro]').onclick = () => {
      const anterior = problema.pregunta;
      for (let intentos=0; intentos<12 && problema.pregunta===anterior; intentos++) problema=generador.generar();
      mostrar();
      panel.querySelector('.enunciado-calculo').focus();
    };
  }
  mostrar();
}
function vistaPractica(main, arg='') {
  const [id, actividad] = arg.split('/');
  const m = modulo(id);
  if (!unidadesConPractica.has(id)) { portada(main); return; }
  document.body.dataset.unit = m.unit;
  document.title = `Práctica de la unidad ${m.number} · Comunicando Ando`;
  if (Object.hasOwn(modos, actividad)) { tanda(main,m,actividad); return; }
  const generador = calculosDe(m).find(g => g.id === actividad);
  if (generador) { calculo(main,m,generador); return; }
  unidad(main,m);
}
export { vistaPractica };
