// Raíz de composición: conecta el armazón, las rutas y las vistas.
import { $, irA } from './nucleo/dom.js';
import { rutaActual } from './nucleo/router.js';
import { LECCIONES, modulo } from './temario/indice.js';
import { montarArmazon, pintarIndice, cerrarMenu, enfocarBusqueda } from './ui/armazon.js';
import { vistaInicio } from './vistas/inicio.js';
import { vistaPractica } from './vistas/practica.js';
import { vistaLeccion } from './vistas/leccion.js';
import { vistaCuestionarioModulo, vistaSimulacro, vistaRepaso, vistaIntegral } from './vistas/cuestionarios.js';
import { vistaParciales, vistaFichas, vistaApuntes, vistaLaboratorio } from './vistas/recursos.js';

const main = $('#principal');
montarArmazon();

let limpiar = null;   // el integral deja un reloj andando
function resolver() {
  const id = rutaActual();
  const idx = LECCIONES.findIndex((l) => l.id === id);
  limpiar?.(); limpiar = null;
  delete document.body.dataset.unit;
  $('#riel').innerHTML = '';
  const [raiz, arg] = [id.split('/')[0], id.split('/').slice(1).join('/')];
  if (idx !== -1) vistaLeccion(main, idx);
  else if (raiz === 'quiz' && modulo(arg)) vistaCuestionarioModulo(main, modulo(arg));
  else if (raiz === 'simulacro') vistaSimulacro(main, arg);
  else if (raiz === 'repaso') vistaRepaso(main);
  else if (raiz === 'practica') vistaPractica(main, arg);
  else if (raiz === 'integral') limpiar = vistaIntegral(main);
  else if (raiz === 'parciales') vistaParciales(main, arg);
  else if (raiz === 'fichas') vistaFichas(main);
  else if (raiz === 'resumenes') vistaApuntes(main);
  else if (raiz === 'diagramas') vistaLaboratorio(main);
  else limpiar = vistaInicio(main);
  document.body.dataset.view = idx !== -1 ? 'leccion' : main.querySelector('.inicio') ? 'inicio' : raiz;
  pintarIndice();
  cerrarMenu();
  scrollTo(0, 0);
  main.focus({ preventScroll: true });
}

addEventListener('hashchange', resolver);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { cerrarMenu(); return; }
  if (e.target.closest('input, textarea, select, [contenteditable]') || e.altKey || e.ctrlKey || e.metaKey) return;
  const idx = LECCIONES.findIndex((l) => l.id === rutaActual());
  if (e.key === 'ArrowRight' && idx > -1 && idx < LECCIONES.length - 1) location.hash = `#/${LECCIONES[idx + 1].id}`;
  if (e.key === 'ArrowLeft' && idx > 0) location.hash = `#/${LECCIONES[idx - 1].id}`;
  if (e.key === '/') { e.preventDefault(); enfocarBusqueda(); }
});
// Enlaces dentro de la misma página (#seccion): se desplazan sin tocar la ruta
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]:not([href^="#/"]):not([data-salto])');
  const destino = a && a.getAttribute('href').length > 1 && document.getElementById(a.getAttribute('href').slice(1));
  if (!destino) return;
  e.preventDefault();
  irA(destino);
});
resolver();
