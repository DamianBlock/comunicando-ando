import { esc } from '../nucleo/dom.js';
import { LECCIONES, EXAMENES, MODULOS, leccionesDe } from '../temario/indice.js';
import { montarRecorrido, calculadoras, montarCalculadora } from './laboratorio.js';
import { montarLinea, montarConstelacion } from './senales.js';
import { parrafos } from './leccion.js';

function vistaParciales(main, arg='') {
  const [slug, numero] = arg.split('/');
  const e = EXAMENES.find(e=>e.slug===slug);
  document.title = `${e?e.title:'Exámenes resueltos'} · Comunicando Ando`;
  if (e) {
    main.innerHTML = `<article class="lesson exams-page"><p class="crumb"><a href="#/parciales">Todos los exámenes y cuestionarios</a></p><p class="estereotipo">${esc(e.kind)}</p><h1>${esc(e.title)}</h1>
      <p class="tldr">${esc(e.description)}</p><p class="ref-documento"><strong>Material de origen.</strong> ${esc(e.source)}</p>
      ${e.tasks.map((t,i)=>`<section class="exercise parcial" id="consigna-${i+1}"><header class="ex-head"><span class="ex-tag">Consigna ${i+1} · Unidad ${t.unit}</span></header><div class="ex-prompt">${parrafos(t.question)}</div>
        <details class="solution"><summary>Ver resolución</summary><div class="sol-body">${parrafos(t.answer)}</div></details><p class="vinculo-teoria"><a href="#/${t.lesson}">Ver teoría · ${esc(LECCIONES.find(l=>l.id===t.lesson).title)}</a></p></section>`).join('')}</article>`;
    if (/^\d+$/.test(numero||'')) requestAnimationFrame(()=>document.getElementById(`consigna-${numero}`)?.scrollIntoView());
    return;
  }
  const categorias = [
    ['parciales','Parciales y recuperatorios',e=>/parcial|recuperatorio/i.test(e.kind)],
    ['integrales','Integrales',e=>e.kind === 'Integral total'],
    ['practica','Cuestionarios y modelos',e=>/cuestionario|práctica/i.test(e.kind)],
  ];
  const categoria = categorias.find(c=>c[0]===slug);
  const lista = categoria?[categoria]:categorias;
  main.innerHTML = `<article class="lesson exams-page"><h1>Exámenes resueltos</h1><p class="tldr">Resolvé las consignas en papel y abrí cada resolución para comparar tu procedimiento. Cada ejercicio te lleva a su lección.</p>
    <nav class="filtro" aria-label="Tipo de material"><a class="btn sm" href="#/parciales" ${!categoria?'aria-current="page"':''}>Todos</a>${categorias.map(c=>`<a class="btn sm" href="#/parciales/${c[0]}" ${categoria===c?'aria-current="page"':''}>${c[1]}</a>`).join('')}</nav>
    ${lista.map(([id,titulo,filtrar])=>`<section><h2>${titulo}</h2><ul class="lista-recursos">${EXAMENES.filter(filtrar).map(e=>`<li><a href="#/parciales/${e.slug}"><span class="recurso-tipo">${esc(e.kind)} · ${e.tasks.length} consignas</span><strong>${esc(e.title)}</strong></a></li>`).join('')}</ul></section>`).join('')}</article>`;
}
function vistaApuntes(main) {
  document.title='Apuntes de la cátedra · Comunicando Ando';
  main.innerHTML=`<article class="lesson"><h1>Apuntes de la cátedra</h1><p class="tldr">Las diapositivas principales de las diez unidades, en el orden de la materia. Cada lección también enlaza las páginas que desarrolla.</p>
  <ul class="lista-recursos">${MODULOS.map(m=>`<li><div><span class="recurso-tipo">Unidad ${m.number} · PDF</span><strong>${esc(m.title)}</strong>
    <p class="links-apunte"><a href="${m.pdf}" target="_blank" rel="noopener">Abrir PDF</a><a href="#/${leccionesDe(m.id)[0].id}">Estudiar la unidad</a></p></div></li>`).join('')}</ul></article>`;
}
const fichas = [
  [1,'¿Qué varía cuando hay jitter?','El tiempo de llegada respecto de la cadencia esperada. Un retardo fijo produce latencia, mientras que uno variable obliga al receptor a compensar fluctuaciones.'],
  [1,'¿Qué distingue una estrella de una malla?','En estrella cada equipo se conecta al nodo central. En una malla hay varios caminos entre nodos y puede haber rutas alternativas.'],
  [2,'¿Dónde aparecen las líneas de Fourier?','Para una señal de período T, en f = n/T con n entero. La amplitud de algunas líneas puede ser cero por simetría.'],
  [2,'¿Qué determina el primer cero de un pulso rectangular?','El ancho temporal τ. Los primeros ceros de la transformada están en ±1/τ.'],
  [3,'¿Cómo se calcula el margen del enlace?','M = P recibida − sensibilidad. Restar dos valores en dBm da una diferencia en dB.'],
  [3,'¿Cómo se calcula el ruido térmico disponible?','N = kTB, con la temperatura T en kelvin, el ancho B en hertz y la potencia N en watts.'],
  [4,'Información propia y entropía','I(x) = −log₂ p(x). La entropía H = Σ p(x) I(x) expresa el promedio en bits por símbolo.'],
  [4,'¿Por qué se puede leer un código prefijo sin separadores?','Ninguna palabra completa es prefijo de otra. Al llegar a una hoja del árbol, termina un símbolo y volvés a la raíz.'],
  [5,'Límite de Shannon','C = B log₂(1 + S/N). Convertí la SNR a escala lineal con S/N = 10^(SNR en dB / 10).'],
  [5,'Nyquist en un canal ideal en banda base','Con pulsos ideales, hasta 2B símbolos/s. Para M estados con grupos de longitud fija, la tasa binaria es 2B log₂ M.'],
  [6,'¿Qué garantiza la distancia mínima?','Con distancia mínima d se detectan hasta d − 1 errores por palabra, o se corrigen hasta ⌊(d − 1)/2⌋.'],
  [6,'¿Qué errores escapan a un bit de paridad?','Si cambia un número par de bits, la paridad se conserva. Un número impar de cambios se detecta.'],
  [7,'¿Cómo recupera el reloj un receptor Manchester?','Usa la transición obligatoria en el centro de cada bit. El sentido que se asigna al uno depende de la convención.'],
  [7,'¿Qué hacen B8ZS y HDB3?','Reemplazan rachas de ocho o cuatro ceros, respectivamente, por secuencias reconocibles con violaciones de la alternancia bipolar.'],
  [8,'Bits por símbolo y tasa binaria','Para M = 2ᵏ estados y grupos fijos de k bits, Rb = Rs × k. QPSK lleva 2 bits por símbolo y 16-QAM lleva 4.'],
  [8,'¿Cómo se obtiene la tasa de una trama TDM?','Multiplicá todos los bits de la trama, incluido el sincronismo, por la cantidad de tramas por segundo.'],
  [9,'Splitter y DSLAM','El splitter separa voz y datos por frecuencia. El DSLAM concentra múltiples enlaces de abonados en la central.'],
  [9,'¿Qué parte de una PON es pasiva?','La red óptica de distribución incluye fibra y divisores pasivos. La OLT y las ONT son equipos activos en los extremos.'],
  [10,'¿Qué familias IEEE corresponden a Ethernet y a WLAN?','IEEE 802.3 corresponde a Ethernet. IEEE 802.11 define la familia de redes locales inalámbricas empleada por Wi-Fi.'],
  [10,'OFDM y MIMO','OFDM distribuye datos entre subportadoras ortogonales. MIMO usa varias antenas para aprovechar la dimensión espacial del canal.'],
];
function vistaFichas(main) {
  document.title='Fichas de repaso · Comunicando Ando';
  main.innerHTML=`<article class="lesson formulas-page"><h1>Fichas de repaso</h1><p class="tldr">Intentá responder de memoria antes de dar vuelta cada ficha.</p>
  ${MODULOS.map(m=>`<section><h2>Unidad ${m.number} · ${esc(m.title)}</h2><div class="fichas">${fichas.filter(f=>f[0]===m.number).map(([,q,a])=>`<details class="ficha tarjeta"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>`).join('')}</article>`;
}
function vistaLaboratorio(main) {
  document.title='Laboratorio de señales · Comunicando Ando';
  main.innerHTML=`<article class="lesson labs-page"><h1>Laboratorio de señales</h1><p class="tldr">Cambiá un parámetro por vez y compará el resultado con tus cuentas.</p><div class="estaciones">
    <div data-recorrido></div><div data-linea></div><div data-qpsk></div>${calculadoras.map(c=>`<div data-calc="${c.id}"></div>`).join('')}</div></article>`;
  montarRecorrido(main.querySelector('[data-recorrido]'));
  montarLinea(main.querySelector('[data-linea]'));
  montarConstelacion(main.querySelector('[data-qpsk]'));
  calculadoras.forEach(c=>montarCalculadora(main.querySelector(`[data-calc="${c.id}"]`),c));
}
export { vistaParciales, vistaApuntes, vistaFichas, vistaLaboratorio };
