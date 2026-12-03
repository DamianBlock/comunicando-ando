import { elegir, formato, campo, paso } from "./comun.js";

const LETRAS = "ABCDEFGH";
const DISTRIBUCIONES = [
  [0.5, 0.25, 0.125, 0.125], [0.7, 0.1, 0.1, 0.1], [0.4, 0.3, 0.2, 0.1],
  [0.35, 0.25, 0.2, 0.15, 0.05], [0.25, 0.25, 0.25, 0.25],
  [0.2, 0.2, 0.2, 0.2, 0.2], [0.5, 0.2, 0.2, 0.1],
  [0.04, 0.35, 0.25, 0.15, 0.2, 0.01], [0.4, 0.3, 0.15, 0.1, 0.05],
  [0.5, 0.2, 0.15, 0.1, 0.05], [0.3, 0.25, 0.2, 0.15, 0.1],
  [0.35, 0.3, 0.2, 0.1, 0.05],
];

function formatoProbabilidad(p) {
  return Number.isInteger(Math.log2(1 / p)) ? "1/" + (1 / p) : formato(p, 3);
}

function barajar(valores) {
  const copia = [...valores];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function entropia(probabilidades) {
  return probabilidades.reduce((suma, p) => suma - p * Math.log2(p), 0);
}

function tablaProbabilidades(probabilidades) {
  return probabilidades.map((p, i) => LETRAS[i] + " = " + formato(p, 3)).join(" · ");
}

function huffman(probabilidades) {
  const grupos = probabilidades.map((peso, i) => ({ letras: LETRAS[i], peso }));
  const codigos = Object.fromEntries(grupos.map(({ letras }) => [letras, ""]));
  const uniones = [];
  while (grupos.length > 1) {
    grupos.sort((a, b) => a.peso - b.peso || a.letras.localeCompare(b.letras, "es"));
    const [izquierda, derecha] = grupos.splice(0, 2);
    const peso = Math.round((izquierda.peso + derecha.peso) * 1e6) / 1e6;
    uniones.push(izquierda.letras + " (" + formato(izquierda.peso) + ") + " +
      derecha.letras + " (" + formato(derecha.peso) + ") = " + formato(peso, 4));
    for (const letra of izquierda.letras) codigos[letra] = "0" + codigos[letra];
    for (const letra of derecha.letras) codigos[letra] = "1" + codigos[letra];
    // Las probabilidades de entrada son decimales. Un empate debe resolverse por las letras.
    grupos.push({ letras: izquierda.letras + derecha.letras, peso });
  }
  return { uniones, codigos };
}

function autoinformacion() {
  const variante = elegir([0, 1, 2]);
  if (variante === 0) {
    const probabilidad = elegir([1 / 2, 1 / 4, 1 / 8, 1 / 16, 1 / 32, 0.1, 0.2, 0.05, 0.4]);
    const informacion = Math.log2(1 / probabilidad);
    return {
      pregunta: `Un símbolo se presenta con probabilidad P = ${formatoProbabilidad(probabilidad)}. ¿Cuánta información aporta?`,
      campos: [
        campo("I", "bits", informacion, 0.02),
      ],
      pasos: [
        paso(
          "Idea de información",
          "Un evento poco probable sorprende más y por eso aporta más información. La información disminuye de forma logarítmica al aumentar la probabilidad.",
          `P = ${formatoProbabilidad(probabilidad)}`,
        ),
        paso(
          "Fórmula",
          "La autoinformación usa el logaritmo en base 2 para medirla en bits.",
          "I = log₂(1/P)",
        ),
        paso(
          "Calcular",
          `1/P = ${formato(1 / probabilidad, 3)}`,
          `I = log₂(${formato(1 / probabilidad, 3)}) = ${formato(informacion, 3)} bits`,
        ),
        paso(
          "Control",
          "Si P = 1/2 la información es 1 bit (moneda); si P = 1/8, son 3 bits.",
          "",
        ),
      ],
    };
  }
  if (variante === 1) {
    const cantidad = elegir([6, 10, 16, 27, 32, 52]);
    const informacion = Math.log2(cantidad);
    return {
      pregunta: `Se elige al azar una de ${cantidad} opciones igualmente probables. ¿Cuánta información aporta conocer el resultado?`,
      campos: [
        campo("I", "bits", informacion, 0.02),
      ],
      pasos: [
        paso(
          "Probabilidad de cada opción",
          "Si las N opciones son equiprobables, cada una tiene la misma probabilidad.",
          `P = 1/${cantidad}`,
        ),
        paso(
          "Aplicar la fórmula",
          "I = log₂(1/P) = log₂(N).",
          `I = log₂(${cantidad}) = ${formato(informacion, 3)} bits`,
        ),
        paso(
          "Control",
          "Con 16 opciones son 4 bits; con 32, 5 bits; con 27 letras, 4,75 bits.",
          "",
        ),
      ],
    };
  }
  const probabilidades = [.5, .25, .125, .125];
  const simbolos = barajar(["A", "B", "C", "D"]).concat(elegir([["A"], ["B", "A"]])).slice(0, elegir([4, 5]));
  const mensaje = simbolos.join("");
  const bitsPorSimbolo = simbolos.map(c => Math.log2(1 / probabilidades["ABCD".indexOf(c)]));
  const informacion = bitsPorSimbolo.reduce((a, b) => a + b, 0);
  return {
    pregunta: `Una fuente emite A, B, C y D con probabilidades 1/2, 1/4, 1/8 y 1/8, de forma independiente. ¿Cuánta información contiene el mensaje ${mensaje}?`,
    campos: [
      campo("I total", "bits", informacion, 0.02),
    ],
    pasos: [
      paso(
        "Información de cada símbolo",
        "Cada símbolo aporta I = log₂(1/P): A = 1 bit, B = 2 bits, C = 3 bits y D = 3 bits.",
        "",
      ),
      paso(
        "Sumar",
        "Como los símbolos son independientes, la información del mensaje es la suma de la de cada símbolo.",
        `${simbolos.map((c, i) => `I(${c}) = ${bitsPorSimbolo[i]}`).join(" + ")} = ${formato(informacion, 0)} bits`,
      ),
    ],
  };
}

function bitsPorSimbolo() {
  const cantidad = elegir([8, 16, 27, 52, 100, 256, 1024, 2048, 4096]);
  const informacion = Math.log2(cantidad);
  const bitsPalabra = Math.ceil(informacion);
  return {
    pregunta: `Una fuente tiene ${cantidad} símbolos distintos. Si cada uno se envía con una palabra binaria de longitud fija, ¿cuántos bits hacen falta por símbolo? ¿Cuánta información aporta cada uno si son equiprobables?`,
    campos: [
      campo("Bits de la palabra", "bits", bitsPalabra, 0.01),
      campo("Información por símbolo", "bits", informacion, 0.02),
    ],
    pasos: [
      paso(
        "Qué se pide",
        "Con n bits se forman 2ⁿ palabras distintas. Hay que usar la menor cantidad de bits que alcance para los N símbolos.",
        `Se necesita 2ⁿ ≥ ${cantidad}`,
      ),
      paso(
        "Despejar n",
        "Se toma el logaritmo en base 2 y se redondea hacia arriba, porque no existen fracciones de bit en una palabra.",
        `log₂(${cantidad}) = ${formato(informacion, 3)} → n = ${bitsPalabra} bits`,
      ),
      paso(
        "Información de un símbolo",
        "Si son equiprobables, P = 1/N y I = log₂(N). Coincide con la longitud fija si N es una potencia de dos. En otro caso, algunos patrones binarios quedan sin asignar.",
        `I = log₂(${cantidad}) = ${formato(informacion, 3)} bits`,
      ),
    ],
  };
}

function entropiaYRedundancia() {
  const probabilidades = elegir(DISTRIBUCIONES);
  const cantidad = probabilidades.length;
  const entropiaMedia = entropia(probabilidades);
  const entropiaMaxima = Math.log2(cantidad);
  const redundancia = (entropiaMaxima - entropiaMedia) / entropiaMaxima * 100;
  return {
    pregunta: `Una fuente discreta sin memoria genera ${cantidad} símbolos con estas probabilidades: ${tablaProbabilidades(probabilidades)}. Calculá la entropía, la entropía máxima y la redundancia.`,
    campos: [
      campo("H", "bits/símbolo", entropiaMedia, 0.015),
      campo("Hmax", "bits/símbolo", entropiaMaxima, 0.015),
      campo("Redundancia", "%", redundancia, 0.3),
    ],
    pasos: [
      paso(
        "Información de cada símbolo",
        "La entropía es la información promedio, así que primero se calcula cuánto aporta cada símbolo: I = log₂(1/P).",
        probabilidades.map((p, i) => `I(${LETRAS[i]}) = log₂(1/${formato(p, 3)}) = ${formato(Math.log2(1 / p), 3)} bits`).join("\n"),
      ),
      paso(
        "Promediar con las probabilidades",
        "H = Σ P·log₂(1/P): cada información se pesa con la frecuencia con que aparece el símbolo.",
        probabilidades.map((p, i) => `${formato(p, 3)} × ${formato(Math.log2(1 / p), 3)} = ${formato(p * Math.log2(1 / p), 4)}`).join("\n") + `\nH = ${formato(entropiaMedia, 3)} bits/símbolo`,
      ),
      paso(
        "Entropía máxima",
        "H es máxima cuando todos los símbolos son equiprobables: Hmax = log₂(N).",
        `Hmax = log₂(${cantidad}) = ${formato(entropiaMaxima, 3)} bits/símbolo`,
      ),
      paso(
        "Redundancia",
        "Mide qué parte de la capacidad máxima de la fuente no se aprovecha: es lo predecible. Una fuente equiprobable tiene redundancia 0.",
        `Rd = (Hmax − H)/Hmax × 100 = (${formato(entropiaMaxima, 3)} − ${formato(entropiaMedia, 3)})/${formato(entropiaMaxima, 3)} × 100 = ${formato(redundancia, 2)} %`,
      ),
    ],
  };
}

function tasaDeInformacion() {
  const variante = elegir([0, 1]);
  if (variante === 0) {
    const probabilidades = elegir(DISTRIBUCIONES);
    const entropiaMedia = entropia(probabilidades);
    const ritmoSimbolos = elegir([500, 1000, 2000, 5000]);
    const tasa = ritmoSimbolos * entropiaMedia;
    const tasaMaxima = ritmoSimbolos * Math.log2(probabilidades.length);
    return {
      pregunta: `La fuente tiene ${probabilidades.length} símbolos con ${tablaProbabilidades(probabilidades)} y emite r = ${ritmoSimbolos} símbolos/s. Calculá la entropía, la tasa de información y la tasa máxima posible.`,
      campos: [
        campo("H", "bits/símbolo", entropiaMedia, 0.015),
        campo("R", "bps", tasa, tasa * 0.01),
        campo("R máxima (equiprobables)", "bps", tasaMaxima, tasaMaxima * 0.01),
      ],
      pasos: [
        paso(
          "Entropía",
          "Primero se necesita la información promedio por símbolo.",
          `H = Σ P·log₂(1/P) = ${formato(entropiaMedia, 3)} bits/símbolo`,
        ),
        paso(
          "Tasa de información",
          "Dos fuentes con igual entropía pueden diferir en velocidad. La tasa multiplica la información por símbolo por los símbolos por segundo (símbolos de igual duración).",
          `R = r·H = ${ritmoSimbolos} × ${formato(entropiaMedia, 3)} = ${formato(tasa, 1)} bps`,
        ),
        paso(
          "Tasa máxima",
          "R es máxima cuando los símbolos son equiprobables, porque H = log₂(N).",
          `Rmax = r·log₂(${probabilidades.length}) = ${ritmoSimbolos} × ${formato(Math.log2(probabilidades.length), 3)} = ${formato(tasaMaxima, 1)} bps`,
        ),
      ],
    };
  }
  const probPunto = elegir([0.5, 0.6, 2 / 3, 0.75]);
  const duracionPunto = elegir([0.1, 0.2]);
  const duracionRaya = elegir([0.3, 0.4]);
  const entropiaMedia = probPunto * Math.log2(1 / probPunto) + (1 - probPunto) * Math.log2(1 / (1 - probPunto));
  const duracionMedia = probPunto * duracionPunto + (1 - probPunto) * duracionRaya;
  const tasa = entropiaMedia / duracionMedia;
  return {
    pregunta: `Una fuente telegráfica emite punto con probabilidad ${formato(probPunto, 3)} (dura ${duracionPunto} s) y raya con probabilidad ${formato(1 - probPunto, 3)} (dura ${duracionRaya} s). Calculá la entropía, la duración promedio del símbolo y la tasa de información.`,
    campos: [
      campo("H", "bits/símbolo", entropiaMedia, 0.015),
      campo("Duración promedio", "s", duracionMedia, 0.002),
      campo("R", "bps", tasa, tasa * 0.01),
    ],
    pasos: [
      paso(
        "Entropía",
        "Fuente de dos símbolos con probabilidades distintas.",
        `H = ${formato(probPunto, 3)}·log₂(1/${formato(probPunto, 3)}) + ${formato(1 - probPunto, 3)}·log₂(1/${formato(1 - probPunto, 3)}) = ${formato(entropiaMedia, 3)} bits/símbolo`,
      ),
      paso(
        "Duración promedio del símbolo",
        "Como los símbolos duran distinto, se promedia con las probabilidades: σ = ΣPj·σj.",
        `σ = ${formato(probPunto, 3)} × ${duracionPunto} + ${formato(1 - probPunto, 3)} × ${duracionRaya} = ${formato(duracionMedia, 4)} s`,
      ),
      paso(
        "Tasa de información",
        "R = H/σ: bits promedio por símbolo dividido por segundos promedio por símbolo.",
        `R = ${formato(entropiaMedia, 3)} / ${formato(duracionMedia, 4)} = ${formato(tasa, 2)} bps`,
      ),
    ],
  };
}

function codigoDeHuffman() {
  const base = elegir(DISTRIBUCIONES.filter(s => s.length >= 5));
  const probabilidades = barajar(base);
  const cantidad = probabilidades.length;
  const entropiaMedia = entropia(probabilidades);
  const { uniones, codigos } = huffman(probabilidades);
  const longitudMedia = probabilidades.reduce((s, p, i) => s + p * codigos[LETRAS[i]].length, 0);
  const eficiencia = entropiaMedia / longitudMedia * 100;
  const indiceMasProbable = probabilidades.indexOf(Math.max(...probabilidades));
  const longitudMasProbable = codigos[LETRAS[indiceMasProbable]].length;
  const ordenados = probabilidades.map((p, i) => [LETRAS[i], p]).sort((a, b) => b[1] - a[1]);
  return {
    pregunta: `Una fuente sin memoria tiene ${cantidad} símbolos con ${tablaProbabilidades(probabilidades)}. Construí el código de Huffman y calculá la entropía, la longitud media y la eficiencia. En cada empate de peso elegí primero el nombre alfabéticamente menor. Al unir dos grupos, concatená sus nombres en el orden de extracción.`,
    campos: [
      campo("H", "bits/símbolo", entropiaMedia, 0.015),
      campo("Longitud media L", "dígitos/símbolo", longitudMedia, 0.015),
      campo("Eficiencia η", "%", eficiencia, 0.3),
      campo("Bits del símbolo " + LETRAS[indiceMasProbable] + " (de probabilidad máxima)", "bits", longitudMasProbable, 0.01),
    ],
    pasos: [
      paso(
        "Ordenar de mayor a menor",
        "Huffman parte de la lista de símbolos ordenada por probabilidad decreciente.",
        ordenados.map(x => `${x[0]}: ${formato(x[1], 3)}`).join(" · "),
      ),
      paso(
        "Combinar de a dos las menores",
        "En cada etapa se suman las dos probabilidades más chicas, se reubica el nuevo grupo en la lista ordenada y se repite hasta llegar a 1,00. Así los símbolos poco probables quedan más abajo en el árbol y reciben códigos largos.",
        uniones.map((x, i) => `Etapa ${i + 1}: ${x}`).join("\n"),
      ),
      paso(
        "Asignar 0 y 1",
        "En cada unión se marca una rama con 0 y la otra con 1 (elegirlo de otra forma cambia los códigos, no sus longitudes). Después se lee cada símbolo desde la raíz hasta la hoja.",
        probabilidades.map((p, i) => `${LETRAS[i]} (${formato(p, 3)}) → ${codigos[LETRAS[i]]} (${codigos[LETRAS[i]].length} bits)`).join("\n"),
      ),
      paso(
        "Longitud media",
        "L = ΣPi·Li: la longitud de cada código pesada por su probabilidad. Por el teorema de la fuente, L ≥ H.",
        probabilidades.map((p, i) => `${formato(p, 3)} × ${codigos[LETRAS[i]].length}`).join(" + ") + `\nL = ${formato(longitudMedia, 3)} dígitos/símbolo`,
      ),
      paso(
        "Entropía",
        "Es el piso teórico de L.",
        `H = ${formato(entropiaMedia, 3)} bits/símbolo`,
      ),
      paso(
        "Eficiencia",
        "η = H/L mide qué tan cerca está el código del mínimo teórico (100 % sería perfecto).",
        `η = ${formato(entropiaMedia, 3)} / ${formato(longitudMedia, 3)} × 100 = ${formato(eficiencia, 2)} %`,
      ),
    ],
  };
}

export const unidad4 = [
  { id: "autoinformacion", titulo: "Autoinformación", generar: autoinformacion },
  { id: "bits-por-simbolo", titulo: "Bits por símbolo", generar: bitsPorSimbolo },
  { id: "entropia-y-redundancia", titulo: "Entropía y redundancia", generar: entropiaYRedundancia },
  { id: "tasa-de-informacion", titulo: "Tasa de información", generar: tasaDeInformacion },
  { id: "codigo-de-huffman", titulo: "Código de Huffman", generar: codigoDeHuffman },
];
