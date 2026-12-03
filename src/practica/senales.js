import { elegir, formato, campo, paso } from "./comun.js";

const ESCALAS_SI = [
  [1e9, "G"], [1e6, "M"], [1e3, "k"], [1, ""],
  [1e-3, "m"], [1e-6, "µ"], [1e-9, "n"],
];

function unidadSI(valor, unidad) {
  const [escala, prefijo] = ESCALAS_SI.find(([factor]) => Math.abs(valor) >= factor * (1 - Number.EPSILON));
  return formato(valor / escala) + " " + prefijo + unidad;
}

function longitudDeOnda() {
  const electromagnetica = Math.random() < .5;
  const frecuenciaHz = electromagnetica ? elegir([433e6, 900e6, 2.4e9, 5e9, 5.8e9]) : elegir([200, 500, 1000, 5000, 20000]);
  const velocidad = electromagnetica ? 3e8 : 340;
  const longitudCm = velocidad / frecuenciaHz * 100;
  return {
    pregunta: `${electromagnetica ? "Una onda electromagnética en el espacio libre (c = 3×10⁸ m/s)" : "Una onda sonora (v = 340 m/s)"} tiene una frecuencia de ${unidadSI(frecuenciaHz, "Hz")}. ¿Cuál es su longitud de onda?`,
    campos: [
      campo("λ =", "cm", longitudCm),
    ],
    pasos: [
      paso(
        "Identificar los datos",
        "Antes de calcular hay que saber qué se conoce y en qué unidad. La velocidad depende del medio: el sonido viaja a 340 m/s y las ondas electromagnéticas en el espacio libre a 3×10⁸ m/s.",
        `f = ${unidadSI(frecuenciaHz, "Hz")} · v = ${electromagnetica ? "3×10⁸" : "340"} m/s`,
      ),
      paso(
        "Elegir la fórmula",
        "La longitud de onda λ es la distancia que avanza la onda en un período. Como el período es T = 1/f y en ese tiempo la onda recorre v·T, resulta λ = v/f: a mayor frecuencia, menor longitud de onda.",
        "λ = v / f",
      ),
      paso(
        "Reemplazar y calcular",
        "Se divide la velocidad por la frecuencia, las dos en unidades del SI (m/s y Hz) para que el resultado salga en metros.",
        `λ = ${electromagnetica ? "3×10⁸" : "340"} / ${formato(frecuenciaHz, 0)} = ${formato(velocidad / frecuenciaHz, 4)} m`,
      ),
      paso(
        "Pasar a la unidad pedida",
        "El enunciado pide centímetros: 1 m = 100 cm. Control rápido: a 2,4 GHz en el espacio libre se obtienen 12,5 cm.",
        `${formato(velocidad / frecuenciaHz, 4)} m × 100 = ${formato(longitudCm, 3)} cm`,
      ),
    ],
  };
}

function trenDePulsos() {
  const periodoMs = elegir([1, 2, 4, 5, 10]);
  const ordenPrimerCero = elegir([2, 4, 5, 8, 10]);
  const amplitud = elegir([1, 2, 4, 5]);
  const anchoMs = periodoMs / ordenPrimerCero;
  return {
    pregunta: `Un tren de pulsos rectangulares unipolares, de nivel cero entre pulsos, tiene amplitud A = ${amplitud} V, período T = ${periodoMs} ms y ancho de pulso p = ${formato(anchoMs, 3)} ms. Calculá:`,
    campos: [
      campo("Frecuencia fundamental (separación de las rayas)", "kHz", 1 / periodoMs),
      campo("Primer cruce por cero del espectro", "kHz", 1 / anchoMs),
      campo("Orden armónico del primer cero (T/p)", "", ordenPrimerCero),
      campo("Valor medio C0", "V", amplitud / ordenPrimerCero),
    ],
    pasos: [
      paso(
        "Identificar los datos",
        "En un tren de pulsos importan tres valores: la amplitud A, el período T (cada cuánto se repite) y el ancho de pulso p (cuánto dura encendido). La relación T/p condiciona cómo se reparte la energía en el espectro.",
        `A = ${amplitud} V · T = ${periodoMs} ms · p = ${formato(anchoMs, 3)} ms · T/p = ${ordenPrimerCero}`,
      ),
      paso(
        "Frecuencia fundamental",
        "El espectro de una señal periódica es de rayas: aparecen en múltiplos de la fundamental f0 = 1/T, así que las rayas se separan 1/T. Si el período crece, las rayas se juntan.",
        `f0 = 1/T = 1/${periodoMs} ms = ${formato(1 / periodoMs, 3)} kHz`,
      ),
      paso(
        "Primer cruce por cero",
        "La altura de las rayas sigue una envolvente sinc, que se anula por primera vez en 1/p (la inversa del ancho del pulso). Ese punto marca el ancho de banda aproximado: pulsos más angostos ocupan más espectro.",
        `1/p = 1/${formato(anchoMs, 3)} ms = ${formato(1 / anchoMs, 3)} kHz (= ${ordenPrimerCero} × f0)`,
      ),
      paso(
        "Ubicar el primer cero en la grilla de armónicas",
        "Entre 0 y 1/p entran (1/p)/(1/T) = T/p separaciones entre rayas. La última raya cae justo sobre el cero, por eso su amplitud es nula.",
        `T/p = ${periodoMs}/${formato(anchoMs, 3)} = ${ordenPrimerCero}`,
      ),
      paso(
        "Valor medio C0",
        "C0 es la raya en frecuencia cero, la componente continua: el valor medio de la señal en un período. Un pulso de altura A que dura p dentro de T promedia A·p/T.",
        `C0 = A·p/T = ${amplitud} × ${formato(anchoMs, 3)}/${periodoMs} = ${formato(amplitud / ordenPrimerCero, 3)} V`,
      ),
    ],
  };
}

function anchoDeBandaPulso() {
  const duracionUs = elegir([0.5, 1, 2, 4, 5, 10]);
  return {
    pregunta: `Un pulso rectangular único (aperiódico) tiene un ancho p = ${formato(duracionUs, 2)} µs. Calculá el ancho de banda desde 0 Hz hasta el primer cero y cómo cambia si el pulso se duplica en ancho.`,
    campos: [
      campo("Ancho de banda", "MHz", 1 / duracionUs),
      campo("Ancho de banda con p duplicado", "MHz", 1 / (2 * duracionUs)),
    ],
    pasos: [
      paso(
        "Reconocer el tipo de señal",
        "Un pulso único no se repite: es una señal aperiódica. Su espectro no tiene rayas sino que es continuo y tiene forma de sinc, y el ancho de banda se toma hasta el primer cruce por cero.",
        `p = ${formato(duracionUs, 2)} µs`,
      ),
      paso(
        "Aplicar la relación inversa",
        "Cuanto más corto es el pulso en el tiempo, más ancho es su espectro, y viceversa. El primer cero de la sinc está en 1/p.",
        "BW ≈ 1/p",
      ),
      paso(
        "Calcular con las unidades",
        "1/µs equivale a 10⁶ Hz = 1 MHz, así que si p está en µs el ancho de banda sale directo en MHz.",
        `BW = 1/${formato(duracionUs, 2)} µs = ${formato(1 / duracionUs, 3)} MHz`,
      ),
      paso(
        "Efecto de duplicar el ancho",
        "Si el pulso se ensancha al doble, el espectro se angosta a la mitad: el producto p·BW se mantiene constante.",
        `p = ${formato(2 * duracionUs, 2)} µs → BW = 1/${formato(2 * duracionUs, 2)} = ${formato(1 / (2 * duracionUs), 3)} MHz`,
      ),
    ],
  };
}

function filtroRcPasaBajos() {
  const resistencia = elegir([100, 220, 470, 1000, 2200, 4700, 10000]);
  const capacidad = elegir([10e-9, 22e-9, 47e-9, 100e-9, 220e-9, 1e-6]);
  const multiplo = elegir([2, 5, 10]);
  const corteHz = 1 / (2 * Math.PI * resistencia * capacidad);
  const gananciaDb = -10 * Math.log10(1 + multiplo * multiplo);
  return {
    pregunta: `Un filtro pasa bajos RC de primer orden tiene R = ${unidadSI(resistencia, "Ω")} y C = ${unidadSI(capacidad, "F")}. Calculá la frecuencia de corte y la ganancia, en dB, a una frecuencia ${multiplo} veces mayor que fc.`,
    campos: [
      campo("Frecuencia de corte", "Hz", corteHz),
      campo("Ganancia en f = " + multiplo + "·fc", "dB", gananciaDb),
    ],
    pasos: [
      paso(
        "Entender qué hace el filtro",
        "Un pasa bajos deja pasar las frecuencias bajas y atenúa las altas. Queda definido por su frecuencia de corte fc.",
        `R = ${unidadSI(resistencia, "Ω")} · C = ${unidadSI(capacidad, "F")}`,
      ),
      paso(
        "Frecuencia de corte",
        "fc es la frecuencia en la que la reactancia del capacitor iguala a la resistencia (Xc = R). Ahí la ganancia en tensión cae a 0,707, es decir −3 dB respecto del máximo.",
        `fc = 1/(2πRC) = 1/(2π × ${resistencia} × ${capacidad.toExponential(1).replace(".", ",")}) = ${formato(corteHz, 1)} Hz`,
      ),
      paso(
        "Relación f / fc",
        "La ganancia no depende de la frecuencia en sí, sino de cuántas veces supera a fc.",
        `f = ${multiplo}·fc → f/fc = ${multiplo}`,
      ),
      paso(
        "Ganancia en veces",
        "Para un RC de primer orden, Gv = 1/√(1 + (f/fc)²). En f = fc vale 0,707; mucho más arriba, Gv ≈ fc/f.",
        `Gv = 1/√(1 + ${multiplo}²) = ${formato(1 / Math.sqrt(1 + multiplo * multiplo), 4)}`,
      ),
      paso(
        "Pasar a dB",
        "La ganancia de tensión en dB es 20·log(Gv) (la potencia es proporcional al cuadrado de la tensión). El signo negativo indica atenuación. Control: a 2·fc son unos −7 dB y a 10·fc, −20 dB (≈ 6 dB por octava).",
        `20·log(${formato(1 / Math.sqrt(1 + multiplo * multiplo), 4)}) = ${formato(gananciaDb, 2)} dB`,
      ),
    ],
  };
}

export const unidad2 = [
  { id: "longitud-de-onda", titulo: "Longitud de onda", generar: longitudDeOnda },
  { id: "tren-de-pulsos", titulo: "Tren de pulsos", generar: trenDePulsos },
  { id: "ancho-de-banda-pulso", titulo: "Ancho de banda de un pulso", generar: anchoDeBandaPulso },
  { id: "filtro-rc-pasa-bajos", titulo: "Filtro RC pasa bajos", generar: filtroRcPasaBajos },
];
