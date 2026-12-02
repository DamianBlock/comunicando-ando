export const examenes = [
  {
    "slug": "primer-parcial-2023",
    "title": "Primer parcial de 2023",
    "kind": "Parcial",
    "source": "Doble hoja del primer parcial de 2023 (doble hojas.jpeg).",
    "description": "El encabezado identifica a la cátedra de Comunicaciones UTN–FRT. Las consignas reúnen redes, simetrías, espectro y presupuesto de enlace.",
    "tasks": [
      {
        "unit": 1,
        "question": "¿Qué significan LAN, WAN y WLAN? ¿Qué alcance tiene una PAN?",
        "answer": "LAN es una red local (Local Area Network), WAN una red de área extensa (Wide Area Network) y WLAN una red local inalámbrica. Una PAN conecta dispositivos de una persona a corta distancia. Una MAN tiene alcance metropolitano.",
        "lesson": "topologias-y-alcance"
      },
      {
        "unit": 1,
        "question": "¿Con qué se vinculan una SAN, una VPN y el estándar Ethernet?",
        "answer": "Una SAN conecta equipos con recursos de almacenamiento. Una VPN crea una red privada virtual sobre otra red. Ethernet pertenece a la familia IEEE 802.3. Un enlace físico de Ethernet puede transportar tráfico de una VPN.",
        "lesson": "protocolos-y-modelos"
      },
      {
        "unit": 2,
        "question": "Diferenciá señal determinística, aleatoria, periódica y aperiódica. ¿Cómo distinguís una señal par de una impar?",
        "answer": "El modelo determinístico fija la señal para cada instante. Una señal aleatoria conserva incertidumbre. Hay periodicidad si existe T > 0 tal que x(t + T) = x(t) para todo t. Una señal par cumple x(−t) = x(t) y una impar cumple x(−t) = −x(t).",
        "lesson": "clasificacion-de-senales"
      },
      {
        "unit": 2,
        "question": "Una onda cuadrada bipolar de amplitudes ±A tiene T = 1 ms y permanece 0,5 ms en cada nivel. Hallá la frecuencia fundamental, el valor medio y las armónicas presentes.",
        "answer": "f₀ = 1/T = 1 kHz. Las áreas positiva y negativa se cancelan. La simetría de media onda elimina los órdenes pares. Quedan 1, 3, 5… kHz, y sus amplitudes decrecen como 1/n. En la serie compleja figuran también los índices negativos.",
        "lesson": "serie-de-fourier"
      },
      {
        "unit": 3,
        "question": "¿Cómo calculás la SNR térmica a partir de la temperatura, las dos frecuencias de corte y la potencia de señal?",
        "answer": "Restá las frecuencias para obtener B en Hz y pasá la temperatura a kelvin. El ruido térmico es N = kTB, con k ≈ 1,38 × 10⁻²³ J/K. Finalmente, SNR(dB) = 10 log₁₀(Ps/N), con ambas potencias en watts.",
        "lesson": "ruido-termico-y-snr"
      },
      {
        "unit": 3,
        "question": "En un enlace de 5 km a 2,4 GHz, el transmisor entrega 18 dBm. Las antenas ganan 21 y 12 dBi, con 10 m de coaxil a 0,9 dB/m en cada extremo. ¿Se alcanza un margen de 12 dB si la sensibilidad es −80 dBm?",
        "answer": "La pérdida en espacio libre es 32,44 + 20 log₁₀(5) + 20 log₁₀(2400) ≈ 114,02 dB. La potencia recibida es 18 − 9 + 21 − 114,02 + 12 − 9 ≈ −81,02 dBm. El margen sobre la sensibilidad es −1,02 dB. No alcanza los 12 dB exigidos.",
        "lesson": "presupuesto-de-enlace"
      }
    ]
  },
  {
    "slug": "primer-parcial-2024",
    "title": "Primer parcial de 2024",
    "kind": "Parcial",
    "source": "1 parcial 2024.jpeg, espectro y frec.jpeg y ejercicios 4 y 5.jpeg.",
    "description": "Las dos hojas llevan el encabezado de Comunicaciones UTN–FRT. Los cinco ejercicios recorren redes, señales, Fourier, ruido y radioenlaces.",
    "tasks": [
      {
        "unit": 1,
        "question": "¿Una red necesita un único medio físico? ¿Qué caracteriza a una conexión punto a punto y a la topología física?",
        "answer": "Los nodos pueden comunicarse a través de varios tipos de medios. Una conexión punto a punto enlaza dos extremos mediante un enlace dedicado. La topología física describe cómo se disponen y conectan físicamente los equipos.",
        "lesson": "topologias-y-alcance"
      },
      {
        "unit": 1,
        "question": "Explicá qué hace la capa física al recibir una señal y distinguí medios guiados de no guiados.",
        "answer": "El receptor interpreta las señales y recupera bits. La capa de enlace reconoce la estructura de trama. El par trenzado, el coaxil y la fibra guían la señal por un soporte. En un enlace radioeléctrico la propagación se realiza por el espacio.",
        "lesson": "medios-de-transmision"
      },
      {
        "unit": 2,
        "question": "¿Qué distingue una señal discreta en el tiempo, una de amplitud analógica y una aleatoria?",
        "answer": "En tiempo discreto se definen muestras en instantes separados. Una amplitud analógica puede tomar valores de un intervalo continuo. Para una señal aleatoria existe incertidumbre aunque sea posible describir estadísticamente el proceso.",
        "lesson": "clasificacion-de-senales"
      },
      {
        "unit": 2,
        "question": "¿Cuál es la separación de armónicas de una señal de período T? ¿Qué significa el signo negativo de un coeficiente real de Fourier?",
        "answer": "Las armónicas están en n/T. En la representación compleja el índice n recorre ambos signos. Un coeficiente real negativo equivale a cambiar el signo de la amplitud, o a desplazar la fase π radianes (180°).",
        "lesson": "serie-de-fourier"
      },
      {
        "unit": 2,
        "question": "En el espectro de un tren de pulsos, las líneas distan 1 kHz y el primer cero de la envolvente está a 6 kHz. Deducí el período y el ancho de cada pulso rectangular.",
        "answer": "T = 1/1000 = 1 ms. Una envolvente sinc tiene su primer cero positivo a 1/a, de modo que a = 1/6000 s ≈ 166,7 µs. Las líneas discretas indican repetición periódica.",
        "lesson": "transformada-y-pulso"
      },
      {
        "unit": 3,
        "question": "Un equipo a 30 °C opera de 1000 a 1024 MHz con Ps = 10⁻⁹ W. Estimá su relación señal/ruido en dB, considerando solo ruido térmico.",
        "answer": "B = 24 × 10⁶ Hz y T = 303,15 K. Con N = kTB se obtiene N ≈ 1,005 × 10⁻¹³ W. La relación vale aproximadamente 9954 en escala lineal y 39,98 dB.",
        "lesson": "ruido-termico-y-snr"
      },
      {
        "unit": 3,
        "question": "Para el enlace de 5 km a 2,4 GHz, repetí el presupuesto con 18 dBm, antenas de 21 y 12 dBi, coaxiles de 9 dB en cada lado y sensibilidad de −90 dBm. Se exigen 12 dB de margen.",
        "answer": "La potencia recibida es 18 − 9 + 21 − 114,02 + 12 − 9 = −81,02 dBm. Quedan 8,98 dB sobre la sensibilidad, unos 3,02 dB por debajo del margen solicitado. Una SNR medida requeriría además el nivel de ruido en el receptor.",
        "lesson": "presupuesto-de-enlace"
      }
    ]
  },
  {
    "slug": "segundo-recuperatorio-2026",
    "title": "Segundo recuperatorio de 2026",
    "kind": "Recuperatorio",
    "source": "Hojas del 2.º recuperatorio: afirmaciones sobre una red de comunicacion 11-11-2026.jpeg y parcial teoria11-11-2026.jpeg.",
    "description": "Las dos hojas tienen el encabezado de la UTN–FRT. El examen combina Huffman, paridad bidimensional, capacidad de canal y preguntas conceptuales.",
    "tasks": [
      {
        "unit": 4,
        "question": "Una fuente emite A, B, C, D, E y F con probabilidades 0,04; 0,35; 0,25; 0,15; 0,20 y 0,01. Calculá su entropía y construí un código de Huffman.",
        "answer": "H = −Σ pᵢ log₂ pᵢ ≈ 2,1572 bits/símbolo. Agrupá F + A = 0,05, luego (FA) + D = 0,20, después ese grupo + E = 0,40, y C + B = 0,60. Finalmente uní 0,40 y 0,60. Una tabla prefija válida es E = 00, F = 0100, A = 0101, D = 011, C = 10 y B = 11.",
        "lesson": "codificacion-huffman"
      },
      {
        "unit": 4,
        "question": "¿Cuánto ocupa en promedio el código anterior y cuál es su eficiencia?",
        "answer": "L = 0,04×4 + 0,35×2 + 0,25×2 + 0,15×3 + 0,20×2 + 0,01×4 = 2,25 bits/símbolo. La eficiencia H/L ≈ 0,9588 equivale a 95,88 %. Intercambiar las ramas de igual peso puede cambiar los códigos conservando L.",
        "lesson": "codificacion-huffman"
      },
      {
        "unit": 6,
        "question": "Controlá la matriz con paridad par. Cada cadena contiene D1…D8 y el bit LRC. B1 = 000101011, B2 = 111101111, B3 = 100001011, B4 = 100110001, B5 = 110011000, B6 = 001100110, B7 = 111000001. La fila VRC recibida es 110000001. Indicá qué bit corregir si hubo un solo error.",
        "answer": "Las siete filas de datos cumplen la paridad par. La fila VRC contiene tres unos. Al controlar las columnas, solo falla D3. La intersección ubica el error en VRC–D3. Al pasar ese 0 a 1, la última fila queda 111000001 y ambos controles resultan pares.",
        "lesson": "paridad-y-crc"
      },
      {
        "unit": 5,
        "question": "Una fuente tiene 2048 símbolos. Cada uno se envía como una palabra binaria de longitud fija por un canal de 20 MHz y SNR = 20 dB. ¿Cuántos bits ocupa y cuántos símbolos de la fuente podrían enviarse por segundo?",
        "answer": "log₂ 2048 = 11 bits por palabra. S/N = 100, luego C = 20 × 10⁶ log₂(101) ≈ 133,16 Mbit/s. Dividir por 11 da un máximo teórico de unos 12,11 millones de símbolos de fuente por segundo, sin sobrecarga.",
        "lesson": "capacidad-nyquist-shannon"
      },
      {
        "unit": 5,
        "question": "¿Qué relación señal/ruido mínima requiere transmitir 100 Mbit/s por el mismo canal de 20 MHz?",
        "answer": "De C = B log₂(1 + S/N) se deduce S/N = 2^(100/20) − 1 = 31. Eso equivale a 10 log₁₀(31) ≈ 14,91 dB en el límite de Shannon.",
        "lesson": "capacidad-nyquist-shannon"
      },
      {
        "unit": 4,
        "question": "¿Cuándo es máxima la entropía? ¿Qué expresa la información de un suceso y cómo se relaciona con su probabilidad?",
        "answer": "Para un alfabeto fijo de N símbolos la entropía es máxima cuando todos tienen p = 1/N. La información propia es −log₂ p. Los sucesos poco probables aportan más bits de sorpresa y H es el promedio ponderado por las probabilidades.",
        "lesson": "entropia-y-redundancia"
      },
      {
        "unit": 5,
        "question": "Al ampliar el ancho de banda con potencia de señal y densidad de ruido blanco constantes, ¿qué ocurre con el ruido total? ¿Cómo entra la SNR en Shannon?",
        "answer": "El ruido total N = N₀B crece con B mientras su densidad N₀ se mantiene. Por eso disminuye S/N. En C = B log₂(1 + S/N) hay que convertir la SNR de dB a relación lineal antes de sumarle 1.",
        "lesson": "capacidad-nyquist-shannon"
      }
    ]
  },
  {
    "slug": "tercer-parcial-tema-1",
    "title": "Tercer parcial · Tema 1",
    "kind": "Tema de parcial",
    "source": "3ER PARCIAL COMS - TEMA 1.pdf y su resolución de estudio.",
    "description": "Cinco ejercicios del documento de noviembre. Las asignaciones de bits de las constelaciones siguen las etiquetas de cada figura.",
    "tasks": [
      {
        "unit": 8,
        "question": "En TDM síncrona se intercalan bytes de diez fuentes de 10 kbit/s y se agrega un bit de sincronismo por trama. ¿Qué tasa necesita el enlace?",
        "answer": "Cada fuente aporta un byte cada 8/10 000 s = 0,8 ms. En ese tiempo se envían 10 × 8 + 1 = 81 bits. El enlace necesita 81 × 1250 = 101 250 bit/s.",
        "lesson": "fdm-tdm-wdm"
      },
      {
        "unit": 8,
        "question": "Una señal NRZ tiene Tb = 100 µs y se modula en 8-PSK. Calculá las tasas y el ancho de banda. Indicá una tabla de estados.",
        "answer": "Rb = 10 kbit/s. El primer nulo de los pulsos NRZ rectangulares está a 1/Tb = 10 kHz. Cada símbolo lleva 3 bits, por lo que Rs ≈ 3,333 kBd. Con pulsos de Nyquist ideales, el ancho pasabanda es Rs ≈ 3,333 kHz. Con pulsos rectangulares, el ancho entre primeros nulos es 2Rs ≈ 6,667 kHz. Una tabla posible recorre 000, 001, 010, 011, 100, 101, 110, 111 a intervalos de 45° a partir de 0°, todos con el mismo radio.",
        "lesson": "portadora-ask-fsk-psk"
      },
      {
        "unit": 8,
        "question": "En el plano I/Q se observan 01 en (2,2), 10 en (−2,2), 00 en (−2,−2) y 11 en (2,−2). Identificá el esquema, las fases y la tasa de símbolos a 80 kbit/s.",
        "answer": "Es 4-PSK o QPSK. El radio de todos los puntos es √8. Las fases en el orden dado son 45°, 135°, 225° y 315°. Al transportar 2 bits por símbolo se requieren 40 kBd.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 8,
        "question": "Una portadora de amplitud 1 presenta las fases 0° (11), 180° (01), 270° (10) y 90° (00) a Rb = 1 kbit/s. Reconstruí la constelación y los tiempos.",
        "answer": "Es QPSK. En el plano I/Q, 11 corresponde a (1,0), 01 a (−1,0), 10 a (0,−1) y 00 a (0,1). Rs = 1000/2 = 500 Bd = 0,5 kBd. Tb = 1 ms = 1000 µs y Ts = 2 ms.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 7,
        "question": "Compará NRZ, Manchester, AMI, HDB3 y 4B/5B frente a secuencias largas, componente continua y ancho de banda.",
        "answer": "NRZ puede quedar sin transiciones en rachas largas. Manchester garantiza una transición en el centro del bit y, al mismo Rb, su primer nulo está aproximadamente al doble del de NRZ. AMI alterna la polaridad de los unos, pero las rachas de ceros no dan transiciones. HDB3 sustituye grupos de cuatro ceros por patrones con violación bipolar. 4B/5B entrega 5 bits de línea por 4 de datos, por lo que requiere 25 % más de tasa de línea.",
        "lesson": "ami-b8zs-hdb3"
      },
      {
        "unit": 8,
        "question": "Evaluá estas comparaciones: ASK frente a variaciones de amplitud, FSK no coherente frente a PSK, BPSK frente a QPSK y adaptación según la SNR.",
        "answer": "ASK es sensible a fluctuaciones de amplitud. FSK no coherente no garantiza la menor BER para toda condición de ruido. A igual Rs, QPSK duplica los bits/s de BPSK. En un enlace adaptativo se pueden usar más puntos con buena SNR y reducir el orden al empeorar el canal. A orden alto, QAM distribuye puntos en dos dimensiones y puede superar a PSK en distancia mínima para igual energía media.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 5,
        "question": "¿Se reduce a la mitad la capacidad si se duplica el ruido? ¿Qué límites dan Nyquist y Shannon para B = 4 kHz y SNR = 30 dB?",
        "answer": "Duplicar N con S y B fijos da B log₂(1 + S/(2N)), que en general no es C/2. Un canal basebanda ideal de 4 kHz admite hasta 2B = 8000 Bd sin ISI. En el canal con ruido, 30 dB equivalen a 1000 y la capacidad es 4000 log₂(1001) ≈ 39,87 kbit/s.",
        "lesson": "capacidad-nyquist-shannon"
      }
    ]
  },
  {
    "slug": "tercer-parcial-tema-2",
    "title": "Tercer parcial · Tema 2",
    "kind": "Tema de parcial",
    "source": "3ER PARCIAL COMS - TEMA 2.pdf y su resolución de estudio.",
    "description": "El documento reúne transmisión síncrona y asíncrona, modulación 8-QAM, TDM y tiempos de descarga.",
    "tasks": [
      {
        "unit": 7,
        "question": "¿Cómo se relacionan Rb, Rs y M? ¿Qué diferencias hay entre transmisión síncrona y asíncrona?",
        "answer": "Si cada símbolo representa un grupo fijo de bits, Rb = Rs log₂ M y Rs = 1/Ts. Aumentar M exige más margen frente al ruido para sostener la BER. Un enlace síncrono comparte o recupera un reloj para transmitir bloques. En un enlace asíncrono por caracteres, inicio y parada permiten reencuadrar cada carácter. La paridad es opcional y el sentido dúplex se especifica por separado.",
        "lesson": "serie-sincronismo-duplex"
      },
      {
        "unit": 7,
        "question": "¿Qué transiciones ofrecen Manchester, NRZ y AMI, y qué agregan HDB3 y B8ZS?",
        "answer": "Manchester cambia en el centro de cada bit. NRZ puede permanecer constante durante muchos bits. En AMI los unos alternan de polaridad y los ceros se transmiten como nivel nulo. HDB3 y B8ZS sustituyen rachas de cuatro u ocho ceros por patrones reconocibles con violaciones bipolares.",
        "lesson": "nrz-rz-manchester"
      },
      {
        "unit": 8,
        "question": "El gráfico tiene cuatro fases, dos amplitudes y un intervalo rotulado 1 µs por símbolo. Identificá la modulación, proponé una tabla y hallá las tasas.",
        "answer": "Es 8-QAM. Un ejemplo de tabla usa 00, 01, 10 y 11 para 0°, 90°, 180° y 270°, y un tercer bit para el radio corto (0) o largo (1). Así, 101 es radio largo a 180°. Como Ts = 1 µs, Rs = 1 MBd y Rb = 3 Mbit/s.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 8,
        "question": "Una entrada NRZ con Tb = 100 µs se modula en 8-QAM. ¿Cuál es el ancho espectral? ¿Cómo se representa la constelación?",
        "answer": "Rb = 10 kbit/s. El primer nulo de NRZ rectangular está a 10 kHz. Como entran 3 bits por símbolo, Rs ≈ 3,333 kBd. En pasabanda ideal con roll-off cero B = Rs ≈ 3,333 kHz. Entre primeros nulos con pulsos rectangulares hay unos 6,667 kHz. Podés ubicar dos radios en cada uno de los cuatro ejes de la tabla anterior.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 8,
        "question": "Multiplexá diez canales de 10 kbit/s tomando un bit de cada uno por trama. Sumá un byte de sincronismo. ¿Qué tasa obtenés?",
        "answer": "Cada trama contiene 10 + 8 = 18 bits. Cada fuente entrega 10 000 bits/s, de modo que se generan 10 000 tramas/s. La salida requiere 180 kbit/s.",
        "lesson": "fdm-tdm-wdm"
      },
      {
        "unit": 9,
        "question": "¿Cuánto demora un archivo de 2 Mb por un módem de 56 kbit/s y por ADSL de 1 Mbit/s?",
        "answer": "Tomando Mb como megabits decimales, sin cabeceras ni retransmisiones, t = tamaño/tasa. Se obtienen 2 000 000/56 000 ≈ 35,7 s y 2 000 000/1 000 000 = 2 s.",
        "lesson": "adsl-dmt-dslam"
      }
    ]
  },
  {
    "slug": "tercer-parcial-tema-3",
    "title": "Tercer parcial · PCM, constelaciones y ADSL",
    "kind": "Tema de parcial",
    "source": "3ER PARCIAL COMS - TEMA 3.pdf y foto de tercer parcial, rotulada Tema 4.",
    "description": "El PDF se archiva como Tema 3. La foto con encabezado Comunicaciones UTN–FRT identifica consignas coincidentes como Tema 4. Se conserva la diferencia de numeración.",
    "tasks": [
      {
        "unit": 8,
        "question": "¿Qué hace cada etapa de PCM y cómo influye el número de niveles en la cuantificación?",
        "answer": "El muestreo toma valores en instantes separados, inicialmente de amplitud continua. El cuantificador los aproxima a niveles finitos y el codificador representa el índice de cada nivel con bits. Para rango fijo y cuantificación uniforme sin sobrecarga, más niveles reducen el paso y el máximo error de cuantificación.",
        "lesson": "pulsos-y-pcm"
      },
      {
        "unit": 8,
        "question": "Transmití 11000110 sobre dos constelaciones. Una tiene puntos en (±2,0) y la otra agrega (0,±2). Elegí una tabla explícita para cada una.",
        "answer": "En BPSK, tomando 0→0° y 1→180°, las fases son 180°, 180°, 0°, 0°, 0°, 180°, 180°, 0°. En QPSK tomá 00→0°, 01→90°, 10→180°, 11→270°. La secuencia se agrupa 11·00·01·10 y produce 270°, 0°, 90°, 180°. Todos los puntos tienen amplitud 2.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 8,
        "question": "Una secuencia 0011100101 se transmite en cinco símbolos QPSK a 10 kbit/s. Los rótulos de la figura repiten −45° para el segundo y tercer tramo, aunque las ondas arrancan de forma distinta. Reconstruí una tabla consistente y calculá Ts.",
        "answer": "Separá 00·11·10·01·01. La lectura coherente con las ondas es 00→135°, 11→−45°, 10→45° y 01→−135°. El tercer rótulo parece repetido por error. Con 2 bits por símbolo, Rs = 5 kBd y Ts = 200 µs.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 8,
        "question": "Un TDM síncrono de diez canales toma un byte por fuente de 10 kbit/s y agrega un bit de sincronismo por trama. Calculá duración y capacidad.",
        "answer": "El período de trama es 8/10 000 = 800 µs. En cada una entran 81 bits. La capacidad necesaria es 81/0,0008 = 101,25 kbit/s.",
        "lesson": "fdm-tdm-wdm"
      },
      {
        "unit": 9,
        "question": "Explicá el papel del splitter y del DSLAM en ADSL, el medio físico usado y el tipo de red al que pertenece Wi-Fi.",
        "answer": "ADSL usa el par telefónico de cobre. El splitter separa voz y datos por bandas. El DSLAM concentra las líneas de abonados en la central. En el esquema clásico por división de frecuencia, voz, subida y bajada pueden coexistir. Wi-Fi corresponde a redes locales inalámbricas (WLAN).",
        "lesson": "adsl-dmt-dslam"
      }
    ]
  },
  {
    "slug": "parcial-noviembre-captura",
    "title": "Ejercicios de noviembre · constelaciones y TDM",
    "kind": "Captura de parcial",
    "source": "parcial de com 25-noviembre.jpeg.",
    "description": "La foto conserva los ejercicios 2 a 5 y parte del encabezado. Los datos numéricos difieren del Tema 1.",
    "tasks": [
      {
        "unit": 8,
        "question": "Una constelación tiene cuatro puntos en (±2,±2) y transmite 10 Mbit/s. Identificá el tipo y expresá la velocidad de símbolos en kBd.",
        "answer": "Los cuatro puntos tienen radio √8 y fases 45°, 135°, 225° y 315°: QPSK. Rs = 10 Mbit/s ÷ 2 = 5 MBd = 5000 kBd. Para escribir una tabla, asigná un dibit distinto por fase. En la copia se repite una etiqueta, así que esa asignación completa no puede recuperarse de la foto.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 8,
        "question": "El siguiente gráfico cambia de fase cada 1 µs. Usa 11→0°, 01→180°, 10→270° y 00→90°. ¿Cuál es la tasa de modulación y la de transmisión?",
        "answer": "Hay cuatro fases de radio constante, separadas 90°: 4-PSK. Un símbolo por microsegundo equivale a 1 MBd. Al transportar dos bits por símbolo, Rb = 2 Mbit/s.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 8,
        "question": "Cinco fuentes de 50 kbit/s se multiplexan por bytes y se usa otro byte para sincronismo. ¿Cuál es la capacidad necesaria?",
        "answer": "Cada trama tiene 6 × 8 = 48 bits. Una fuente produce 50 000/8 = 6250 bytes/s, por lo que se emiten 6250 tramas/s. El enlace transporta 300 kbit/s.",
        "lesson": "fdm-tdm-wdm"
      },
      {
        "unit": 8,
        "question": "Si Tb = 0,5 µs en NRZ y después se modula en 32-QAM, calculá el ancho en banda base y en pasabanda.",
        "answer": "Rb = 2 Mbit/s. El ancho hasta el primer nulo de NRZ rectangular es 2 MHz. Cada símbolo lleva 5 bits, por lo que Rs = 400 kBd. Con conformación Nyquist ideal B = 400 kHz en pasabanda. Entre los primeros nulos de pulsos rectangulares, B = 800 kHz.",
        "lesson": "constelaciones-qam"
      }
    ]
  },
  {
    "slug": "integral-total-marzo-2026",
    "title": "Integral total de marzo de 2026",
    "kind": "Integral total",
    "source": "Dos hojas de la carpeta «final de marzo 2026», con el encabezado «Integral total · U.T.N.–F.R.T. · Comunicación de Datos».",
    "description": "Evaluación integradora con cuatro problemas y un bloque de teoría. El mes y el año coinciden con la carpeta y el encabezado. La fecha impresa contiene una errata.",
    "tasks": [
      {
        "unit": 3,
        "question": "Un dispositivo opera a 27 °C con potencia de señal de 10⁻¹⁵ W y SNR = 30 dB. Calculá el ruido total, el ancho de banda y la densidad de potencia del ruido, bajo el modelo térmico.",
        "answer": "S/N = 10³. Entonces N = 10⁻¹⁵/1000 = 10⁻¹⁸ W. Con T = 300,15 K y k = 1,380649 × 10⁻²³ J/K, la densidad unilateral N₀ = kT ≈ 4,14 × 10⁻²¹ W/Hz. Como N = N₀B, B ≈ 241 Hz.",
        "lesson": "ruido-termico-y-snr"
      },
      {
        "unit": 4,
        "question": "Una imagen de 600 × 500 píxeles admite 16 grises equiprobables por píxel. ¿Cuántos bits requiere cada imagen y cuál es su entropía si todas las imágenes posibles son equiprobables?",
        "answer": "Cada píxel requiere log₂ 16 = 4 bits. Hay 300 000 píxeles, así que el peso es 1 200 000 bits (150 000 bytes). Si todas las combinaciones posibles son equiprobables, H = log₂(16^300000) = 1 200 000 bits por imagen.",
        "lesson": "entropia-y-redundancia"
      },
      {
        "unit": 5,
        "question": "El video anterior transmite 30 imágenes/s por un canal con S/N lineal de 1023. ¿Cuál es el mínimo ancho de banda teórico sin compresión?",
        "answer": "La fuente genera 30 × 1 200 000 = 36 Mbit/s. Como log₂(1 + 1023) = 10, de Shannon se obtiene B ≥ 36 Mbit/s ÷ 10 = 3,6 MHz.",
        "lesson": "capacidad-nyquist-shannon"
      },
      {
        "unit": 5,
        "question": "Para B = 1 MHz con 16-QAM, calculá la SNR umbral y la capacidad. Explicitá qué hipótesis usás para fijar la tasa, ya que la foto no da Rs ni conformación de pulsos.",
        "answer": "Si se aplica la comparación habitual de la cursada C = 2B log₂ M para un canal basebanda ideal y se iguala a Shannon, C = 8 Mbit/s y S/N mínima = 2⁸ − 1 = 255, o 24,07 dB. Si 1 MHz es el ancho pasabanda ocupado por 16-QAM ideal con roll-off cero, Rs = B, Rb = 4 Mbit/s y el mínimo de Shannon es 15, o 11,76 dB. En ambos cálculos se trata del límite teórico para esa tasa.",
        "lesson": "capacidad-nyquist-shannon"
      },
      {
        "unit": 2,
        "question": "Un pulso rectangular aislado de altura 1 se extiende de −a/2 a +a/2. ¿Qué análisis corresponde? ¿Qué ocurre con su espectro cuando a = 1 ms o cuando aumenta a?",
        "answer": "Su transformada es X(f) = a·sinc(af), con sinc(u) = sen(πu)/(πu). Es real, par y continua. X(0) = a es el área del pulso, mientras su promedio temporal sobre todo el eje es cero. Con a = 1 ms aparecen ceros cada 1 kHz a ambos lados de cero. Al ensanchar el pulso se estrecha el lóbulo principal.",
        "lesson": "transformada-y-pulso"
      },
      {
        "unit": 1,
        "question": "Explicá qué describen la topología física y la topología en estrella. ¿Cómo se transmiten los bits sobre medios guiados?",
        "answer": "La topología física muestra la disposición de nodos y enlaces. En estrella los dispositivos periféricos se conectan al nodo central. La capa física representa los bits mediante señales, por ejemplo eléctricas en cobre u ópticas en fibra.",
        "lesson": "topologias-y-alcance"
      },
      {
        "unit": 2,
        "question": "¿Se obtienen por derivación los coeficientes de la serie de Fourier? ¿Una función aperiódica de energía finita exige una serie para obtener su espectro?",
        "answer": "Los coeficientes se calculan proyectando la señal sobre senos, cosenos o exponenciales e integrando sobre un período. Para una señal aperiódica de energía finita se usa la transformada de Fourier. La transformada inversa reconstruye la señal a partir del espectro complejo cuando se cumplen sus condiciones.",
        "lesson": "serie-de-fourier"
      },
      {
        "unit": 4,
        "question": "Compará información propia y entropía. ¿Por qué un código prefijo se puede decodificar sin separadores? ¿Qué longitudes asigna Huffman?",
        "answer": "La información propia es −log₂ p. Su esperanza es H = −Σ p log₂ p, en bits por símbolo. En un código prefijo ninguna palabra es prefijo de otra, así que se puede reconocer su final al recorrer el árbol. Huffman minimiza la longitud media entre códigos binarios prefijos asignando longitudes menores a símbolos más probables; las longitudes pueden coincidir.",
        "lesson": "codificacion-huffman"
      },
      {
        "unit": 6,
        "question": "¿Cómo verifican paridad y CRC la integridad de los datos recibidos?",
        "answer": "Se agrega redundancia calculada a partir de los datos. En recepción se repite la verificación. Una paridad incorrecta o un resto CRC incompatible indica alteración. Algunos patrones pueden pasar inadvertidos y el control por sí mismo no reconstruye el mensaje original.",
        "lesson": "paridad-y-crc"
      },
      {
        "unit": 7,
        "question": "¿Qué dificultad tiene NRZ si se transmiten largas rachas de bits iguales?",
        "answer": "La ausencia de transiciones dificulta recuperar el ritmo desde la señal recibida. Un reloj independiente o un código con transiciones garantizadas puede resolver el problema según el enlace.",
        "lesson": "nrz-rz-manchester"
      },
      {
        "unit": 8,
        "question": "Compará BPSK y QPSK a igual tasa de símbolos. Explicá el compromiso al aumentar el orden de PSK y cómo responde un sistema adaptativo cuando cae la SNR.",
        "answer": "En cada símbolo BPSK lleva 1 bit y QPSK lleva 2. Con la misma conformación de pulso y Rs ocupan igual ancho y QPSK duplica la tasa de bits. A igual energía por símbolo, más fases quedan más próximas y requieren mejor SNR para sostener el error. Un sistema adaptativo puede bajar el orden para mantener su objetivo de BER.",
        "lesson": "constelaciones-qam"
      }
    ]
  },
  {
    "slug": "modelo-practica-tercero",
    "title": "Modelo 1 de práctica para el tercer parcial",
    "kind": "Modelo de práctica",
    "source": "Modelo1_3er_Parcial_Comunicaciones-25-noviembre.pdf.",
    "description": "El propio cuadernillo se presenta como una variante del Tema 1 con nuevos valores. Incluye diagramas y respuestas para autocorrección.",
    "tasks": [
      {
        "unit": 8,
        "question": "Ocho canales de 16 kbit/s se intercalan por bytes con un bit de sincronismo por trama. Calculá su capacidad.",
        "answer": "Trama de 8 × 8 + 1 = 65 bits. Cada canal entrega 16 000/8 = 2000 bytes/s. La salida es 65 × 2000 = 130 kbit/s.",
        "lesson": "fdm-tdm-wdm"
      },
      {
        "unit": 8,
        "question": "Una señal NRZ con Tb = 250 µs se modula en QPSK. Calculá Rb, Rs y anchos de banda. Escribí la tabla usada en el modelo.",
        "answer": "Rb = 4 kbit/s, con primer nulo NRZ a 4 kHz. Rs = 2 kBd. En pasabanda ideal B = Rs = 2 kHz; con pulsos rectangulares hay 4 kHz entre primeros nulos. El cuadernillo usa 10→45°, 00→135°, 01→225° y 11→315°.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 8,
        "question": "Una constelación tiene radios 1 y 2 sobre cada uno de los cuatro ejes y Rb = 60 kbit/s. ¿Qué esquema es y a cuántos baudios transmite?",
        "answer": "Es 8-QAM, de 3 bits/símbolo. Rs = 60 000/3 = 20 kBd. Como asignación posible, los dos primeros bits 00, 01, 10 y 11 señalan 0°, 90°, 180° y 270°, y el último bit distingue el radio 1 o 2.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 8,
        "question": "A 2 kbit/s se reciben fases de 135°, 315°, 45° y 225°. Usá la tabla anterior de QPSK para recuperar los bits y tiempos.",
        "answer": "Los dibits son 00·11·10·01. La tasa de símbolos es 1 kBd. Tb = 500 µs y Ts = 1 ms.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 7,
        "question": "¿Qué afirmaciones sobre RZ, B8ZS, HDB3, AMI y NRZ-L son aplicables a enlaces reales?",
        "answer": "Un pulso RZ de medio bit desplaza su primer nulo a 2/Tb. B8ZS rompe rachas de ocho ceros con dos violaciones y HDB3 actúa sobre cuatro ceros. AMI alterna la polaridad de los unos. NRZ-L puede tener componente continua, un problema al acoplar por transformador.",
        "lesson": "ami-b8zs-hdb3"
      },
      {
        "unit": 5,
        "question": "En un canal ideal de 3 kHz, ¿cuál es el máximo de baudios? Para un canal con el mismo B y 30 dB de SNR, ¿qué límite de bits/s fija Shannon?",
        "answer": "Nyquist basebanda da 2 × 3000 = 6000 Bd. Con S/N = 1000, Shannon da 3000 log₂(1001) ≈ 29,9 kbit/s. Aumentar M por sí solo no permite superar la capacidad del canal.",
        "lesson": "capacidad-nyquist-shannon"
      },
      {
        "unit": 8,
        "question": "¿Qué varía en ASK y en 16-QAM? ¿Cuántos bits transportan BPSK y 8-PSK, y cómo afecta un aumento de M a la distancia entre puntos en PSK?",
        "answer": "ASK cambia la amplitud. 16-QAM emplea distintos pares de componentes I/Q que producen varios radios y fases. BPSK lleva un bit y 8-PSK tres. Sobre una circunferencia de radio fijo, colocar más fases reduce la distancia entre vecinas.",
        "lesson": "constelaciones-qam"
      }
    ]
  },
  {
    "slug": "cuestionario-unidad-2",
    "title": "Cuestionario de la unidad 2 · señales y Fourier",
    "kind": "Cuestionario",
    "source": "Capturas «Cuestionario U2 2026» y ejercicios de Fourier de la misma carpeta.",
    "description": "Preguntas reconstruidas a partir de las pantallas del cuestionario y de capturas de repaso. Las soluciones se verificaron independientemente de las opciones que aparecen marcadas.",
    "tasks": [
      {
        "unit": 2,
        "question": "¿Qué diferencia hay entre espectro, ancho de banda absoluto y ancho de banda efectivo? ¿Qué representa la componente a frecuencia cero?",
        "answer": "El espectro describe la distribución en frecuencia. El ancho absoluto abarca todo el soporte espectral y puede ser infinito. El efectivo contiene la mayor parte de la potencia o energía según un criterio elegido. En la serie de una señal periódica, la componente de 0 Hz es su valor medio.",
        "lesson": "espectro-y-armonicas"
      },
      {
        "unit": 2,
        "question": "¿Una señal analógica tiene un número finito de amplitudes? ¿Qué definen la simetría par e impar?",
        "answer": "En el modelo analógico la amplitud puede tomar un continuo de valores. Una señal par satisface x(−t) = x(t). Una señal impar satisface x(−t) = −x(t) y, si está definida en el origen, x(0) = 0.",
        "lesson": "clasificacion-de-senales"
      },
      {
        "unit": 2,
        "question": "En una onda cuadrada bipolar simétrica con T = 1 ms, ¿cómo varían las amplitudes de las armónicas? ¿Se expresa la separación espectral en ms?",
        "answer": "La fundamental es 1 kHz. Las armónicas pares se anulan y la amplitud de las impares decrece como 1/n. La grilla espectral tiene paso 1/T, en hertz. Entre dos armónicas impares sucesivas con amplitud distinta de cero hay 2 kHz.",
        "lesson": "serie-de-fourier"
      },
      {
        "unit": 2,
        "question": "Una señal rectangular periódica vale A durante p segundos de cada período T y cero el resto. ¿Qué ocurre al reducir p manteniendo T fijo?",
        "answer": "Las líneas permanecen en n/T, pero la envolvente sinc tiene su primer cero a 1/p. Al acortar el pulso, el lóbulo principal se ensancha. La componente continua es Ap/T.",
        "lesson": "transformada-y-pulso"
      },
      {
        "unit": 2,
        "question": "¿Cómo distinguís la serie trigonométrica, la serie compleja y la transformada de un pulso aislado?",
        "answer": "La primera combina continua con senos y cosenos de frecuencia positiva n/T; la serie compleja usa exponentes de índices enteros, positivos y negativos. Para un pulso rectangular aislado, la transformada es una sinc continua. Un tren periódico de pulsos presenta líneas discretas bajo esa envolvente.",
        "lesson": "transformada-y-pulso"
      },
      {
        "unit": 2,
        "question": "Para un pulso centrado de amplitud A y duración a = 1 µs, obtené X(f) y predecí qué sucede al aumentar a o A.",
        "answer": "X(f) = Aa·sinc(af). Con a = 1 µs su primer cero positivo está a 1 MHz. Aumentar a reduce esa frecuencia y estrecha el lóbulo principal. Multiplicar A por un factor escala el espectro por ese factor y la energía por su cuadrado.",
        "lesson": "transformada-y-pulso"
      },
      {
        "unit": 2,
        "question": "Las líneas de un espectro están separadas 1 kHz, C₀ = 2,5 y la envolvente pasa por cero en ±4 kHz. ¿Cuántas armónicas de frecuencia positiva quedan estrictamente antes del primer cero?",
        "answer": "Las armónicas de 1, 2 y 3 kHz son tres. La cuarta cae en el cero de la envolvente. El índice cero corresponde a la componente continua, cuyo valor se lee en C₀.",
        "lesson": "espectro-y-armonicas"
      }
    ]
  },
  {
    "slug": "cuestionario-redes",
    "title": "Repaso de redes y topologías",
    "kind": "Cuestionario de práctica",
    "source": "Capturas «afirmaciones sobre una red de comunicacion» y «topologias reden pan y wan».",
    "description": "Las hojas de repaso presentan afirmaciones sobre redes, equipos y modelos por capas. La fecha y la autoría de este juego no se pueden identificar en las capturas.",
    "tasks": [
      {
        "unit": 1,
        "question": "Elegí un tipo de red para periféricos personales, los equipos de una oficina y las sucursales de una empresa en varios países.",
        "answer": "PAN para una red personal de corto alcance. LAN para una oficina. Una WAN permite interconectar sucursales geográficamente distantes. WLAN indica una LAN con enlace inalámbrico.",
        "lesson": "topologias-y-alcance"
      },
      {
        "unit": 1,
        "question": "¿Cómo distinguís topología física, nodo, canal y enlace punto a punto?",
        "answer": "Los nodos son equipos conectados. El canal es el medio o camino de transmisión. La topología física describe la distribución de enlaces y equipos. Un enlace punto a punto conecta dos extremos mediante un camino dedicado.",
        "lesson": "topologias-y-alcance"
      },
      {
        "unit": 1,
        "question": "¿Son equivalentes Internet y la Web? ¿Qué designan VPN y SAN?",
        "answer": "Internet es la interconexión de redes que usan la familia de protocolos de Internet. La Web es uno de sus servicios. Una VPN permite conexiones privadas lógicas sobre otra red. Una SAN conecta sistemas con recursos de almacenamiento.",
        "lesson": "protocolos-y-modelos"
      }
    ]
  },
  {
    "slug": "cuestionario-modulacion-pcm-tdm",
    "title": "Cuestionario · modulación digital, PCM y TDM",
    "kind": "Cuestionario de práctica",
    "source": "Comunicaciones_Preguntas_y_Respuestas.pdf, cuestionario 1.",
    "description": "La recopilación incluye problemas de temporización, constelaciones y tramas. Una pregunta sobre 8-QAM aparece dos veces con las opciones reordenadas.",
    "tasks": [
      {
        "unit": 8,
        "question": "¿Qué tres operaciones convierten una señal analógica en PCM? Si su frecuencia máxima es 4 kHz, ¿qué tasa nominal necesita a 8 bits por muestra?",
        "answer": "Se muestrea, se cuantifica la amplitud y se codifica el nivel. En el cálculo ideal se usan 8000 muestras/s, por lo que la tasa es 8000 × 8 = 64 kbit/s.",
        "lesson": "pulsos-y-pcm"
      },
      {
        "unit": 8,
        "question": "¿Qué sucede con una ranura sin datos en TDM síncrona? En un multiplexor de 17 canales de 136 bit/s, con un byte por canal y otro byte de sincronismo por trama, ¿cuántos bits tiene cada trama?",
        "answer": "La ranura sigue reservada y puede ir vacía o rellena. En este caso la trama tiene 17 × 8 + 8 = 144 bits. A 136/8 = 17 tramas/s, la tasa de salida es 2448 bit/s.",
        "lesson": "fdm-tdm-wdm"
      },
      {
        "unit": 8,
        "question": "¿Qué ventaja tiene usar símbolos de mayor orden y qué información lleva la señal moduladora? ¿Cómo se recupera en el receptor?",
        "answer": "Con M estados se codifican log₂ M bits por símbolo, lo que permite aumentar la eficiencia espectral a costa de un mayor requisito de SNR. La moduladora transporta el mensaje. El receptor demodula la portadora para recuperar la información.",
        "lesson": "portadora-ask-fsk-psk"
      },
      {
        "unit": 8,
        "question": "Una constelación usa (±1,±1) y (±2,±2) en las cuatro combinaciones de signo de cada grupo. ¿Qué modulación representa y cómo se reconoce?",
        "answer": "Hay ocho puntos en cuatro direcciones y dos radios. Como varían amplitud y fase, es una forma de 8-QAM. Cada símbolo representa 3 bits.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 8,
        "question": "4-ASK tiene Ts = 6 ms. QPSK transmite a 20 kbit/s. Para el primer enlace hallá Rb y para el segundo hallá Ts.",
        "answer": "En 4-ASK hay 2 bits por símbolo y 1/0,006 ≈ 166,67 símbolos/s: Rb ≈ 333,33 bit/s. En QPSK, Rs = 20 000/2 = 10 000 Bd y Ts = 100 µs.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 8,
        "question": "¿Cuánto dura un símbolo en 16-QAM a 1 Mbit/s? ¿Y cuántos símbolos por segundo emite otro sistema que dedica 1 µs a cada símbolo?",
        "answer": "16-QAM transporta 4 bits por símbolo. Rs = 250 kBd y Ts = 4 µs. En el segundo sistema, Rs = 1/(1 µs) = 1 MBd.",
        "lesson": "constelaciones-qam"
      },
      {
        "unit": 8,
        "question": "Un TDM sin bits de sincronismo toma dos bits de cada uno de seis canales de 5,1 kbit/s. ¿A qué tasa sale el flujo?",
        "answer": "La trama tiene 6 × 2 = 12 bits. Como cada fuente entrega 5100/2 = 2550 ranuras por segundo, la salida es de 12 × 2550 = 30 600 bit/s.",
        "lesson": "fdm-tdm-wdm"
      }
    ]
  },
  {
    "slug": "cuestionario-xdsl",
    "title": "Cuestionario · acceso xDSL y redes ópticas",
    "kind": "Cuestionario de práctica",
    "source": "Comunicaciones_Preguntas_y_Respuestas.pdf, cuestionario 2.",
    "description": "Preguntas de la recopilación sobre medios de acceso, modulación multitono y equipos en la central.",
    "tasks": [
      {
        "unit": 9,
        "question": "¿Sobre qué medio funcionan las variantes xDSL y qué diferencia hay con una red PON?",
        "answer": "Las variantes xDSL aprovechan el par trenzado de cobre. Una PON emplea fibra óptica y divisores pasivos en su red de distribución.",
        "lesson": "acceso-cobre-fibra-pon"
      },
      {
        "unit": 9,
        "question": "¿Qué función cumple un módem telefónico de acceso conmutado y por qué ocupa la línea durante la conexión?",
        "answer": "Convierte los datos en una señal modulada apta para el canal telefónico y recupera los datos al recibir. El módem de acceso conmutado usa la banda vocal del circuito, que queda ocupada durante la llamada.",
        "lesson": "modem-y-banda-vocal"
      },
      {
        "unit": 9,
        "question": "¿Cómo asigna DMT la modulación en ADSL?",
        "answer": "Divide la banda de datos en subportadoras equiespaciadas. El enlace estima la SNR de cada tono y asigna más o menos bits por símbolo según su calidad. La suma de tonos modulados forma la señal transmitida.",
        "lesson": "adsl-dmt-dslam"
      },
      {
        "unit": 9,
        "question": "¿Qué hacen el DSLAM y el splitter? ¿Cómo conviven voz y datos en el ADSL clásico con bandas separadas?",
        "answer": "El DSLAM agrega los accesos de los abonados en la central. El splitter filtra la voz y las bandas de datos. El reparto en frecuencia permite que se usen la voz, el ascendente y el descendente simultáneamente.",
        "lesson": "adsl-dmt-dslam"
      },
      {
        "unit": 9,
        "question": "En un despliegue de VDSL con fibra hasta un gabinete de barrio, ¿qué medio se usa en el último tramo hacia el abonado?",
        "answer": "La fibra llega hasta el nodo o gabinete. Desde allí VDSL utiliza un tramo corto del par de cobre existente. La longitud de ese tramo influye en la tasa alcanzable.",
        "lesson": "acceso-cobre-fibra-pon"
      }
    ]
  },
  {
    "slug": "practica-trama-e1",
    "title": "Cuestionario · trama E1",
    "kind": "Ejercicio de práctica",
    "source": "cuestionario 20 - 11 2026.jpeg.",
    "description": "La captura muestra una trama E1 para telefonía PCM con TS0 para sincronismo y TS16 para señalización.",
    "tasks": [
      {
        "unit": 8,
        "question": "Una trama E1 dura 125 µs y contiene 32 intervalos de un byte. ¿Cuánto dura cada intervalo y cuál es la tasa de línea?",
        "answer": "Cada intervalo ocupa 125/32 = 3,90625 µs. Con 256 bits por trama y 8000 tramas/s, la tasa es 2,048 Mbit/s.",
        "lesson": "pdh-sdh"
      },
      {
        "unit": 8,
        "question": "Si TS0 y TS16 se reservan, ¿cuántas comunicaciones de voz se transportan, qué carga útil tiene cada trama y cuántos bits quedan para el resto de las funciones?",
        "answer": "Quedan 30 comunicaciones de 64 kbit/s. Cada trama transporta 30 × 8 = 240 bits de voz y 2 × 8 = 16 bits en las ranuras reservadas. La carga útil total es 1,92 Mbit/s.",
        "lesson": "pdh-sdh"
      }
    ]
  }
];
