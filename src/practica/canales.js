import { elegir, formato, campo, paso } from "./comun.js";

function frecuencia(hz) {
  return hz >= 1e6 ? formato(hz / 1e6, 3) + " MHz" : formato(hz, 0) + " Hz";
}

function tasaBits(bps) {
  return bps >= 1e6 ? ["Mbps", bps / 1e6] : ["kbps", bps / 1e3];
}

function tasaSimbolos(simbolosPorSegundo) {
  return simbolosPorSegundo >= 1e6
    ? ["M símbolos/s", simbolosPorSegundo / 1e6]
    : ["k símbolos/s", simbolosPorSegundo / 1e3];
}

function nyquist() {
  const bandaHz = elegir([3100, 3000, 4000, 1e6, 5e6, 20e6]);
  const niveles = elegir([2, 4, 8, 16]);
  const capacidad = 2 * bandaHz * Math.log2(niveles);
  if (Math.random() < .6) {
    const [unidad, valor] = tasaBits(capacidad);
    return {
      pregunta: `Un canal ideal de banda base, sin ruido, tiene un ancho de banda B = ${frecuencia(bandaHz)} y se usan señales de M = ${niveles} niveles. ¿Cuál es la capacidad según Nyquist?`,
      campos: [
        campo("Bits por símbolo", "bits", Math.log2(niveles), 0.01),
        campo("Capacidad C", unidad, valor, valor * 0.01),
      ],
      pasos: [
        paso(
          "Identificar los datos",
          "Nyquist describe un canal ideal: sin ruido ni distorsión, con ancho de banda finito. Lo único que limita la velocidad es B y la cantidad de niveles M que se pueden distinguir.",
          `B = ${frecuencia(bandaHz)} · M = ${niveles} niveles`,
        ),
        paso(
          "Bits que lleva cada símbolo",
          "Con M niveles equiprobables, cada elemento de señal representa log₂(M) bits. Por ejemplo, 4 niveles dan 2 bits (dibits).",
          `log₂(${niveles}) = ${formato(Math.log2(niveles), 0)} bits`,
        ),
        paso(
          "Aplicar la fórmula de Nyquist",
          "Se pueden enviar como máximo 2B elementos de señal por segundo, y cada uno lleva log₂(M) bits.",
          `C = 2·B·log₂(M) = 2 × ${formato(bandaHz, 0)} × ${formato(Math.log2(niveles), 0)} = ${formato(capacidad, 0)} bps`,
        ),
        paso(
          "Expresar en la unidad pedida",
          "",
          `C = ${formato(valor, 3)} ${unidad}`,
        ),
        paso(
          "Control",
          "Con M = 2 la capacidad es simplemente 2B: para 3100 Hz son 6200 bps, y con 4 niveles 12.400 bps.",
          "",
        ),
      ],
    };
  }
  return {
    pregunta: `Un canal ideal de banda base, sin ruido, tiene un ancho de banda B = ${frecuencia(bandaHz)} y debe transportar C = ${formato(capacidad, 0)} bps. ¿Cuántos niveles M hacen falta?`,
    campos: [
      campo("Bits por símbolo", "bits", Math.log2(niveles), 0.01),
      campo("Niveles M", "", niveles, 0.05),
    ],
    pasos: [
      paso(
        "Identificar los datos",
        "Se conoce la capacidad pedida y el ancho de banda; hay que despejar cuántos niveles distinguibles se necesitan.",
        `C = ${formato(capacidad, 0)} bps · B = ${frecuencia(bandaHz)}`,
      ),
      paso(
        "Despejar log₂(M)",
        "De C = 2·B·log₂(M) se obtiene el número de bits que debe llevar cada nivel.",
        `log₂(M) = C/(2B) = ${formato(capacidad, 0)}/(2 × ${formato(bandaHz, 0)}) = ${formato(Math.log2(niveles), 0)} bits`,
      ),
      paso(
        "Pasar a niveles",
        "Se deshace el logaritmo elevando 2 a ese valor.",
        `M = 2^${formato(Math.log2(niveles), 0)} = ${niveles} niveles`,
      ),
      paso(
        "Interpretar",
        "Más niveles permiten más información por elemento de señal, pero el receptor debe poder distinguirlos; en un canal real, el ruido lo limita (Shannon).",
        "",
      ),
    ],
  };
}

function shannonCapacidad() {
  const bandaHz = elegir([3000, 3200, 1e6, 5e6, 20e6, 40e6]);
  const snrDb = elegir([10, 15, 20, 24, 25, 30]);
  const snr = 10 ** (snrDb / 10);
  const capacidad = bandaHz * Math.log2(1 + snr);
  const [unidad, valor] = tasaBits(capacidad);
  return {
    pregunta: `Un canal real tiene un ancho de banda B = ${frecuencia(bandaHz)} y una relación señal/ruido de ${snrDb} dB. ¿Cuál es su capacidad máxima según Shannon?`,
    campos: [
      campo("S/N", "veces", snr, snr * 0.02),
      campo("Capacidad C", unidad, valor, valor * 0.015),
    ],
    pasos: [
      paso(
        "Pasar la SNR de dB a veces",
        "La fórmula de Shannon necesita la relación S/N en veces, no en dB (usar el valor en dB es un error típico).",
        `S/N = 10^(${snrDb}/10) = ${formato(snr, 2)}`,
      ),
      paso(
        "Aplicar la fórmula de Shannon",
        "A diferencia de Nyquist, el canal tiene ruido: la capacidad depende del ancho de banda y de la calidad del canal. El «1 +» incluye a la señal en la potencia total recibida.",
        `C = B·log₂(1 + S/N) = ${formato(bandaHz, 0)} × log₂(${formato(1 + snr, 2)})`,
      ),
      paso(
        "Calcular el logaritmo",
        "log₂(x) = log(x)/log(2). Es la eficiencia espectral: cuántos bps por Hz entrega el canal.",
        `log₂(${formato(1 + snr, 2)}) = ${formato(Math.log2(1 + snr), 3)} bps/Hz`,
      ),
      paso(
        "Capacidad",
        "Multiplicando por el ancho de banda.",
        `C = ${formato(bandaHz, 0)} × ${formato(Math.log2(1 + snr), 3)} = ${formato(capacidad, 0)} bps = ${formato(valor, 3)} ${unidad}`,
      ),
    ],
  };
}

function shannonSnr() {
  const [capacidad, bandaHz] = elegir([[100e6, 20e6], [20e6, 3e6], [54e6, 20e6], [8e6, 1e6], [30e6, 10e6], [10e6, 5e6], [300e6, 40e6]]);
  const eficiencia = capacidad / bandaHz;
  const snr = 2 ** eficiencia - 1;
  const snrDb = 10 * Math.log10(snr);
  return {
    pregunta: `Se quiere una velocidad de ${formato(capacidad / 1e6, 1)} Mbps en un canal de ancho de banda B = ${frecuencia(bandaHz)}. ¿Qué relación señal/ruido debe tener el canal?`,
    campos: [
      campo("C/B", "bps/Hz", eficiencia, eficiencia * 0.01),
      campo("SNR", "veces", snr, snr * 0.03),
      campo("SNR", "dB", snrDb, 0.2),
    ],
    pasos: [
      paso(
        "Plantear Shannon como límite",
        "La velocidad máxima de un canal con ruido es C = B·log₂(1 + SNR). Para lograr una velocidad dada, la SNR tiene que ser al menos la que cumple la igualdad.",
        `${formato(capacidad / 1e6, 1)} Mbps = ${frecuencia(bandaHz)} × log₂(1 + SNR)`,
      ),
      paso(
        "Despejar el logaritmo",
        "Se dividen ambos lados por el ancho de banda; el resultado es la eficiencia espectral necesaria.",
        `log₂(1 + SNR) = C/B = ${formato(eficiencia, 3)} bps/Hz`,
      ),
      paso(
        "Deshacer el logaritmo",
        "Se eleva 2 a ese valor y se resta el 1.",
        `SNR = 2^${formato(eficiencia, 3)} − 1 = ${formato(snr, 2)} veces`,
      ),
      paso(
        "Pasar a dB",
        "SNR(dB) = 10·log(SNR en veces).",
        `10·log(${formato(snr, 2)}) = ${formato(snrDb, 2)} dB`,
      ),
    ],
  };
}

function anchoDeBandaYNiveles() {
  const capacidad = elegir([100e6, 8e6, 54e6, 20e6]);
  const snrDb = elegir([30, 25, 20, 24]);
  const snr = 10 ** (snrDb / 10);
  const bandaHz = capacidad / Math.log2(1 + snr);
  const niveles = Math.sqrt(1 + snr);
  return {
    pregunta: `Un canal tiene una capacidad máxima de ${formato(capacidad / 1e6, 1)} Mbps y una SNR de ${snrDb} dB. Calculá B con Shannon. Suponé que se usan 2B símbolos por segundo y log₂(M) bits de datos por símbolo. Hallá el valor real de M que iguala ambas tasas e indicá si actúa como cota superior o inferior para no superar C con esos supuestos.`,
    campos: [
      campo("Ancho de banda B", "MHz", bandaHz / 1e6, bandaHz / 1e6 * 0.01),
      campo("Umbral teórico M (antes de redondear)", "", niveles, niveles * 0.01),
      campo("¿La cota es superior (1) o inferior (0)?", "", 1, 0.01),
    ],
    pasos: [
      paso(
        "SNR en veces",
        "Shannon trabaja con la relación de potencias, no con los dB.",
        `SNR = 10^(${snrDb}/10) = ${formato(snr, 2)}`,
      ),
      paso(
        "Despejar el ancho de banda",
        "De C = B·log₂(1 + SNR) se obtiene B dividiendo por la eficiencia espectral del canal.",
        `B = C / log₂(1 + SNR) = ${formato(capacidad / 1e6, 1)} M / ${formato(Math.log2(1 + snr), 3)} = ${formato(bandaHz / 1e6, 3)} MHz`,
      ),
      paso(
        "Niveles de codificación",
        "Igualá la tasa de Nyquist a 2B símbolos/s con la capacidad de Shannon. Al cancelar B resulta 2·log₂(M) = log₂(1 + S/N) y, por lo tanto, M² = 1 + S/N.",
        `M = √(1 + ${formato(snr, 2)}) = ${formato(niveles, 2)}`,
      ),
      paso(
        "Máximo o mínimo",
        "Para que la tasa propuesta cumpla 2B·log₂(M) ≤ C, se requiere M ≤ √(1 + S/N). Es una cota bajo los supuestos de este ejercicio. Con otra tasa de símbolos o con redundancia de codificación se puede utilizar otra constelación.",
        `La cota es superior. La mayor potencia de dos por debajo del umbral es ${Math.pow(2, Math.floor(Math.log2(niveles)))} niveles.`,
      ),
    ],
  };
}

function simbolosPorSegundo() {
  const cantidad = elegir([256, 1024, 2048, 4096]);
  const bandaHz = elegir([3200, 1e6, 5e6, 20e6]);
  const snrDb = elegir([20, 25, 30]);
  const bits = Math.log2(cantidad);
  const snr = 10 ** (snrDb / 10);
  const capacidad = bandaHz * Math.log2(1 + snr);
  const ritmoFuente = capacidad / bits;
  const [unidadBits, valorBits] = tasaBits(capacidad);
  const [unidadSimbolos, valorSimbolos] = tasaSimbolos(ritmoFuente);
  return {
    pregunta: `Una fuente tiene ${cantidad} símbolos y representa cada uno con una palabra binaria de longitud fija mínima, sin sobrecarga. El canal tiene B = ${frecuencia(bandaHz)} y una SNR = ${snrDb} dB. ¿Cuántos bits requiere cada símbolo y qué tan rápido se pueden enviar los símbolos?`,
    campos: [
      campo("Bits por símbolo", "bits", bits, 0.01),
      campo("Capacidad C", unidadBits, valorBits, valorBits * 0.015),
      campo("Tasa máxima de símbolos de la fuente", unidadSimbolos, valorSimbolos, valorSimbolos * 0.015),
    ],
    pasos: [
      paso(
        "Bits por símbolo",
        "Con palabras binarias de n bits se forman 2ⁿ símbolos distintos: n = log₂(N).",
        `log₂(${cantidad}) = ${formato(bits, 0)} bits`,
      ),
      paso(
        "Capacidad del canal",
        "El canal impone el límite superior de bits por segundo (Shannon, con la SNR en veces).",
        `SNR = 10^(${snrDb}/10) = ${formato(snr, 0)} · C = ${formato(bandaHz, 0)} × log₂(${formato(1 + snr, 0)}) = ${formato(valorBits, 3)} ${unidadBits}`,
      ),
      paso(
        "Pasar de bits/s a símbolos/s",
        "Cada símbolo ocupa n bits, así que la cantidad de símbolos por segundo es la capacidad dividida por los bits de cada símbolo.",
        `r = C / n = ${formato(capacidad, 0)} / ${formato(bits, 0)} = ${formato(valorSimbolos, 3)} ${unidadSimbolos}`,
      ),
    ],
  };
}

function eficienciaEspectral() {
  const snrDb = elegir([10, 15, 20, 25, 30]);
  const snr = 10 ** (snrDb / 10);
  const eficiencia = Math.log2(1 + snr);
  const energiaRelativa = snr / eficiencia;
  return {
    pregunta: `Un canal tiene una SNR de ${snrDb} dB. Calculá la eficiencia espectral máxima y la relación Eb/N0 correspondiente.`,
    campos: [
      campo("Eficiencia espectral Emax", "bps/Hz", eficiencia, eficiencia * 0.01),
      campo("Eb/N0", "veces", energiaRelativa, energiaRelativa * 0.02),
      campo("Eb/N0", "dB", 10 * Math.log10(energiaRelativa), 0.2),
    ],
    pasos: [
      paso(
        "SNR en veces",
        "Primero se pasa la SNR de dB a veces.",
        `SNR = 10^(${snrDb}/10) = ${formato(snr, 2)}`,
      ),
      paso(
        "Eficiencia espectral",
        "Es la capacidad por cada Hz de ancho de banda y depende solo de la calidad del canal (su SNR).",
        `Emax = C/B = log₂(1 + SNR) = log₂(${formato(1 + snr, 2)}) = ${formato(eficiencia, 3)} bps/Hz`,
      ),
      paso(
        "Eb/N0",
        "Eb/N0 es la «SNR por bit»: la energía por bit relativa a la densidad de ruido. Se obtiene dividiendo la SNR por la eficiencia espectral.",
        `Eb/N0 = SNR/Emax = ${formato(snr, 2)}/${formato(eficiencia, 3)} = ${formato(energiaRelativa, 2)}`,
      ),
      paso(
        "Pasar a dB",
        "Eb/N0(dB) = 10·log(Eb/N0).",
        `10·log(${formato(energiaRelativa, 2)}) = ${formato(10 * Math.log10(energiaRelativa), 2)} dB`,
      ),
    ],
  };
}

function informacionDeUnaSenal() {
  const niveles = elegir([4, 8, 16]);
  const duracionTotal = elegir([8, 16, 20]);
  const duracionSimbolo = elegir([1, 0.5, 0.25]);
  const cantidad = duracionTotal / duracionSimbolo;
  const informacion = cantidad * Math.log2(niveles);
  return {
    pregunta: `Una señal eléctrica usa ${niveles} niveles de tensión equiprobables e independientes de un intervalo al siguiente y se transmite durante T = ${duracionTotal} s, en segmentos de Ts = ${duracionSimbolo} s. ¿Cuántos símbolos contiene y cuánta información transporta?`,
    campos: [
      campo("Cantidad de símbolos m", "", cantidad, 0.01),
      campo("Información total", "bits", informacion, 0.02),
    ],
    pasos: [
      paso(
        "Cantidad de símbolos",
        "Cada segmento de duración Ts lleva un símbolo, así que la señal contiene T/Ts símbolos.",
        `m = T/Ts = ${duracionTotal}/${duracionSimbolo} = ${formato(cantidad, 0)} símbolos`,
      ),
      paso(
        "Información de cada símbolo",
        "Con N niveles equiprobables, cada símbolo aporta log₂(N) bits.",
        `log₂(${niveles}) = ${formato(Math.log2(niveles), 0)} bits`,
      ),
      paso(
        "Información total",
        "Se multiplica la cantidad de símbolos por la información de cada uno: I = m·log₂(N).",
        `I = ${formato(cantidad, 0)} × ${formato(Math.log2(niveles), 0)} = ${formato(informacion, 0)} bits`,
      ),
    ],
  };
}

export const unidad5 = [
  { id: "nyquist", titulo: "Nyquist (canal sin ruido)", generar: nyquist },
  { id: "shannon-capacidad", titulo: "Shannon: capacidad", generar: shannonCapacidad },
  { id: "shannon-snr", titulo: "Shannon: SNR necesaria", generar: shannonSnr },
  { id: "ancho-de-banda-y-niveles", titulo: "Ancho de banda y niveles M", generar: anchoDeBandaYNiveles },
  { id: "simbolos-por-segundo", titulo: "Símbolos por segundo", generar: simbolosPorSegundo },
  { id: "eficiencia-espectral", titulo: "Eficiencia espectral y Eb/N0", generar: eficienciaEspectral },
  { id: "informacion-de-una-senal", titulo: "Información de una señal", generar: informacionDeUnaSenal },
];
