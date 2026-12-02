const letras = ['00','01','11','10'];
const fases = [45,135,225,315];
function montarConstelacion(el) {
  el.innerHTML = `<section class="calculadora"><h3>Constelación QPSK</h3><p>Elegí un dibit para ubicar su símbolo. Este ejemplo usa código Gray y energía unitaria por símbolo.</p>
    <div class="qpsk-dibujo"></div><div class="pasos-onda" aria-label="Dibit">${letras.map(b=>`<button type="button" data-dibit="${b}">${b}</button>`).join('')}</div><p class="resultado" aria-live="polite"></p></section>`;
  function mostrar(dibit) {
    const i = letras.indexOf(dibit);
    const puntos = [[164,43],[78,43],[78,129],[164,129]];
    const [x,y] = puntos[i];
    el.querySelector('.qpsk-dibujo').innerHTML = `<svg viewBox="0 0 248 174" role="img" aria-label="Constelación de cuatro puntos. Dibit ${dibit} en ${fases[i]} grados.">
    <circle cx="121" cy="86" r="61" class="guia"/><path class="eje" d="M18 86H225M121 160V12"/><text x="224" y="80">I</text><text x="128" y="18">Q</text>
    <path d="M121 86L${x} ${y}" class="onda"/>${puntos.map(([px,py],j)=>`<circle cx="${px}" cy="${py}" r="${i===j?6:4}" class="${i===j?'elegido':'punto'}"/><text x="${px+(px>121?10:-10)}" y="${py+4}" text-anchor="${px>121?'start':'end'}">${letras[j]}</text>`).join('')}</svg>`;
    el.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.dibit === dibit)));
    el.querySelector('.resultado').textContent = `${dibit} · fase de ${fases[i]}° · I = ${x>121?'+':'−'}1/√2 · Q = ${y<86?'+':'−'}1/√2.`;
  }
  el.addEventListener('click',e=>{const b=e.target.closest('[data-dibit]'); if(b) mostrar(b.dataset.dibit);});
  mostrar('00');
}
function montarLinea(el) {
  el.innerHTML = `<section class="calculadora"><h3>Códigos de línea</h3><p>Compará los pulsos de la misma secuencia binaria. Probá una racha larga de ceros para ver dónde se pierde la referencia de reloj.</p>
    <label>Secuencia de 1 a 12 bits <input class="bits-input" type="text" value="10110001" maxlength="12" inputmode="numeric" spellcheck="false"></label>
    <div class="pasos-onda">${['NRZ-L','Manchester','AMI'].map(c=>`<button type="button" data-codigo="${c}">${c}</button>`).join('')}</div>
    <div data-senal></div><p class="resultado" aria-live="polite"></p></section>`;
  let codigo = 'NRZ-L';
  const descripciones = { 'NRZ-L':'Convención de esta gráfica: 1 en +V y 0 en −V.', Manchester:'Convención de esta gráfica: 1 sube de −V a +V en el centro del bit, y 0 baja de +V a −V.', AMI:'Cada 1 alterna entre +V y −V. El primer 1 es positivo y los ceros se dibujan a 0 V.' };
  const input = el.querySelector('input');
  function actualizar() {
    const seq = input.value, dibujo = el.querySelector('[data-senal]'), salida = el.querySelector('.resultado');
    el.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.codigo === codigo)));
    const valido = /^[01]{1,12}$/.test(seq);
    input.setAttribute('aria-invalid', String(!valido));
    if (!valido) { dibujo.replaceChildren(); salida.textContent = 'Ingresá entre 1 y 12 bits usando solo 0 y 1.'; return; }
    let anterior = -1;
    const path = [];
    const xs = i=>32 + 360*i/seq.length, ys = n=>58 - n*27;
    for (let i=0; i<seq.length; i++) {
      const bit = Number(seq[i]), nivel = bit ? 1 : -1;
      let niveles = [nivel];
      if (codigo === 'Manchester') niveles = [-nivel,nivel];
      if (codigo === 'AMI') { if (bit) anterior *= -1; niveles = [bit ? anterior : 0]; }
      niveles.forEach((n,j)=>{path.push(`${path.length?'L':'M'}${xs(i+j/niveles.length)} ${ys(n)}H${xs(i+(j+1)/niveles.length)}`);});
    }
    dibujo.innerHTML = `<svg class="mini-onda" viewBox="0 0 408 116" role="img" aria-label="${codigo} para ${seq}"><text x="2" y="34">+V</text><text x="8" y="62">0</text><text x="2" y="89">−V</text>
    <path class="eje" d="M32 58H392"/>${[...seq].map((b,i)=>`<path class="guia" d="M${xs(i)} 14V96"/><text x="${xs(i+.5)}" y="111" text-anchor="middle">${b}</text>`).join('')}
    <path class="onda" d="${path.join('')}"/></svg>`;
    salida.textContent = descripciones[codigo];
  }
  el.addEventListener('click', e=>{const b=e.target.closest('[data-codigo]'); if (b) {codigo=b.dataset.codigo; actualizar();}});
  input.addEventListener('input', actualizar);
  actualizar();
}
export { montarConstelacion, montarLinea };
