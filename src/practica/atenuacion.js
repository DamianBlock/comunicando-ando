import { elegir, formato, campo, paso } from "./comun.js";

const EXPONENTES = { "-9": "⁻⁹", "-10": "⁻¹⁰", "-11": "⁻¹¹" };

function lineaConAtenuacion() {
  const longitudKm = elegir([2, 3, 4, 5, 8, 10]);
  const perdidaPorKm = elegir([0.2, 0.3, 0.4, 0.5]);
  const entradaMw = elegir([1, 2, 4, 5, 10]);
  const amplificadorDb = elegir([0, 0, 10, 13, 20]);
  const balanceDb = amplificadorDb - perdidaPorKm * longitudKm;
  const salidaMw = entradaMw * 10 ** (balanceDb / 10);
  return {
    pregunta: `Una línea de transmisión de ${longitudKm} km tiene una pérdida de ${formato(perdidaPorKm, 1)} dB/km${amplificadorDb ? ` y lleva un amplificador de ${amplificadorDb} dB` : ""}. Si a la entrada la señal tiene ${entradaMw} mW, calculá la variación total y la potencia de salida.`,
    campos: [
      campo("Variación total", "dB", balanceDb, 0.15),
      campo("Potencia de salida", "mW", salidaMw),
    ],
    pasos: [
      paso(
        "Identificar los datos",
        "Una línea pierde una cantidad fija de dB por cada kilómetro, y un amplificador agrega dB de ganancia. Conviene trabajar en dB porque las pérdidas y ganancias se suman en lugar de multiplicarse.",
        `L = ${longitudKm} km · pérdida = ${formato(perdidaPorKm, 1)} dB/km · ${amplificadorDb ? `ganancia = ${amplificadorDb} dB` : "sin amplificador"} · Pi = ${entradaMw} mW`,
      ),
      paso(
        "Pérdida de la línea",
        "Como los dB se suman, la pérdida total es la pérdida por kilómetro multiplicada por la longitud.",
        `${formato(perdidaPorKm, 1)} dB/km × ${longitudKm} km = ${formato(perdidaPorKm * longitudKm, 2)} dB`,
      ),
      paso(
        "Balance en dB",
        "Las pérdidas cuentan como negativas y las ganancias como positivas. El balance es la suma algebraica.",
        amplificadorDb ? `−${formato(perdidaPorKm * longitudKm, 2)} + ${amplificadorDb} = ${formato(balanceDb, 2)} dB` : `Total = ${formato(balanceDb, 2)} dB`,
      ),
      paso(
        "Pasar a potencia",
        "El decibel es 10·log(Po/Pi); despejando, Po = Pi·10^(dB/10). Con dB negativos la potencia baja (−3 dB es la mitad) y con positivos sube.",
        `Po = ${entradaMw} mW × 10^(${formato(balanceDb, 2)}/10) = ${formato(salidaMw, 3)} mW`,
      ),
    ],
  };
}

function dbYDbm() {
  const variante = elegir([0, 1, 2]);
  if (variante === 0) {
    const entradaMw = elegir([1, 2, 5, 10]);
    const salidaMw = elegir([0.5, 2, 4, 20, 50, 100]);
    const cambioDb = 10 * Math.log10(salidaMw / entradaMw);
    return {
      pregunta: `Una señal pasa de ${entradaMw} mW a ${salidaMw} mW. ¿Cuántos dB varió?`,
      campos: [
        campo("Variación", "dB", cambioDb, 0.15),
      ],
      pasos: [
        paso(
          "Datos y qué se pide",
          "El decibel mide cuántas veces cambió una potencia, en escala logarítmica. Se necesitan la potencia de entrada y la de salida en la misma unidad.",
          `Pi = ${entradaMw} mW · Po = ${salidaMw} mW`,
        ),
        paso(
          "Fórmula",
          "Si Po es mayor que Pi el resultado es positivo (ganancia); si es menor, negativo (atenuación).",
          "dB = 10·log(Po/Pi)",
        ),
        paso(
          "Calcular",
          "Primero se hace el cociente Po/Pi, después el logaritmo decimal y por último se multiplica por 10.",
          `10·log(${salidaMw}/${entradaMw}) = 10·log(${formato(salidaMw / entradaMw, 3)}) = ${formato(cambioDb, 2)} dB`,
        ),
        paso(
          "Interpretar",
          "Referencias útiles: ×2 son +3 dB, ×10 son +10 dB, ×½ son −3 dB.",
          cambioDb > 0 ? "Es una ganancia (amplifica)." : cambioDb < 0 ? "Es una atenuación." : "No hay cambio (0 dB).",
        ),
      ],
    };
  }
  if (variante === 1) {
    const potenciaMw = elegir([0.01, 0.1, 0.5, 2, 10, 100]);
    const potenciaDbm = 10 * Math.log10(potenciaMw);
    return {
      pregunta: `Expresá en dBm una potencia de ${formato(potenciaMw, 2)} mW.`,
      campos: [
        campo("P", "dBm", potenciaDbm, 0.15),
      ],
      pasos: [
        paso(
          "Concepto de dBm",
          "El dBm es un dB con una referencia fija: 1 mW. Por eso 0 dBm = 1 mW, y las potencias menores que 1 mW dan dBm negativos.",
          `P = ${formato(potenciaMw, 2)} mW`,
        ),
        paso(
          "Dividir por la referencia",
          "Se compara la potencia con 1 mW para obtener una relación sin unidades.",
          `${formato(potenciaMw, 2)} mW / 1 mW = ${formato(potenciaMw, 2)}`,
        ),
        paso(
          "Aplicar 10·log",
          "Es la misma fórmula del decibel, con la referencia ya incluida.",
          `dBm = 10·log(${formato(potenciaMw, 2)}) = ${formato(potenciaDbm, 2)} dBm`,
        ),
        paso(
          "Control",
          "Valores de referencia para chequear el resultado.",
          "1 mW = 0 dBm · 10 mW = 10 dBm · 100 mW = 20 dBm",
        ),
      ],
    };
  }
  const potenciaDbm = elegir([-30, -20, -10, 0, 3, 10, 20, 23]);
  const potenciaUw = 1000 * 10 ** (potenciaDbm / 10);
  return {
    pregunta: `Una señal tiene ${potenciaDbm} dBm. ¿Cuántos µW son?`,
    campos: [
      campo("P", "µW", potenciaUw),
    ],
    pasos: [
      paso(
        "Concepto",
        "El dBm expresa una potencia respecto de 1 mW. Para volver a potencia hay que deshacer el logaritmo: la potencia es 10 elevado a (dBm/10), medida en mW.",
        `${potenciaDbm} dBm`,
      ),
      paso(
        "Despejar la potencia",
        "Dividir por 10 el valor en dBm y elevar 10 a ese resultado da la potencia en mW.",
        `10^(${potenciaDbm}/10) = ${formato(potenciaUw / 1000, 5)} mW`,
      ),
      paso(
        "Pasar a µW",
        "1 mW son 1000 µW, así que se multiplica por 1000.",
        `${formato(potenciaUw / 1000, 5)} mW × 1000 = ${formato(potenciaUw, 3)} µW`,
      ),
    ],
  };
}

function perdidaEspacioLibre() {
  const frecuenciaMhz = elegir([433, 900, 2400, 5800]);
  const distanciaKm = elegir([0.1, 0.5, 1, 2, 5, 10]);
  const perdidaDb = 32.45 + 20 * Math.log10(frecuenciaMhz) + 20 * Math.log10(distanciaKm);
  return {
    pregunta: `Calculá la pérdida en el espacio libre para un enlace de ${frecuenciaMhz} MHz a ${formato(distanciaKm, 1)} km, con la fórmula de la cátedra.`,
    campos: [
      campo("L0", "dB", perdidaDb, 0.15),
    ],
    pasos: [
      paso(
        "Datos y unidades",
        "La fórmula de la cátedra pide la frecuencia en MHz y la distancia en km. Si el dato viene en GHz o en metros, hay que convertir antes de reemplazar.",
        `f = ${frecuenciaMhz} MHz · d = ${formato(distanciaKm, 1)} km`,
      ),
      paso(
        "Fórmula",
        "La potencia se reparte sobre una esfera que crece con la distancia, por eso la pérdida aumenta con 20·log d y también con 20·log f. Cada vez que se duplica la distancia, la pérdida sube unos 6 dB.",
        "L0 = 32,45 + 20·log f(MHz) + 20·log d(km)",
      ),
      paso(
        "Calcular cada término",
        "La constante 32,45 reúne la velocidad de la luz y las unidades elegidas. Los otros dos términos dependen de los datos.",
        `20·log(${frecuenciaMhz}) = ${formato(20 * Math.log10(frecuenciaMhz), 2)} dB · 20·log(${formato(distanciaKm, 1)}) = ${formato(20 * Math.log10(distanciaKm), 2)} dB`,
      ),
      paso(
        "Sumar",
        "Los tres términos ya están en dB, así que simplemente se suman.",
        `L0 = 32,45 + ${formato(20 * Math.log10(frecuenciaMhz), 2)} + ${formato(20 * Math.log10(distanciaKm), 2)} = ${formato(perdidaDb, 2)} dB`,
      ),
    ],
  };
}

function radioenlaceRssi() {
  const datosDelParcial = Math.random() < .3;
  const transmisorDbm = datosDelParcial ? 18 : elegir([15, 18, 20, 23]);
  const cableTxMetros = datosDelParcial ? 10 : elegir([5, 10, 15]);
  const cableRxMetros = datosDelParcial ? 10 : elegir([5, 10, 15]);
  const perdidaPorMetro = datosDelParcial ? 0.9 : elegir([0.3, 0.5, 0.9]);
  const gananciaTx = datosDelParcial ? 21 : elegir([12, 16, 21, 24]);
  const gananciaRx = datosDelParcial ? 12 : elegir([8, 12, 16, 21]);
  const frecuenciaMhz = datosDelParcial ? 2400 : elegir([2400, 5800]);
  const distanciaKm = datosDelParcial ? 5 : elegir([1, 2, 3, 5, 8]);
  const sensibilidadDbm = datosDelParcial ? -90 : elegir([-80, -85, -90]);
  const perdidaTx = perdidaPorMetro * cableTxMetros;
  const perdidaRx = perdidaPorMetro * cableRxMetros;
  const perdidaLibre = 32.45 + 20 * Math.log10(frecuenciaMhz) + 20 * Math.log10(distanciaKm);
  const potenciaRecibida = transmisorDbm - perdidaTx + gananciaTx - perdidaLibre + gananciaRx - perdidaRx;
  const margen = potenciaRecibida - sensibilidadDbm;
  const viable = margen >= 12 ? 1 : 0;
  return {
    pregunta: `${datosDelParcial ? "(Datos del parcial 2024) " : ""}Radioenlace de ${distanciaKm} km a ${frecuenciaMhz / 1000} GHz. Lado A: transmisor de ${transmisorDbm} dBm, mástil de ${cableTxMetros} m, cable coaxial de ${formato(perdidaPorMetro, 1)} dB/m y antena de ${gananciaTx} dBi. Lado B: mástil de ${cableRxMetros} m, mismo cable y antena de ${gananciaRx} dBi. La sensibilidad del receptor es de ${sensibilidadDbm} dBm y el sistema es viable si el margen es de al menos 12 dB. Calculá:`,
    campos: [
      campo("Pérdida en espacio libre", "dB", perdidaLibre, 0.15),
      campo("RSSI", "dBm", potenciaRecibida, 0.15),
      campo("Margen (RSSI − sensibilidad)", "dB", margen, 0.15),
      campo("¿Es viable? (1 = sí, 0 = no)", "", viable, 0.01),
    ],
    pasos: [
      paso(
        "Ordenar qué suma y qué resta",
        "En un presupuesto de enlace, lo que agrega potencia suma (el transmisor y las ganancias de antena) y lo que quita potencia resta (los cables y el espacio libre). Todo se expresa en dB o dBm para poder sumar.",
        `Suman: ${transmisorDbm} dBm, ${gananciaTx} dBi y ${gananciaRx} dBi. Restan: cable A, cable B y espacio libre.`,
      ),
      paso(
        "Pérdida de cada cable",
        "La pérdida de un cable es su atenuación por metro por su largo. Como en el parcial, se toma el largo del cable igual a la altura del mástil.",
        `Lado A: ${formato(perdidaPorMetro, 1)} × ${cableTxMetros} = ${formato(perdidaTx, 1)} dB · Lado B: ${formato(perdidaPorMetro, 1)} × ${cableRxMetros} = ${formato(perdidaRx, 1)} dB`,
      ),
      paso(
        "Pérdida en espacio libre",
        "Es lo que se atenúa la señal al viajar por el aire, y crece con la distancia y la frecuencia (f en MHz, d en km).",
        `L0 = 32,45 + 20·log(${frecuenciaMhz}) + 20·log(${distanciaKm}) = ${formato(perdidaLibre, 2)} dB`,
      ),
      paso(
        "RSSI (potencia recibida)",
        "Se parte de la potencia transmitida, se suma la ganancia de la antena A, se restan las pérdidas, se suma la ganancia de la antena B y se resta el cable B.",
        `RSSI = ${transmisorDbm} − ${formato(perdidaTx, 1)} + ${gananciaTx} − ${formato(perdidaLibre, 2)} + ${gananciaRx} − ${formato(perdidaRx, 1)} = ${formato(potenciaRecibida, 2)} dBm`,
      ),
      paso(
        "Margen",
        "La RSSI es lo que llega y la sensibilidad es lo mínimo que el receptor entiende. La diferencia es el margen de seguridad frente a desvanecimientos y variaciones del enlace.",
        `Margen = RSSI − sensibilidad = ${formato(potenciaRecibida, 2)} − (${sensibilidadDbm}) = ${formato(margen, 2)} dB`,
      ),
      paso(
        "Decidir si es viable",
        "Se compara el margen con el mínimo exigido, que acá es de 12 dB.",
        margen >= 12 ? `${formato(margen, 2)} dB ≥ 12 dB → viable` : `${formato(margen, 2)} dB < 12 dB → no viable`,
      ),
    ],
  };
}

function ruidoTermico() {
  const temperaturaC = elegir([17, 25, 27, 30]);
  const [inferiorMhz, superiorMhz] = elegir([[1000, 1024], [190, 200], [2400, 2422], [0, 10], [5725, 5745]]);
  const bandaHz = (superiorMhz - inferiorMhz) * 1e6;
  const exponente = elegir([-9, -10, -11]);
  const senalW = 10 ** exponente;
  const temperaturaK = temperaturaC + 273.15;
  const ruidoW = 1.380649e-23 * temperaturaK * bandaHz;
  const ruidoDbm = 10 * Math.log10(ruidoW / 1e-3);
  const snrDb = 10 * Math.log10(senalW / ruidoW);
  return {
    pregunta: `Un dispositivo trabaja a T = ${temperaturaC} °C, con un rango de operación de ${inferiorMhz} MHz a ${superiorMhz} MHz, y en su entrada se mide una potencia de señal Ps = 1×10${EXPONENTES[exponente]} W. Calculá la potencia de ruido térmico y la SNR.`,
    campos: [
      campo("Potencia de ruido N", "fW", ruidoW * 1e15),
      campo("N", "dBm", ruidoDbm, 0.15),
      campo("SNR", "dB", snrDb, 0.15),
    ],
    pasos: [
      paso(
        "Temperatura en kelvin",
        "El ruido térmico depende de la temperatura absoluta, así que los °C se pasan a kelvin sumando 273,15.",
        `T = ${temperaturaC} + 273,15 = ${formato(temperaturaK, 2)} K`,
      ),
      paso(
        "Ancho de banda",
        "Solo importa cuánto ancho de banda hay, no en qué frecuencia está: es la resta entre la frecuencia mayor y la menor.",
        `B = ${superiorMhz} − ${inferiorMhz} = ${superiorMhz - inferiorMhz} MHz = ${formato(bandaHz, 0)} Hz`,
      ),
      paso(
        "Potencia de ruido",
        "k = 1,380649×10⁻²³ J/K es la constante de Boltzmann. k·T es la densidad de ruido por cada Hz (N0) y multiplicada por B da la potencia total en esa banda.",
        `N = k·T·B = 1,380649×10⁻²³ × ${formato(temperaturaK, 2)} × ${formato(bandaHz, 0)} = ${ruidoW.toExponential(3).replace(".", ",")} W = ${formato(ruidoW * 1e15, 2)} fW`,
      ),
      paso(
        "Ruido en dBm",
        "Para compararlo con otras potencias se lo pasa a dBm: se divide por 1 mW y se aplica 10·log.",
        `N = 10·log(${ruidoW.toExponential(2).replace(".", ",")} / 10⁻³) = ${formato(ruidoDbm, 2)} dBm`,
      ),
      paso(
        "Relación señal/ruido",
        "La SNR compara la potencia de la señal con la del ruido; las dos tienen que estar en la misma unidad (aquí, vatios). A mayor SNR, mejor calidad de recepción.",
        `SNR = 10·log(Ps/N) = 10·log(1×10${EXPONENTES[exponente]}/${ruidoW.toExponential(2).replace(".", ",")}) = ${formato(snrDb, 2)} dB`,
      ),
    ],
  };
}

function enlaceFibraOptica() {
  const longitudKm = elegir([20, 30, 40, 50, 60, 80]);
  const perdidaPorKm = elegir([0.2, 0.3, 0.4]);
  const transmisorMw = elegir([1, 2, 3, 5]);
  const perdidaConectores = 6;
  const perdidaEmpalmes = 0.1 * (longitudKm / 2 + 1);
  const perdidaFibra = perdidaPorKm * longitudKm;
  const perdidaTotal = perdidaConectores + perdidaEmpalmes + perdidaFibra;
  const potenciaRecibidaUw = transmisorMw * 1000 * 10 ** (-perdidaTotal / 10);
  return {
    pregunta: `Un enlace óptico de ${longitudKm} km tiene un transmisor de ${transmisorMw} mW. Pérdidas: conectores de 3 dB (uno en cada extremo), empalmes de 0,1 dB entre tramos de 2 km y dos empalmes adicionales para las terminaciones (L/2 + 1 en total) y fibra de ${formato(perdidaPorKm, 1)} dB/km. Calculá la pérdida total y la potencia en el receptor.`,
    campos: [
      campo("Pérdida total", "dB", perdidaTotal, 0.15),
      campo("Potencia recibida", "µW", potenciaRecibidaUw),
    ],
    pasos: [
      paso(
        "Listar las pérdidas",
        "En un enlace óptico se suman en dB las pérdidas de tres fuentes: los conectores, los empalmes y la propia fibra.",
        `Conectores: 3 dB c/u · empalmes: 0,1 dB c/u · fibra: ${formato(perdidaPorKm, 1)} dB/km`,
      ),
      paso(
        "Conectores",
        "Hay un conector en cada extremo del enlace, es decir dos.",
        `3 dB × 2 = ${perdidaConectores} dB`,
      ),
      paso(
        "Empalmes",
        "Los L/2 tramos requieren L/2 − 1 uniones internas. Al sumar las dos uniones de terminación indicadas, se llega a L/2 + 1 empalmes.",
        `0,1 dB × (${longitudKm}/2 + 1) = 0,1 × ${longitudKm / 2 + 1} = ${formato(perdidaEmpalmes, 2)} dB`,
      ),
      paso(
        "Fibra",
        "La fibra pierde una cantidad fija por kilómetro, multiplicada por la longitud.",
        `${formato(perdidaPorKm, 1)} dB/km × ${longitudKm} km = ${formato(perdidaFibra, 2)} dB`,
      ),
      paso(
        "Pérdida total",
        "Los dB se suman.",
        `${perdidaConectores} + ${formato(perdidaEmpalmes, 2)} + ${formato(perdidaFibra, 2)} = ${formato(perdidaTotal, 2)} dB`,
      ),
      paso(
        "Potencia recibida",
        "Se pasa la pérdida a una relación de potencias con 10^(−dB/10) y se multiplica por la potencia transmitida.",
        `PRX = ${transmisorMw} × 1000 µW × 10^(−${formato(perdidaTotal, 2)}/10) = ${formato(potenciaRecibidaUw, 2)} µW`,
      ),
    ],
  };
}

function relacionSenalRuido() {
  const senalMw = elegir([6, 10, 20, 60, 100]);
  const ruidoMw = elegir([0.5, 1, 2, 5]);
  const relacion = senalMw / ruidoMw;
  const snrDb = 10 * Math.log10(relacion);
  return {
    pregunta: `La potencia media de una señal es de ${senalMw} mW y la del ruido es de ${formato(ruidoMw, 1)} mW. Calculá la relación S/N en veces y en dB.`,
    campos: [
      campo("S/N", "veces", relacion),
      campo("SNR", "dB", snrDb, 0.15),
    ],
    pasos: [
      paso(
        "Datos",
        "La SNR compara dos potencias, así que la señal y el ruido tienen que estar en la misma unidad.",
        `S = ${senalMw} mW · N = ${formato(ruidoMw, 1)} mW`,
      ),
      paso(
        "Relación en veces",
        "Se divide la potencia de la señal por la del ruido. Un resultado mayor que 1 significa que la señal es más fuerte que el ruido.",
        `S/N = ${senalMw}/${formato(ruidoMw, 1)} = ${formato(relacion, 2)}`,
      ),
      paso(
        "Pasar a dB",
        "El decibel permite expresar relaciones muy grandes con números chicos. Control: S/N = 1 son 0 dB, 10 son 10 dB y 100 son 20 dB.",
        `SNR = 10·log(${formato(relacion, 2)}) = ${formato(snrDb, 2)} dB`,
      ),
    ],
  };
}

export const unidad3 = [
  { id: "linea-con-atenuacion", titulo: "Línea con atenuación", generar: lineaConAtenuacion },
  { id: "db-y-dbm", titulo: "dB y dBm", generar: dbYDbm },
  { id: "perdida-espacio-libre", titulo: "Pérdida en espacio libre", generar: perdidaEspacioLibre },
  { id: "radioenlace-rssi", titulo: "Enlace de radio (RSSI)", generar: radioenlaceRssi },
  { id: "ruido-termico", titulo: "Ruido térmico y SNR", generar: ruidoTermico },
  { id: "enlace-fibra-optica", titulo: "Enlace de fibra óptica", generar: enlaceFibraOptica },
  { id: "relacion-senal-ruido", titulo: "Relación señal/ruido", generar: relacionSenalRuido },
];
