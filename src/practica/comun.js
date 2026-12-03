export function elegir(valores) {
  return valores[Math.floor(Math.random() * valores.length)];
}

export function formato(valor, decimales = 2) {
  return String(Number(valor.toFixed(decimales))).replace(".", ",");
}

export function campo(etiqueta, unidad, valor, tolerancia = Math.max(Math.abs(valor) * 0.03, 0.001)) {
  return { etiqueta, unidad, valor, tolerancia };
}

export function paso(titulo, texto, cuenta = "") {
  return cuenta ? { titulo, texto, cuenta } : { titulo, texto };
}
