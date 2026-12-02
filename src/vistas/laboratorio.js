import { esc } from '../nucleo/dom.js';
const decimal = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 3 });
const DOS_PI = 2 * Math.PI;
const tituloPaso = ['Transmisor', 'Canal', 'Receptor'];
const explicacion = [
  'El transmisor enciende la portadora para enviar un 1 y la apaga para enviar un 0. Esta modulación de amplitud se llama OOK.',
  'El medio atenúa la portadora y le suma ruido. Mirá la amplitud que queda durante los unos y las pequeñas oscilaciones durante los ceros.',
  'El receptor mide la envolvente en cada intervalo, la compara con un umbral y reconstruye la secuencia de bits.',
];
const bits = [1, 0, 1, 1, 0, 1];
function trazo(puntos) {
  return puntos.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join(' ');
}
function oscilograma(paso) {
  const izq = 28, ancho = 366, fila = 89, celda = ancho / bits.length;
  let puntos = [];
  if (paso === 2) {
    puntos = bits.flatMap((bit, i) => [[izq + i * celda, bit ? 62 : 111], [izq + (i + 1) * celda, bit ? 62 : 111]]);
  } else {
    for (let i = 0; i <= 720; i++) {
      const t = i / 720 * bits.length;
      const portadora = bits[Math.min(Math.floor(t), bits.length - 1)] * Math.sin(DOS_PI * 3 * t);
      const canal = 0.57 * portadora + 0.08 * Math.sin(82 * t) + 0.06 * Math.sin(43 * t);
      puntos.push([izq + ancho * i / 720, fila - 40 * (paso === 0 ? portadora : canal)]);
    }
  }
  return `<svg class="pantalla" viewBox="0 0 420 164" role="img" aria-label="${tituloPaso[paso]}, secuencia 1 0 1 1 0 1">
    <defs><pattern id="cuadricula" width="12.2" height="12" patternUnits="userSpaceOnUse"><path d="M12.2 0H0V12" fill="none" stroke="#36516b" stroke-width=".7"/></pattern></defs>
    <rect width="420" height="164" rx="4" fill="#132339"/><rect x="${izq}" y="35" width="${ancho}" height="98" fill="url(#cuadricula)"/>
    <text x="16" y="21" class="pantalla-titulo">OSCILOGRAMA</text><text x="402" y="21" text-anchor="end" class="pantalla-titulo">${tituloPaso[paso].toUpperCase()}</text>
    <path d="M${izq} ${fila}h${ancho}" stroke="#65829b" stroke-width=".8"/>
    ${bits.map((b,i) => `<path d="M${izq + i * celda} 35v98" stroke="#7392aa" stroke-dasharray="3 4" opacity=".7"/><text x="${izq+(i+.5)*celda}" y="150" text-anchor="middle" class="bit">${b}</text>`).join('')}
    <path d="${trazo(puntos)}" fill="none" stroke="${['#85b6ff','#ffb971','#69d9cc'][paso]}" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
}
function montarRecorrido(el) {
  let paso = 0;
  el.innerHTML = `<figure class="colab recorrido"><h2>El recorrido de seis bits</h2><div data-onda></div>
    <div class="pasos-onda" aria-label="Etapa del enlace">${tituloPaso.map((s,i) => `<button type="button" data-paso="${i}">${s}</button>`).join('')}</div>
    <figcaption aria-live="polite"></figcaption></figure>`;
  const dibujar = () => {
    el.querySelector('[data-onda]').innerHTML = oscilograma(paso);
    el.querySelector('figcaption').textContent = explicacion[paso];
    el.querySelectorAll('[data-paso]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.paso) === paso)));
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-paso]');
    if (b) { paso = Number(b.dataset.paso); dibujar(); }
  });
  dibujar();
}
const calculadoras = [
  { id: 'onda', unidad: 2, title: 'Período de una señal', text: 'Aumentá la frecuencia para ver cuántos ciclos entran en un intervalo de 2 ms.', fields: [['Frecuencia (kHz)', 0.5, 5, 0.5, 1]],
    calc: ([f]) => `T = 1/f = ${decimal.format(1/f)} ms. En 2 ms entran ${decimal.format(2*f)} ciclos.`,
    plot: ([f]) => {
      const pts = Array.from({length:361}, (_, i) => [10+i, 50-30*Math.sin(DOS_PI*2*f*i/360)]);
      return `<svg class="mini-onda" role="img" aria-label="Senoide de ${decimal.format(f)} kHz durante dos milisegundos" viewBox="0 0 380 100"><path d="M10 50h360" class="eje"/><path d="${trazo(pts)}" class="onda"/><text x="10" y="95">0 ms</text><text x="370" y="95" text-anchor="end">2 ms</text></svg>`;
    } },
  { id: 'enlace', unidad: 3, title: 'Presupuesto de potencia', text: 'Seguí la potencia desde la salida del transmisor hasta la entrada del receptor, con una sola pérdida de trayecto.',
    fields: [['Potencia emitida (dBm)', 0, 30, 1, 20], ['Pérdida total (dB)', 0, 100, 1, 65]],
    calc: ([p, a]) => `Pᵣ = ${p} dBm − ${a} dB = ${decimal.format(p-a)} dBm.` },
  { id: 'canal', unidad: 5, title: 'Capacidad de Shannon', text: 'Cambiá el ancho de banda y la relación señal/ruido para calcular el límite teórico de un canal con ruido blanco gaussiano.',
    fields: [['Ancho de banda (kHz)', 1, 50, 1, 3], ['Relación señal/ruido (dB)', 0, 40, 1, 20]],
    calc: ([b, db]) => `S/N = 10^(${db}/10) = ${decimal.format(10**(db/10))}. C = B × log₂(1 + S/N) = ${decimal.format(b*Math.log2(1+10**(db/10)))} kbit/s.` },
  { id: 'simbolos', unidad: 8, title: 'Símbolos y velocidad binaria', text: 'En una modulación de M estados con grupos de bits de longitud fija, cada símbolo representa log₂ M bits.',
    fields: [['Bits por símbolo', 1, 8, 1, 4], ['Velocidad de modulación (kbaud)', 1, 20, 1, 2]],
    calc: ([k, r]) => `M = 2^${k} = ${2**k} estados. Rᵦ = ${r} kbaud × ${k} bits/símbolo = ${r*k} kbit/s.` },
];
function montarCalculadora(el, c) {
  el.innerHTML = `<section class="calculadora"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>${c.fields.map(([label,min,max,step,n]) =>
    `<label><span>${esc(label)}</span><output>${decimal.format(n)}</output><input type="range" min="${min}" max="${max}" step="${step}" value="${n}"></label>`).join('')}
    <div data-grafico></div><p class="resultado" aria-live="polite"></p></section>`;
  const actualizar = () => {
    const valores = [...el.querySelectorAll('input')].map(i => i.valueAsNumber);
    el.querySelectorAll('output').forEach((o,i) => { o.value = decimal.format(valores[i]); });
    el.querySelector('.resultado').textContent = c.calc(valores);
    if (c.plot) el.querySelector('[data-grafico]').innerHTML = c.plot(valores);
  };
  el.addEventListener('input', actualizar);
  actualizar();
}
export { montarRecorrido, montarCalculadora, calculadoras };
