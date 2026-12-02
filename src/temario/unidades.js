export const unidades = [
  {
    "number": 1,
    "title": "Sistemas de comunicación",
    "lessons": [
      {
        "slug": "sistema-de-comunicacion",
        "title": "Del mensaje a la señal",
        "intro": "¿Qué tiene que pasar para que una voz en un aula se escuche por un parlante en otra sede? Seguí el mensaje y ubicá qué cambia en cada bloque.",
        "sourcePages": "2–10",
        "sections": [
          {
            "title": "Fuente, transductor y transmisor",
            "body": "La fuente produce el mensaje. Un transductor de entrada convierte una magnitud física en otra, como la presión sonora en una tensión eléctrica. El transmisor adapta esa señal al medio mediante operaciones como codificación, modulación o amplificación."
          },
          {
            "title": "Canal, receptor y destino",
            "body": "El canal transporta la señal y puede introducir pérdidas o ruido. El receptor procesa lo que llega para recuperar el mensaje. Un transductor de salida puede convertirlo en sonido o luz antes de que alcance al destinatario."
          },
          {
            "title": "Calidad de la entrega",
            "body": "Para una conversación importa que los datos lleguen al destinatario correcto, íntegros y a tiempo. El retardo mide cuánto tarda una entrega. El jitter mide cuánto varía ese retardo entre entregas y puede entrecortar el audio."
          }
        ],
        "example": {
          "question": "En una clase remota la primera sílaba tarda siempre medio segundo en oírse. Después el audio llega con pausas de distinta duración. ¿Qué dos problemas identificás?",
          "answer": "La demora fija se percibe como latencia. La variación entre los tiempos de llegada introduce jitter. Conviene medir ambos por separado aunque la conexión tenga suficiente caudal."
        },
        "quiz": [
          {
            "question": "¿Qué bloque convierte la voz en una señal eléctrica?",
            "options": [
              "El canal",
              "El micrófono, como transductor de entrada",
              "El parlante, como transductor de salida"
            ],
            "correct": 1,
            "explanation": "El micrófono cambia el tipo de energía que representa el mensaje."
          },
          {
            "question": "Dos paquetes tardan 20 ms y 80 ms en atravesar el mismo enlace. ¿Qué fenómeno ilustra la diferencia?",
            "options": [
              "Jitter",
              "Mayor ancho de banda",
              "Redundancia de fuente"
            ],
            "correct": 0,
            "explanation": "El tiempo de tránsito cambió entre paquetes."
          }
        ]
      },
      {
        "slug": "topologias-y-alcance",
        "title": "Topologías y alcance de una red",
        "intro": "Un esquema de cables responde cómo están conectados los nodos. La extensión geográfica responde otra pregunta. Clasificar ambas cosas ayuda a predecir el efecto de una falla.",
        "sourcePages": "9–21",
        "sections": [
          {
            "title": "Enlaces dedicados y compartidos",
            "body": "Un enlace punto a punto reserva la conexión a dos extremos. En uno multipunto, varios equipos comparten capacidad. En una malla completa de n nodos, cada par necesita un enlace bidireccional, por lo que se instalan n(n−1)/2 enlaces."
          },
          {
            "title": "Estrella, bus y anillo",
            "body": "En estrella cada nodo llega a un centro. Un cable cortado suele aislar una sola estación, mientras que el centro reúne las conexiones. En bus los nodos comparten un troncal. En el anillo simple cada estación tiene dos vecinos y una interrupción puede cortar el recorrido."
          },
          {
            "title": "PAN, LAN, MAN, WAN y SAN",
            "body": "Una PAN conecta dispositivos de una persona. Una LAN abarca, por ejemplo, un edificio o campus. Una MAN enlaza puntos de una ciudad y una WAN alcanza regiones más extensas. Una SAN se distingue por su función de conectar equipos con almacenamiento."
          }
        ],
        "example": {
          "question": "Un laboratorio de seis computadoras evalúa estrella con un conmutador adicional o malla completa entre las computadoras. ¿Cuántos cables pide cada diseño?",
          "answer": "En estrella, seis cables enlazan las seis computadoras con el conmutador. En malla, cada computadora se conecta con otras cinco. Dividí 6 × 5 por dos para contar cada enlace una sola vez. Se necesitan 15."
        },
        "quiz": [
          {
            "question": "¿Qué falla aislaría a todos los equipos de una estrella con un solo centro?",
            "options": [
              "El cable de una terminal",
              "El teclado de una estación",
              "El conmutador central"
            ],
            "correct": 2,
            "explanation": "Todos los caminos entre terminales pasan por el centro."
          },
          {
            "question": "¿Cómo clasificarías el enlace Bluetooth entre un celular y sus auriculares?",
            "options": [
              "PAN",
              "MAN",
              "SAN"
            ],
            "correct": 0,
            "explanation": "Conecta dispositivos del entorno inmediato de una persona."
          }
        ]
      },
      {
        "slug": "protocolos-y-modelos",
        "title": "Protocolos, estándares y modelos por capas",
        "intro": "Dos equipos de marcas diferentes pueden intercambiar información porque siguen reglas compartidas. Los modelos permiten ubicar cada regla y decidir dónde buscar una falla.",
        "sourcePages": "22–43",
        "sections": [
          {
            "title": "Quién acuerda las reglas",
            "body": "Un protocolo establece reglas del intercambio entre entidades. Un estándar describe especificaciones compartidas que permiten interoperar. ISO desarrolló el modelo OSI y el comité IEEE 802 trabaja sobre tecnologías de redes locales y metropolitanas."
          },
          {
            "title": "Las siete capas de OSI",
            "body": "Desde el medio hacia las aplicaciones, las capas son física, enlace, red, transporte, sesión, presentación y aplicación. La física representa bits como señales. Enlace organiza tramas en un enlace, red permite encaminar paquetes y transporte presta un servicio entre extremos."
          },
          {
            "title": "Correspondencia con TCP/IP",
            "body": "La representación de cuatro capas del apunte distingue acceso a la red, internet, transporte y aplicación. Acceso reúne funciones físicas y de enlace. La aplicación de TCP/IP reúne funciones que OSI distribuye entre aplicación, presentación y sesión."
          }
        ],
        "example": {
          "question": "Una PC no detecta el enlace por un cable dañado. Otra sí tiene enlace, pero su configuración no permite llegar a otra red. ¿Por dónde empezás en cada caso?",
          "answer": "En la primera, por la capa física y sus elementos, como cable y conectores. En la segunda, por el direccionamiento y el encaminamiento de capa de red. Tener señal física es un requisito previo para transportar los paquetes."
        },
        "quiz": [
          {
            "question": "¿Qué capa transmite la representación eléctrica u óptica de los bits?",
            "options": [
              "Transporte",
              "Física",
              "Sesión"
            ],
            "correct": 1,
            "explanation": "La capa física establece cómo viaja cada símbolo por el medio."
          },
          {
            "question": "En el modelo TCP/IP de cuatro capas, ¿dónde quedan las funciones de sesión y presentación?",
            "options": [
              "En acceso a la red",
              "En internet",
              "En aplicación"
            ],
            "correct": 2,
            "explanation": "TCP/IP agrupa esas funciones con los servicios de aplicación."
          }
        ]
      },
      {
        "slug": "medios-de-transmision",
        "title": "Cobre, fibra y enlaces inalámbricos",
        "intro": "La misma secuencia de bits puede viajar como tensión, luz o una onda radiada. Para elegir el medio importan la distancia, las interferencias, el costo y la movilidad.",
        "sourcePages": "44–76",
        "sections": [
          {
            "title": "Par trenzado y coaxial",
            "body": "El par trenzado emplea dos conductores enrollados para reducir el efecto de perturbaciones. UTP carece de pantalla, mientras que existen variantes con apantallamiento. El coaxial dispone un conductor central y una pantalla conductora concéntrica separados por un dieléctrico."
          },
          {
            "title": "Fibra óptica",
            "body": "El transmisor óptico inyecta luz en el núcleo de la fibra y el receptor la convierte en señal eléctrica. En fibra multimodo, distintos caminos de propagación pueden ensanchar los pulsos. La monomodo reduce esa dispersión modal. El tramo óptico es inmune a interferencia electromagnética."
          },
          {
            "title": "Antenas y medios no guiados",
            "body": "Una antena transforma la señal eléctrica en una onda radiada o realiza la conversión inversa. Una antena direccional concentra energía hacia una zona, mientras que una omnidireccional ofrece cobertura alrededor de su eje. La geometría del enlace orienta la elección."
          }
        ],
        "example": {
          "question": "Hay que unir dos edificios fijos cerca de motores industriales y el tendido de cable es posible. ¿Qué medio justificarías?",
          "answer": "Elegiría fibra óptica si la distancia, el presupuesto y los equipos lo permiten. El tramo no conduce corrientes inducidas por los motores. Después definiría el tipo de fibra y los transceptores compatibles con la distancia y la tasa pedidas."
        },
        "quiz": [
          {
            "question": "¿Qué medio evita que el campo electromagnético de un motor induzca tensión en el enlace de datos?",
            "options": [
              "Par de cobre UTP",
              "Cable coaxial",
              "Fibra óptica"
            ],
            "correct": 2,
            "explanation": "En la fibra los datos se representan mediante luz."
          },
          {
            "question": "¿Qué puede ensanchar un pulso en fibra multimodo?",
            "options": [
              "La llegada en instantes distintos de varios modos de propagación",
              "El número de direcciones IP del enlace",
              "La frecuencia de muestreo del teclado"
            ],
            "correct": 0,
            "explanation": "Los modos recorren el tramo con diferentes retardos."
          }
        ]
      }
    ]
  },
  {
    "number": 2,
    "title": "Características de las señales",
    "lessons": [
      {
        "slug": "clasificacion-de-senales",
        "title": "Tiempo, amplitud y periodicidad",
        "intro": "Para describir una señal conviene mirar por separado en qué instantes se define, qué valores toma y si repite un patrón.",
        "sourcePages": "3–16",
        "sections": [
          {
            "title": "Tiempo y amplitud",
            "body": "Una señal continua en el tiempo tiene un valor en cada instante. Una discreta en el tiempo se expresa como una secuencia x[n]. Muestrear fija los instantes de observación. Cuantificar restringe los valores de amplitud a niveles determinados. Son operaciones distintas."
          },
          {
            "title": "Determinismo y repetición",
            "body": "Si una ley conocida fija los valores de una señal, la describimos como determinística. Si interviene incertidumbre, usamos un modelo aleatorio. En tiempo continuo, el período fundamental es el menor T positivo que verifica x(t+T) = x(t) para todo t. En una secuencia periódica, el período fundamental se cuenta en muestras."
          },
          {
            "title": "Parámetros de una senoide",
            "body": "En x(t) = A sen(2πft + φ), A es la amplitud pico, f la frecuencia en Hz y φ la fase inicial. El período vale T = 1/f. Si la onda se propaga a velocidad v, la longitud de onda es λ = v/f. El período mide tiempo y la longitud de onda mide distancia."
          }
        ],
        "example": {
          "question": "Una senoide de 2 kHz se propaga a 2 × 10⁸ m/s. ¿Cuánto tarda un ciclo y qué longitud ocupa?",
          "answer": "Primero convertí 2 kHz en 2.000 Hz. T = 1/2.000 s = 0,5 ms. Luego λ = 2 × 10⁸ / 2.000 = 100.000 m. El mismo ciclo dura medio milisegundo y ocupa 100 km en ese medio."
        },
        "quiz": [
          {
            "question": "Se registran muestras de una tensión en instantes espaciados regularmente, sin cuantificar amplitudes. ¿Qué magnitud se discretizó?",
            "options": [
              "Solo el tiempo",
              "Solo la amplitud",
              "Tiempo y amplitud"
            ],
            "correct": 0,
            "explanation": "El espaciado fija los instantes permitidos. Las amplitudes observadas aún pueden tomar valores continuos."
          },
          {
            "question": "¿Cuál es el período de una señal de 250 Hz?",
            "options": [
              "250 ms",
              "0,25 ms",
              "4 ms"
            ],
            "correct": 2,
            "explanation": "T = 1/250 s = 0,004 s."
          }
        ]
      },
      {
        "slug": "espectro-y-armonicas",
        "title": "Espectro, armónicas y ancho de banda",
        "intro": "Una gráfica temporal muestra cuándo sube o baja una señal. Su espectro muestra qué frecuencias necesitás para reconstruirla.",
        "sourcePages": "14–22, 26–29, 35–46",
        "sections": [
          {
            "title": "Frecuencia fundamental",
            "body": "Una señal periódica de período T admite, bajo las condiciones usuales de Fourier, componentes a múltiplos enteros de f₀ = 1/T. Las amplitudes se representan con líneas en esas frecuencias. Algunos coeficientes pueden valer cero."
          },
          {
            "title": "Ancho de banda absoluto y efectivo",
            "body": "En la representación de frecuencias positivas, el ancho absoluto se calcula como la frecuencia superior menos la inferior ocupada. Una señal con armónicos que se extienden indefinidamente tiene ancho absoluto infinito. El ancho efectivo abarca la fracción de energía o potencia especificada en la consigna."
          },
          {
            "title": "Qué pierde una aproximación",
            "body": "En una onda cuadrada bipolar simétrica de ciclo útil 50 %, aparecen armónicas impares que decrecen en amplitud. Una suma truncada reproduce la forma con menos detalle. Al perder componentes de alta frecuencia se redondean los cambios rápidos."
          }
        ],
        "example": {
          "question": "El espectro de una señal tiene componentes a 1, 3 y 5 kHz. ¿Qué período tiene si la fundamental es 1 kHz? ¿Qué ancho ocupan esas líneas positivas?",
          "answer": "El período es 1/1.000 s = 1 ms. Entre la menor y la mayor línea positiva hay 5 − 1 = 4 kHz. Un filtro pasabajos que deba conservarlas desde continua tiene que alcanzar al menos los 5 kHz."
        },
        "quiz": [
          {
            "question": "La frecuencia fundamental es 800 Hz. ¿Dónde aparece la quinta armónica si su coeficiente es distinto de cero?",
            "options": [
              "1.600 Hz",
              "4.000 Hz",
              "5.800 Hz"
            ],
            "correct": 1,
            "explanation": "La quinta armónica está en 5 × 800 Hz."
          },
          {
            "question": "Una señal tiene armónicas de amplitud decreciente hasta frecuencias arbitrariamente altas. ¿Qué ancho puede seguir siendo finito?",
            "options": [
              "El absoluto por el solo hecho de ser periódica",
              "La diferencia entre todas las frecuencias extremas",
              "El efectivo para una fracción especificada de la potencia"
            ],
            "correct": 2,
            "explanation": "La cola espectral puede contener una fracción muy pequeña de la potencia total."
          }
        ]
      },
      {
        "slug": "serie-de-fourier",
        "title": "Simetría y serie de Fourier",
        "intro": "La simetría permite anticipar términos nulos antes de integrar. La primera decisión es fijar el origen temporal y observar un período entero.",
        "sourcePages": "23–35, 47–60",
        "sections": [
          {
            "title": "Parte continua, senos y cosenos",
            "body": "En la convención del apunte, la serie se escribe a₀/2 + Σ[aₙ cos(nω₀t) + bₙ sen(nω₀t)], con ω₀ = 2π/T. El término a₀/2 es el valor medio. Los otros coeficientes se obtienen proyectando la señal sobre cada armónica a lo largo de un período."
          },
          {
            "title": "Qué anula cada simetría",
            "body": "Si x(−t) = x(t), la función es par y se anulan los coeficientes de seno. Si x(−t) = −x(t), es impar y se anulan la continua y los coeficientes de coseno. Si x(t+T/2) = −x(t), hay simetría de media onda y desaparecen la continua y las armónicas de orden par."
          },
          {
            "title": "Forma compleja",
            "body": "La forma exponencial ubica líneas en frecuencias positivas y negativas. Para una señal real, los coeficientes de órdenes opuestos son conjugados. Con la convención anterior, C₀ = a₀/2 y Cₙ = (aₙ − j bₙ)/2 para n positivo."
          }
        ],
        "example": {
          "question": "Una onda cuadrada bipolar tiene simetría impar respecto del origen y además simetría de media onda. ¿Qué términos calculás?",
          "answer": "La simetría impar elimina a₀ y todos los aₙ. La de media onda elimina los bₙ de orden par. Solo queda calcular b₁, b₃, b₅ y los demás coeficientes de seno de orden impar."
        },
        "quiz": [
          {
            "question": "Una señal es par respecto de t = 0. ¿Qué coeficientes se anulan necesariamente?",
            "options": [
              "Todos los de coseno",
              "Todos los de seno",
              "Todos los de orden par"
            ],
            "correct": 1,
            "explanation": "El producto de una función par por un seno es impar y su integral en un período centrado es cero."
          },
          {
            "question": "¿Qué representa a₀/2 en la convención trigonométrica usada en el apunte?",
            "options": [
              "El valor medio de la señal",
              "La mitad de la frecuencia fundamental",
              "La amplitud de la primera armónica"
            ],
            "correct": 0,
            "explanation": "Es la componente continua, correspondiente a frecuencia cero."
          }
        ]
      },
      {
        "slug": "transformada-y-pulso",
        "title": "Del tren de pulsos al pulso aislado",
        "intro": "Cambiar la separación entre pulsos y cambiar su duración producen efectos distintos en el espectro. Podés distinguirlos mirando las rayas y su envolvente.",
        "sourcePages": "61–72, 74–80",
        "sections": [
          {
            "title": "Dos escalas diferentes",
            "body": "En un tren de pulsos rectangulares de ancho p y período T, las líneas espectrales se separan 1/T. Su amplitud sigue una envolvente con forma de sinc cuyos primeros ceros están en f = ±1/p. La componente continua vale A p/T para pulsos unipolares de amplitud A."
          },
          {
            "title": "El límite aperiódico",
            "body": "Si p queda fijo y el período crece, la separación entre líneas se achica. El pulso aislado tiene un espectro continuo que se describe mediante la transformada de Fourier. Para un pulso rectangular centrado, F(f) = A p · sen(πfp)/(πfp), con F(0) = A p por límite."
          }
        ],
        "example": {
          "question": "Se repite un pulso de 0,5 ms cada 4 ms. Después se duplica el período sin cambiar el pulso. ¿Qué pasa con el espectro?",
          "answer": "Inicialmente la separación es 1/0,004 = 250 Hz. Con el nuevo período queda en 125 Hz. El primer cero positivo de la envolvente sigue en 1/0,0005 = 2 kHz porque el ancho del pulso se conservó."
        },
        "quiz": [
          {
            "question": "¿Qué determina la separación de rayas de un tren periódico de pulsos?",
            "options": [
              "La amplitud pico",
              "La duración de cada pulso por sí sola",
              "El período de repetición"
            ],
            "correct": 2,
            "explanation": "Las rayas están en múltiplos de 1/T."
          },
          {
            "question": "Se duplica el ancho de un pulso rectangular aislado. ¿Cómo cambia el primer cero positivo de su transformada?",
            "options": [
              "Su frecuencia se reduce a la mitad",
              "Su frecuencia se duplica",
              "Permanece en la misma frecuencia"
            ],
            "correct": 0,
            "explanation": "El primer cero positivo está en 1/p."
          }
        ]
      },
      {
        "slug": "filtros",
        "title": "Filtros y frecuencia de corte",
        "intro": "Un filtro se elige por lo que debe conservar de la señal. Su respuesta real especifica cuánto cambia cada componente en amplitud y en fase.",
        "sourcePages": "81–92",
        "sections": [
          {
            "title": "Banda de paso y de rechazo",
            "body": "Un pasabajos conserva las componentes de menor frecuencia. Un pasaaltos hace lo propio con las altas. Un pasabanda selecciona un intervalo y un rechazabanda lo atenúa. En la práctica hay una zona de transición entre paso y rechazo."
          },
          {
            "title": "Un pasabajos RC",
            "body": "Con una resistencia en serie y la salida sobre un capacitor a masa, la frecuencia de corte vale f꜀ = 1/(2πRC). En el corte, la amplitud vale aproximadamente 0,707 de la amplitud de baja frecuencia, equivalente a −3 dB. Muy por encima del corte, la pendiente se aproxima a −20 dB por década."
          },
          {
            "title": "Filtros activos y pasivos",
            "body": "Un filtro pasivo utiliza elementos como resistencias, capacitores e inductores. Un activo incorpora dispositivos alimentados que pueden aportar ganancia. Esta clasificación es independiente de qué frecuencias deja pasar."
          }
        ],
        "example": {
          "question": "¿Dónde queda el corte de un RC con R = 1 kΩ y C = 100 nF, midiendo la salida en el capacitor?",
          "answer": "El producto RC es 1.000 × 100 × 10⁻⁹ s = 10⁻⁴ s. El corte resulta 1/(2π × 10⁻⁴) ≈ 1.592 Hz. En torno a esa frecuencia empieza a notarse la transición del pasabajos."
        },
        "quiz": [
          {
            "question": "Querés atenuar únicamente una banda estrecha que interfiere dentro de una señal de banda ancha. ¿Qué filtro elegirías?",
            "options": [
              "Pasabajos",
              "Pasaaltos",
              "Rechazabanda"
            ],
            "correct": 2,
            "explanation": "El rechazabanda atenúa una franja y conserva las frecuencias de ambos lados."
          },
          {
            "question": "En el corte de un pasabajos RC, la amplitud relativa es aproximadamente…",
            "options": [
              "0,50",
              "0,707",
              "1,414"
            ],
            "correct": 1,
            "explanation": "|H| = 1/√2. A igual impedancia, esto corresponde a la mitad de potencia."
          }
        ]
      }
    ]
  },
  {
    "number": 3,
    "title": "Atenuación, distorsión y ruido",
    "lessons": [
      {
        "slug": "decibeles-y-potencia",
        "title": "Pérdidas, ganancias y potencia en dBm",
        "intro": "El decibel simplifica el cálculo de un enlace con varios tramos. Antes de sumar valores, distinguí el nivel de potencia de los cambios que sufre en el camino.",
        "sourcePages": "3–17",
        "sections": [
          {
            "title": "Ganancia y pérdida",
            "body": "La ganancia de potencia se calcula como G = 10 log₁₀(Psal/Pent) en dB. Una salida menor da una ganancia negativa. Si se informa una pérdida L como cantidad positiva, corresponde restarla del presupuesto. Ambas convenciones describen el mismo cambio."
          },
          {
            "title": "Potencia absoluta",
            "body": "El nivel en dBm usa 1 mW como referencia. Dividí la potencia por 1 mW y aplicá 10 log₁₀ al cociente. Así, 0 dBm corresponde a 1 mW, 10 dBm a 10 mW y −10 dBm a 0,1 mW."
          },
          {
            "title": "Tramos en cascada",
            "body": "En escala lineal, las relaciones de potencia de los tramos se multiplican. En escala logarítmica, se suman las ganancias con su signo. Para un cable uniforme, multiplicá la pérdida por unidad de longitud por la longitud instalada."
          }
        ],
        "example": {
          "question": "Un transmisor entrega 10 mW a un cable de 5 km cuya pérdida es de 0,4 dB/km. ¿Qué potencia llega al final?",
          "answer": "La entrada equivale a 10 dBm. El cable pierde 5 × 0,4 = 2 dB. La salida queda en 8 dBm, que equivale a 10^(8/10) ≈ 6,31 mW."
        },
        "quiz": [
          {
            "question": "¿A cuántos mW corresponden 20 dBm?",
            "options": [
              "2 mW",
              "100 mW",
              "20 mW"
            ],
            "correct": 1,
            "explanation": "P = 10^(20/10) mW = 100 mW."
          },
          {
            "question": "Una etapa reduce la potencia a la mitad. ¿Qué ganancia tiene?",
            "options": [
              "Aproximadamente −3 dB",
              "Aproximadamente +3 dB",
              "Aproximadamente −6 dBm"
            ],
            "correct": 0,
            "explanation": "10 log₁₀(0,5) ≈ −3,01 dB."
          }
        ]
      },
      {
        "slug": "presupuesto-de-enlace",
        "title": "Presupuesto de enlace y sensibilidad",
        "intro": "¿Llegará una señal con nivel suficiente al receptor? Recorré el enlace desde el transmisor y registrá el efecto de cada cable, antena y tramo de propagación.",
        "sourcePages": "18–28, 59–60",
        "sections": [
          {
            "title": "Ganancia de antena y propagación",
            "body": "La ganancia en dBi expresa la directividad y eficiencia de una antena respecto de una isotrópica ideal en la dirección considerada. Para propagación en espacio libre, L = 32,45 + 20 log₁₀(f en MHz) + 20 log₁₀(d en km), en dB."
          },
          {
            "title": "Del transmisor al receptor",
            "body": "Usá Pᵣ(dBm) = Pₜ(dBm) + Gₜ(dBi) + Gᵣ(dBi) − Lₜ − Lᵣ − Lₚ, donde las pérdidas se ingresan como valores positivos en dB. Para evaluar una lectura de RSSI expresada en dBm, comparala con la sensibilidad del receptor a la tasa de trabajo elegida."
          },
          {
            "title": "Margen",
            "body": "El margen sobre sensibilidad es la potencia recibida menos la sensibilidad, ambas expresadas en dBm. Un margen positivo indica que la estimación supera el umbral. Al aumentar la distancia al doble en espacio libre, la pérdida crece unos 6 dB."
          }
        ],
        "example": {
          "question": "Pₜ = 15 dBm. Las antenas aportan 5 y 8 dBi. Los dos cables pierden 1 dB cada uno y la propagación, 90 dB. La sensibilidad es −75 dBm. ¿Alcanza?",
          "answer": "Pᵣ = 15 + 5 + 8 − 1 − 1 − 90 = −64 dBm. El margen calculado es −64 − (−75) = 11 dB. La potencia prevista supera el umbral por 11 dB en esas condiciones."
        },
        "quiz": [
          {
            "question": "A igual frecuencia, pasar de 1 a 2 km en espacio libre aumenta la pérdida aproximadamente…",
            "options": [
              "3 dBm",
              "2 dB",
              "6 dB"
            ],
            "correct": 2,
            "explanation": "El incremento vale 20 log₁₀(2) ≈ 6,02 dB."
          },
          {
            "question": "¿Cuál es el margen si se reciben −70 dBm y la sensibilidad es −83 dBm?",
            "options": [
              "−13 dB",
              "13 dB",
              "153 dB"
            ],
            "correct": 1,
            "explanation": "La diferencia de dos niveles en dBm se expresa en dB. −70 − (−83) = 13."
          }
        ]
      },
      {
        "slug": "distorsion-y-perturbaciones",
        "title": "Cómo reconocer la distorsión y el ruido",
        "intro": "Dos ondas pueden salir con la misma potencia total y distinta forma. Comparar sus componentes ayuda a identificar qué cambió en la transmisión.",
        "sourcePages": "29–44",
        "sections": [
          {
            "title": "Atenuación selectiva y retardo",
            "body": "Si todas las componentes se escalan por el mismo factor y tienen el mismo retardo, se conserva la forma. Si el medio atenúa algunas frecuencias más que otras, cambia su proporción. Si sus retardos difieren, las componentes llegan desalineadas. En ambos casos se distorsiona la señal."
          },
          {
            "title": "Armónicas indeseadas",
            "body": "Un dispositivo no lineal puede generar nuevas componentes en múltiplos de una frecuencia de entrada. Una prueba útil consiste en inyectar un solo tono y observar si a la salida aparecen sus armónicas."
          },
          {
            "title": "Ruido y errores de decisión",
            "body": "Una perturbación aleatoria se superpone a la señal y puede llevar una muestra al lado incorrecto del umbral de decisión. El apunte distingue fuentes externas, como descargas atmosféricas, e internas, como la agitación térmica de los componentes. El ruido no correlacionado puede seguir presente con el transmisor apagado."
          }
        ],
        "example": {
          "question": "Se inyecta un tono de 1 kHz y aparecen componentes de 2 y 3 kHz solo cuando el amplificador se exige al máximo. ¿Qué comprobarías?",
          "answer": "Comprobaría la linealidad del amplificador. Los múltiplos enteros de la entrada y su aparición al aumentar la excitación son indicios de distorsión armónica. Repetir la prueba a menor nivel permite contrastar la hipótesis."
        },
        "quiz": [
          {
            "question": "Todas las componentes pierden exactamente 3 dB y se retrasan por igual. ¿Qué ocurre?",
            "options": [
              "La forma se conserva, con menor amplitud y un retardo",
              "Aparecen armónicas nuevas",
              "La forma debe cambiar aunque las proporciones se conserven"
            ],
            "correct": 0,
            "explanation": "La misma escala y el mismo desplazamiento temporal conservan la forma de onda."
          },
          {
            "question": "¿Qué observación corresponde a distorsión por retardo?",
            "options": [
              "Surge un tono que duplica la frecuencia de entrada",
              "Se suma ruido de una tormenta",
              "Las distintas componentes de un pulso llegan en instantes diferentes"
            ],
            "correct": 2,
            "explanation": "Los distintos retardos deforman el pulso al recombinarse las componentes."
          }
        ]
      },
      {
        "slug": "ruido-termico-y-snr",
        "title": "Temperatura, ancho de banda y relación señal/ruido",
        "intro": "El nivel recibido por sí solo no alcanza para juzgar la recepción. Hay que saber cuánto ruido comparte la banda de la señal.",
        "sourcePages": "45–66",
        "sections": [
          {
            "title": "Ruido térmico disponible",
            "body": "La agitación térmica produce una densidad de potencia aproximada N₀ = kT en W/Hz, con k ≈ 1,38 × 10⁻²³ J/K y T en kelvin. Con ancho de banda equivalente B en Hz, la potencia disponible es N = kTB. Duplicar B o T duplica N."
          },
          {
            "title": "SNR en dos escalas",
            "body": "La relación señal/ruido lineal es S/N con ambas potencias en las mismas unidades y medidas en la misma banda. En dB es 10 log₁₀(S/N). Si ya tenés cada nivel en dBm, restá el nivel de ruido del nivel de señal."
          },
          {
            "title": "Factor e índice de ruido",
            "body": "El factor F = SNRentrada/SNRsalida usa razones lineales. El índice de ruido en dB vale 10 log₁₀(F) y equivale a la degradación de SNR a través del equipo. Un factor ideal de 1 corresponde a un índice de 0 dB."
          }
        ],
        "example": {
          "question": "Un receptor a 290 K tiene 1 MHz de ancho de banda y recibe −90 dBm. Considerá solo ruido térmico disponible. ¿Qué SNR estimás?",
          "answer": "N ≈ 1,38 × 10⁻²³ × 290 × 10⁶ ≈ 4,00 × 10⁻¹⁵ W. El nivel de ruido es aproximadamente −114 dBm. Por diferencia, SNR ≈ −90 − (−114) = 24 dB. El equipo real puede agregar ruido propio."
        },
        "quiz": [
          {
            "question": "La potencia de señal queda fija y el ancho de banda de ruido se duplica a igual temperatura. ¿Qué ocurre con la SNR?",
            "options": [
              "Aumenta 3 dB",
              "Disminuye unos 3 dB",
              "Se mantiene constante"
            ],
            "correct": 1,
            "explanation": "El ruido se duplica, por lo que S/N se divide por dos."
          },
          {
            "question": "Una etapa tiene SNR de entrada de 25 dB y de salida de 20 dB. ¿Cuál es su índice de ruido?",
            "options": [
              "1,25 dB",
              "45 dB",
              "5 dB"
            ],
            "correct": 2,
            "explanation": "En dB, el índice es la degradación de SNR: 25 − 20 = 5 dB."
          }
        ]
      }
    ]
  },
  {
    "number": 4,
    "title": "Teoría de la información y codificación",
    "lessons": [
      {
        "slug": "autoinformacion",
        "title": "Cuánta información aporta un suceso",
        "intro": "Recibir la confirmación de algo casi seguro y enterarse de un hecho improbable eliminan distintas cantidades de incertidumbre. Shannon mide esa diferencia a partir de las probabilidades del modelo.",
        "sourcePages": "2–20",
        "sections": [
          {
            "title": "La fuente y su alfabeto",
            "body": "Una fuente discreta elige un símbolo entre un conjunto de posibilidades. Para calcular información hay que conocer el alfabeto, las probabilidades y, cuando corresponda, la dependencia entre elecciones. El cálculo mide sorpresa estadística y puede aplicarse a mensajes de distinto significado."
          },
          {
            "title": "Información de un resultado",
            "body": "Si un resultado x tiene probabilidad p > 0, aporta I(x) = −log₂(p) bits. Un resultado seguro tiene información cero. Cuando se reduce su probabilidad a la mitad, el resultado aporta un bit adicional."
          },
          {
            "title": "Resultados independientes",
            "body": "La probabilidad conjunta de dos resultados independientes es el producto de sus probabilidades. Por la propiedad del logaritmo, sus informaciones se suman. Si existe dependencia, hay que usar la probabilidad conjunta o la probabilidad condicional que corresponda."
          }
        ],
        "example": {
          "question": "Una fuente produce una alarma con probabilidad 1/16. ¿Cuánta información aporta observar la alarma dos veces seguidas si las emisiones son independientes?",
          "answer": "Una alarma aporta −log₂(1/16) = 4 bits. Dos alarmas consecutivas tienen probabilidad (1/16)² = 1/256 y aportan 8 bits. La hipótesis de independencia habilita tanto el producto como la suma."
        },
        "quiz": [
          {
            "question": "Un evento tiene probabilidad 1/8. ¿Cuál es su autoinformación?",
            "options": [
              "8 bits",
              "1/8 bit",
              "3 bits"
            ],
            "correct": 2,
            "explanation": "1/8 = 2⁻³, por lo tanto −log₂(1/8) = 3."
          },
          {
            "question": "En un modelo exacto, ¿cuánta información aporta un resultado de probabilidad 1?",
            "options": [
              "0 bits",
              "1 bit",
              "Infinitos bits"
            ],
            "correct": 0,
            "explanation": "Al ser seguro, el resultado no reduce incertidumbre."
          }
        ]
      },
      {
        "slug": "entropia-y-redundancia",
        "title": "Entropía y redundancia de la fuente",
        "intro": "Para presupuestar muchos mensajes interesa la información media por símbolo. La frecuencia de aparición de cada resultado pesa tanto como la información que aporta.",
        "sourcePages": "21–34",
        "sections": [
          {
            "title": "Promedio ponderado",
            "body": "La entropía de una fuente discreta sin memoria es H = −Σ pᵢ log₂(pᵢ), en bits/símbolo. Antes de calcular, verificá que las probabilidades sumen uno. Cada término es el producto de la probabilidad por la información de ese resultado."
          },
          {
            "title": "Máximo y predictibilidad",
            "body": "Con M símbolos, el máximo es Hmáx = log₂ M y se alcanza cuando son equiprobables. Si algunas elecciones son más probables, el próximo símbolo es más predecible. También puede haber predictibilidad por dependencia entre símbolos sucesivos."
          },
          {
            "title": "Redundancia relativa",
            "body": "Para el modelo sin memoria y Hmáx > 0, la redundancia relativa es 100 × (1 − H/Hmáx) %. Es importante distinguir el porcentaje relativo de la diferencia Hmáx − H, que conserva unidades de bits por símbolo."
          }
        ],
        "example": {
          "question": "Una fuente independiente emite A, B, C y D con probabilidades 1/2, 1/4, 1/8 y 1/8. Calculá H y su redundancia.",
          "answer": "Las informaciones individuales son 1, 2, 3 y 3 bits. H = 0,5 × 1 + 0,25 × 2 + 0,125 × 3 + 0,125 × 3 = 1,75 bits/símbolo. Como Hmáx = 2, la redundancia relativa es 100 × (1 − 1,75/2) = 12,5 %."
        },
        "quiz": [
          {
            "question": "¿Cuál es la entropía de ocho símbolos independientes y equiprobables?",
            "options": [
              "8 bits/símbolo",
              "3 bits/símbolo",
              "1/8 bit/símbolo"
            ],
            "correct": 1,
            "explanation": "Cada elección aporta log₂ 8 = 3 bits y todas tienen igual información."
          },
          {
            "question": "Una fuente de cuatro símbolos tiene H = 1,5 bits/símbolo. ¿Cuál es su redundancia relativa?",
            "options": [
              "50 %",
              "75 %",
              "25 %"
            ],
            "correct": 2,
            "explanation": "El máximo es 2 bits/símbolo, por lo que (2 − 1,5)/2 = 0,25."
          }
        ]
      },
      {
        "slug": "tasa-de-informacion",
        "title": "Tasa de información y duración de los símbolos",
        "intro": "Una fuente que emite pocos símbolos muy informativos puede producir la misma tasa que otra más rápida y predecible. La unidad buscada es bits por segundo.",
        "sourcePages": "35–38",
        "sections": [
          {
            "title": "Símbolos de igual duración",
            "body": "Si cada símbolo ocupa T segundos, la fuente emite 1/T símbolos por segundo. Para una fuente sin memoria, la tasa de información es R = H/T. Conservá H en bits por símbolo y convertí milisegundos a segundos antes de dividir."
          },
          {
            "title": "Duraciones variables",
            "body": "Si el símbolo i ocupa tᵢ segundos, la duración media es t̄ = Σ pᵢ tᵢ. Para emisiones independientes consecutivas sin intervalos adicionales, R = H/t̄. La duración se pondera por probabilidad, igual que la información."
          },
          {
            "title": "Tasa de información y tasa codificada",
            "body": "Si un codificador gasta en promedio L̄ bits por símbolo, emite a razón de L̄/t̄ bits codificados por segundo. La tasa de información de la fuente sigue siendo H/t̄. Pueden diferir por la redundancia de la representación."
          }
        ],
        "example": {
          "question": "Dos símbolos independientes equiprobables duran 1 ms y 3 ms. Si se emiten sin pausa, ¿qué tasa de información tienen?",
          "answer": "Su entropía es 1 bit/símbolo. La duración media es 0,5 × 1 + 0,5 × 3 = 2 ms. La fuente emite en promedio 500 símbolos por segundo y produce 500 bit/s de información."
        },
        "quiz": [
          {
            "question": "Una fuente emite 200 símbolos/s con H = 1,5 bits/símbolo. ¿Cuál es su tasa de información?",
            "options": [
              "300 bit/s",
              "133,3 bit/s",
              "201,5 bit/s"
            ],
            "correct": 0,
            "explanation": "Multiplicá 200 símbolos/s por 1,5 bits/símbolo."
          },
          {
            "question": "¿Qué duración media corresponde si el 75 % de los símbolos dura 2 ms y el 25 % dura 6 ms?",
            "options": [
              "4 ms",
              "3 ms",
              "8 ms"
            ],
            "correct": 1,
            "explanation": "0,75 × 2 + 0,25 × 6 = 3 ms."
          }
        ]
      },
      {
        "slug": "codificacion-huffman",
        "title": "Codificación de fuente y algoritmo de Huffman",
        "intro": "Si una palabra aparece muy seguido, acortarla puede ahorrar más bits que acortar una palabra rara. Huffman construye un código binario de prefijo a partir de esa idea.",
        "sourcePages": "39–65",
        "sections": [
          {
            "title": "Codificar para comprimir o para proteger",
            "body": "El codificador de fuente aprovecha regularidades para reducir el tamaño medio de la representación. El codificador de canal incorpora redundancia controlada para proteger la transmisión. En recepción se invierten ambas operaciones."
          },
          {
            "title": "Construcción del árbol",
            "body": "Ordená las probabilidades y uní las dos menores. Reemplazalas por su suma y repetí hasta llegar a la raíz. Etiquetá las ramas que salen de cada nodo con 0 y 1. El camino desde la raíz hasta cada hoja es la palabra código. Ninguna hoja puede ser antecesora de otra, por lo que ninguna palabra es prefijo de otra."
          },
          {
            "title": "Longitud media y eficiencia",
            "body": "L̄ = Σ pᵢlᵢ, donde lᵢ es la longitud de la palabra asignada al símbolo i. Para codificación binaria sin pérdida y unívocamente decodificable, L̄ ≥ H. La eficiencia es η = H/L̄. Intercambiar las etiquetas 0 y 1 de dos ramas hermanas conserva longitudes y eficiencia."
          }
        ],
        "example": {
          "question": "Construí un Huffman para A(1/2), B(1/4), C(1/8) y D(1/8).",
          "answer": "Uní C y D para obtener 1/4. Uní ese nodo con B para obtener 1/2 y luego con A. Una asignación posible es A = 0, B = 10, C = 110, D = 111. L̄ = 1,75 bits/símbolo, igual a la entropía. El mensaje 010111 se separa como 0 | 10 | 111 y da ABD."
        },
        "quiz": [
          {
            "question": "¿Qué elementos se fusionan en cada paso de Huffman?",
            "options": [
              "Las dos mayores probabilidades originales",
              "Dos símbolos con la misma letra inicial",
              "Los dos menores pesos disponibles en ese paso"
            ],
            "correct": 2,
            "explanation": "Los pesos disponibles incluyen símbolos y nodos que ya se formaron."
          },
          {
            "question": "H = 2,4 bits/símbolo y L̄ = 3 bits/símbolo. ¿Qué eficiencia tiene el código?",
            "options": [
              "80 %",
              "125 %",
              "60 %"
            ],
            "correct": 0,
            "explanation": "La eficiencia es H/L̄ = 2,4/3 = 0,8."
          }
        ]
      }
    ]
  },
  {
    "number": 5,
    "title": "Canales de comunicaciones",
    "lessons": [
      {
        "slug": "simbolos-y-niveles",
        "title": "Símbolos, niveles y velocidad",
        "intro": "Un receptor toma decisiones sobre estados físicos distinguibles. La cantidad de estados y la frecuencia con la que puede decidir determinan cuántos bits puede representar el enlace.",
        "sourcePages": "2–19",
        "sections": [
          {
            "title": "Canal físico y canal de información",
            "body": "Desde el punto de vista físico interesan el medio, la banda pasante, la atenuación y el ruido. Desde el punto de vista de la información interesan los símbolos que pueden transmitirse y recuperarse, su tasa y el efecto de los errores."
          },
          {
            "title": "Cuántos bits lleva un símbolo",
            "body": "M estados equiprobables aportan log₂ M bits de información por elección. Si M es una potencia de dos, cada estado puede representar un grupo de log₂ M bits con una asignación fija. Con 2, 4 y 8 niveles se representan grupos de 1, 2 y 3 bits."
          },
          {
            "title": "Baudios y bits por segundo",
            "body": "La tasa de símbolos es Rₛ = 1/Tₛ en baudios. En un mapeo fijo de log₂ M bits por símbolo, la tasa binaria bruta es Rᵦ = Rₛ log₂ M. Si se mantienen la excursión de amplitud y la potencia disponibles, aumentar los niveles puede acercar sus umbrales y complicar la decisión con ruido."
          }
        ],
        "example": {
          "question": "Un módem usa 16 estados con grupos de cuatro bits; cada símbolo dura 0,5 ms. Calculá las dos velocidades.",
          "answer": "Rₛ = 1/0,0005 = 2.000 Bd. Cada símbolo porta log₂ 16 = 4 bits, de modo que Rᵦ = 2.000 × 4 = 8.000 bit/s. Este valor incluye todos los bits representados, sean datos o redundancia."
        },
        "quiz": [
          {
            "question": "Una señal a 2.400 Bd usa ocho estados y tres bits por símbolo. ¿Qué tasa binaria bruta representa?",
            "options": [
              "800 bit/s",
              "7.200 bit/s",
              "19.200 bit/s"
            ],
            "correct": 1,
            "explanation": "Multiplicá 2.400 símbolos/s por log₂ 8 = 3 bits/símbolo."
          },
          {
            "question": "¿Qué expresa el baudio?",
            "options": [
              "Cantidad de bits útiles por trama",
              "Ancho del canal en hertz",
              "Cantidad de símbolos transmitidos por segundo"
            ],
            "correct": 2,
            "explanation": "Cada símbolo puede representar uno o varios bits según la modulación."
          }
        ]
      },
      {
        "slug": "muestreo-nyquist",
        "title": "Muestreo y reconstrucción",
        "intro": "Antes de convertir una señal analógica en una secuencia hay que conocer su frecuencia máxima y elegir el intervalo entre muestras.",
        "sourcePages": "20–23",
        "sections": [
          {
            "title": "Frecuencia de muestreo",
            "body": "Para una señal de banda base limitada a fₘₐₓ, el umbral teórico de Nyquist es 2fₘₐₓ muestras/s. Se elige fₛ por encima de ese valor para evitar solapamiento y situaciones degeneradas en el borde. El intervalo entre muestras es Tₛ = 1/fₛ."
          },
          {
            "title": "Por qué se filtra antes",
            "body": "Al muestrear, el espectro se replica a intervalos de fₛ. Si las réplicas se superponen, frecuencias distintas pueden producir la misma secuencia de muestras. Ese efecto se llama aliasing. Limitar la banda antes de la toma de muestras ayuda a evitarlo."
          },
          {
            "title": "Reconstrucción y cuantificación",
            "body": "La reconstrucción ideal interpola a partir de las muestras cuando se cumplen las condiciones del teorema. La precisión en amplitud depende de una operación diferente, la cuantificación. Aumentar los bits por muestra mejora la resolución de amplitud pero no modifica la separación temporal."
          }
        ],
        "example": {
          "question": "Una señal de banda base tiene componentes hasta 3,4 kHz. ¿Sirven 8.000 muestras/s? ¿Qué intervalo queda entre muestras?",
          "answer": "El umbral teórico es 2 × 3,4 = 6,8 kHz. Los 8 kHz lo superan y permiten hasta 4 kHz como frecuencia de Nyquist. El intervalo es 1/8.000 s = 125 μs. El filtro de entrada debe suprimir lo que exceda la banda prevista."
        },
        "quiz": [
          {
            "question": "Se muestrea a 12 kHz. ¿Cuál es la frecuencia de Nyquist de ese muestreo?",
            "options": [
              "6 kHz",
              "12 kHz",
              "24 kHz"
            ],
            "correct": 0,
            "explanation": "La frecuencia de Nyquist es fₛ/2. Distinguí ese valor de la tasa mínima 2fₘₐₓ que necesita una señal dada."
          },
          {
            "question": "Si se muestrea por debajo de la tasa requerida, ¿qué puede ocurrir?",
            "options": [
              "Todas las componentes aumentan de amplitud",
              "Las réplicas espectrales se solapan",
              "Los niveles de cuantificación se duplican"
            ],
            "correct": 1,
            "explanation": "El solapamiento impide distinguir ciertas frecuencias de entrada a partir de las muestras."
          }
        ]
      },
      {
        "slug": "capacidad-nyquist-shannon",
        "title": "Capacidad de Nyquist y Shannon",
        "intro": "Identificá primero qué datos te dan. Los niveles distinguibles y la relación señal/ruido intervienen en dos límites distintos para la velocidad.",
        "sourcePages": "17–19, 24–33",
        "sections": [
          {
            "title": "Nyquist en canal ideal",
            "body": "Para un canal ideal de banda base de ancho B, sin interferencia entre símbolos y con M niveles, Rₘₐₓ = 2B log₂ M bit/s. El factor 2B limita cuántos símbolos por segundo se pueden transmitir en el modelo. Este resultado trata de transmisión de datos, aunque aparezca el mismo factor dos que en muestreo."
          },
          {
            "title": "Shannon en canal ruidoso",
            "body": "Para un canal de ancho B con ruido blanco gaussiano aditivo, C = B log₂(1 + S/N). Usá B en Hz y S/N como razón lineal de potencias. Si te dan SNR en dB, convertí con S/N = 10^(SNRdB/10). La capacidad es un límite teórico para la comunicación confiable."
          },
          {
            "title": "Qué límite manda",
            "body": "Si el ejercicio fija los niveles y la SNR, evaluá ambos techos con el mismo ancho de banda. El menor restringe la tasa. Una tasa de información inferior a la capacidad permite, en el modelo, reducir tanto como se desee la probabilidad de error con codificación adecuada."
          }
        ],
        "example": {
          "question": "Canal de 3 kHz, ocho niveles y S/N lineal de 15. ¿Cuál es el techo más restrictivo?",
          "answer": "Por Nyquist, 2 × 3.000 × log₂ 8 = 18.000 bit/s. Por Shannon, 3.000 × log₂(1 + 15) = 12.000 bit/s. El límite por ruido restringe la tasa a lo sumo a 12 kbit/s. El cálculo no garantiza que un equipo específico la alcance."
        },
        "quiz": [
          {
            "question": "Un canal ideal sin ruido de B = 2 kHz usa cuatro niveles. ¿Cuál es el límite de Nyquist?",
            "options": [
              "4 kbit/s",
              "16 kbit/s",
              "8 kbit/s"
            ],
            "correct": 2,
            "explanation": "2 × 2.000 × log₂ 4 = 8.000 bit/s."
          },
          {
            "question": "Para aplicar Shannon con SNR de 20 dB, ¿qué valor entra como S/N?",
            "options": [
              "100",
              "20",
              "10"
            ],
            "correct": 0,
            "explanation": "S/N = 10^(20/10) = 100. En el logaritmo de Shannon se usa 1 + 100."
          }
        ]
      },
      {
        "slug": "eficiencia-espectral",
        "title": "Eficiencia espectral y energía por bit",
        "intro": "Dos enlaces pueden tener la misma SNR y tasas distintas. Relacionar potencia, energía por bit y ancho de banda permite comparar los dos casos con unidades compatibles.",
        "sourcePages": "26–35",
        "sections": [
          {
            "title": "Bits por segundo y por hertz",
            "body": "La eficiencia espectral de un enlace con tasa R es ηₛ = R/B, en (bit/s)/Hz. Si se evalúa el límite de Shannon, C/B = log₂(1 + S/N). Esta distinción permite comparar una velocidad de operación con el techo teórico del modelo."
          },
          {
            "title": "De la potencia a la energía",
            "body": "Cada bit dura Tᵦ = 1/R. Con potencia media de señal S, la energía media por bit es Eᵦ = S/R. Para ruido blanco con densidad N₀, N = N₀B usando la convención de la cátedra. Al reemplazar en S/N resulta Eᵦ/N₀ = (S/N) × B/R, con relaciones lineales."
          },
          {
            "title": "Conversiones",
            "body": "Para expresar Eᵦ/N₀ en dB usá 10 log₁₀(Eᵦ/N₀). También se puede obtener como SNR(dB) − 10 log₁₀(R/B) con unidades consistentes. Para pasar de una relación por unidad de banda a una relación por bit necesitás conocer la tasa."
          }
        ],
        "example": {
          "question": "Un enlace de 1 MHz transmite 2 Mbit/s y tiene S/N = 10 lineal. Calculá su eficiencia espectral y Eᵦ/N₀.",
          "answer": "R/B = 2 (bit/s)/Hz. Luego Eᵦ/N₀ = 10/2 = 5 en escala lineal, o 10 log₁₀(5) ≈ 6,99 dB. La capacidad de Shannon en estas condiciones sería 1 MHz × log₂(11) ≈ 3,46 Mbit/s."
        },
        "quiz": [
          {
            "question": "Una tasa de 6 Mbit/s ocupa 2 MHz. ¿Cuál es su eficiencia espectral?",
            "options": [
              "12 (bit/s)/Hz",
              "3 (bit/s)/Hz",
              "0,33 (bit/s)/Hz"
            ],
            "correct": 1,
            "explanation": "El cociente R/B es 6/2 = 3."
          },
          {
            "question": "Con S/N lineal de 12 y R/B = 4 (bit/s)/Hz, ¿cuál es Eᵦ/N₀ lineal?",
            "options": [
              "48",
              "16",
              "3"
            ],
            "correct": 2,
            "explanation": "Eᵦ/N₀ = (S/N)/(R/B) = 12/4 = 3."
          }
        ]
      }
    ]
  },
  {
    "number": 6,
    "title": "Errores en la transmisión de datos",
    "lessons": [
      {
        "slug": "errores-y-ber",
        "title": "Errores de bit y BER",
        "intro": "Dos enlaces pueden presentar la misma tasa de error y comportarse de manera distinta ante un código detector. Importan tanto la cantidad de bits alterados como su distribución.",
        "sourcePages": "2–15",
        "sections": [
          {
            "title": "Cuántos bits llegaron cambiados",
            "body": "La BER medida es el cociente entre bits recibidos con error y bits transmitidos durante la observación. Se expresa como fracción sin unidades. Para estimar cuántos errores se esperan, multiplicá la BER por la cantidad de bits que se envían."
          },
          {
            "title": "Errores aislados y ráfagas",
            "body": "Un cambio aislado puede afectar un único bit. Un impulso de ruido puede comprometer varios períodos consecutivos. Para un mismo impulso de duración t, al aumentar la tasa R aumentan los intervalos de bit expuestos, aproximadamente R × t. Los bits expuestos pueden llegar bien o mal."
          },
          {
            "title": "Para qué sirve la redundancia",
            "body": "ASCII y EBCDIC asignan combinaciones binarias a caracteres. Para proteger estos datos se agrega una regla verificable. Por ejemplo, un código de cuenta exacta exige un número fijo de unos por palabra. Un cambio de 0 a 1 junto con otro de 1 a 0 puede conservar esa cuenta y pasar inadvertido."
          }
        ],
        "example": {
          "question": "En una prueba se transmiten 8 millones de bits y se reciben 12 bits erróneos. ¿Cuál fue la BER?",
          "answer": "BER = 12 / 8 000 000 = 1,5 × 10⁻⁶. El cociente resume la prueba completa. Para saber si los errores formaron una ráfaga haría falta conocer sus posiciones."
        },
        "quiz": [
          {
            "question": "¿Cuántos bits quedan expuestos a un ruido de 2 ms sobre un enlace de 50 kb/s?",
            "options": [
              "25",
              "100",
              "100 000"
            ],
            "correct": 1,
            "explanation": "50 000 bit/s × 0,002 s = 100 intervalos de bit."
          },
          {
            "question": "En un código con exactamente tres unos, ¿qué alteración puede resultar indetectable?",
            "options": [
              "Un 1 pasa a 0",
              "Dos ceros pasan a uno",
              "Un 1 pasa a 0 y un 0 pasa a 1"
            ],
            "correct": 2,
            "explanation": "La palabra conserva el peso exigido. El control de cuenta por sí solo la acepta."
          }
        ]
      },
      {
        "slug": "paridad-y-crc",
        "title": "Paridad, VRC/LRC y CRC",
        "intro": "Antes de aceptar una trama, el receptor puede verificar una condición que el transmisor impuso sobre los datos. El tipo de condición determina qué errores quedan al descubierto.",
        "sourcePages": "17–30",
        "sections": [
          {
            "title": "Paridad por carácter y por bloque",
            "body": "Con paridad par, el transmisor elige un bit adicional para que la cantidad total de unos sea par. VRC aplica la regla a cada carácter y LRC a las columnas de un bloque. Al combinar ambos controles, un solo error deja una fila y una columna con paridad incorrecta. Cuatro cambios en las esquinas de un rectángulo pueden conservar todas las paridades."
          },
          {
            "title": "División de polinomios en binario",
            "body": "Para generar un CRC de r bits, escribí el generador de grado r y agregá r ceros al mensaje. Dividí en módulo 2 usando XOR, sin acarreo ni préstamo. Reemplazá los ceros por el resto de r bits. En este modelo, el receptor divide toda la palabra por el mismo generador. Un resto distinto de cero revela un error. Un resto cero también puede ocurrir si el patrón de error es múltiplo del generador."
          }
        ],
        "example": {
          "question": "El mensaje es 101 y el generador es 11. ¿Qué palabra se transmite y qué pasa si se invierte el último bit?",
          "answer": "El generador tiene grado 1. Al dividir 1010 por 11 en módulo 2 queda resto 0, por lo que se transmite 1010. Si llega 1011, la nueva división deja resto 1 y el receptor detecta el cambio."
        },
        "quiz": [
          {
            "question": "En paridad par, ¿qué bit se agrega a 10110?",
            "options": [
              "1",
              "0",
              "Depende de la velocidad"
            ],
            "correct": 0,
            "explanation": "Hay tres unos. Agregar 1 lleva el total a cuatro."
          },
          {
            "question": "El generador de un CRC es 10011. ¿Cuántos bits se reservan para el resto?",
            "options": [
              "5",
              "4",
              "3"
            ],
            "correct": 1,
            "explanation": "El bit de mayor grado corresponde a x⁴, así que el resto ocupa cuatro posiciones."
          }
        ]
      },
      {
        "slug": "arq-y-fec",
        "title": "Retransmisión ARQ y corrección FEC",
        "intro": "Si una trama llega dañada, la estrategia de recuperación depende de si hay un camino de retorno, de cuánto tarda y de qué información recibió el destino.",
        "sourcePages": "31–38",
        "sections": [
          {
            "title": "Parada y espera",
            "body": "El emisor envía una trama y conserva una copia mientras espera la confirmación (ACK). Una indicación de rechazo o un temporizador vencido lleva a retransmitir. Si se perdió el ACK, puede volver a llegar una trama correcta ya recibida. La numeración permite reconocer el duplicado."
          },
          {
            "title": "Ventanas y retransmisión selectiva",
            "body": "Una ventana permite adelantar varias tramas sin esperar cada ACK. En Go-Back-N se reenvía desde la primera trama pendiente que falló. En repetición selectiva, el receptor puede guardar las posteriores y pedir sólo la faltante. Esa memoria evita repetir tráfico correcto."
          },
          {
            "title": "Corrección en el destino",
            "body": "En FEC, los bits de redundancia permiten que el receptor reconstruya los datos hasta el límite del código. Es útil en difusión sin canal de retorno o cuando esperar una retransmisión implica mucha demora. El costo es transmitir redundancia incluso cuando los datos llegan intactos."
          }
        ],
        "example": {
          "question": "Se envían las tramas 1 a 4, la 2 se pierde y 3 y 4 llegan bien. ¿Qué se vuelve a enviar?",
          "answer": "Con Go-Back-N, se reenvían 2, 3 y 4 si ya habían salido y siguen pendientes. Con repetición selectiva, el receptor conserva 3 y 4 y alcanza con retransmitir la 2."
        },
        "quiz": [
          {
            "question": "Una transmisión de difusión tiene miles de receptores sin retorno. ¿Qué permite recuperar un error dentro de la capacidad del código?",
            "options": [
              "ARQ de parada y espera",
              "Un ACK acumulativo",
              "FEC"
            ],
            "correct": 2,
            "explanation": "FEC permite corregir en cada receptor usando redundancia que ya viajó con los datos."
          },
          {
            "question": "¿Qué aumenta directamente al ampliar una ventana ARQ?",
            "options": [
              "Las tramas que pueden estar en vuelo sin confirmar",
              "La distancia mínima del código",
              "Los bits por símbolo"
            ],
            "correct": 0,
            "explanation": "La ventana limita la cantidad de tramas pendientes de confirmación."
          }
        ]
      },
      {
        "slug": "distancia-y-codigo-hamming",
        "title": "Distancia y código de Hamming",
        "intro": "Para corregir un bit, el receptor necesita distinguir cada palabra válida de las palabras que están a una sola inversión de ella.",
        "sourcePages": "39–46",
        "sections": [
          {
            "title": "Distancia mínima",
            "body": "La distancia entre dos palabras de igual longitud es el número de posiciones en las que difieren. Buscá la mínima entre todos los pares válidos. Con distancia mínima d se garantizan la detección de hasta d − 1 errores en modo detección o la corrección de hasta ⌊(d − 1)/2⌋ en modo corrección."
          },
          {
            "title": "Bits de control y síndrome",
            "body": "Para k bits útiles, el Hamming de corrección simple necesita suficientes bits de paridad p para cumplir 2ᵖ ≥ k + p + 1. Reservá las posiciones 1, 2, 4, 8… para paridad. El control de la posición 2ʲ revisa todas las posiciones cuyo índice binario tiene un 1 en ese lugar. Si hay un único error, la suma de los índices de los controles fallidos señala el bit a invertir."
          }
        ],
        "example": {
          "question": "En un Hamming (7,4) con paridad par, fallan los controles de posiciones 1 y 4. ¿Qué bit corregís si hubo un único error?",
          "answer": "El control 2 pasó. En el orden 4, 2, 1, el síndrome es 101₂ = 5. Se invierte el bit de posición 5. El supuesto de un solo error es necesario para interpretar así el síndrome."
        },
        "quiz": [
          {
            "question": "¿Qué garantiza un código de distancia mínima 5 en modo corrección?",
            "options": [
              "Corregir cuatro errores",
              "Corregir dos errores",
              "Corregir cinco errores"
            ],
            "correct": 1,
            "explanation": "⌊(5 − 1) / 2⌋ = 2."
          },
          {
            "question": "¿Cuál es el mínimo de bits de paridad para proteger 8 bits útiles con Hamming de corrección simple?",
            "options": [
              "3",
              "5",
              "4"
            ],
            "correct": 2,
            "explanation": "Con tres controles, 8 < 8 + 3 + 1. Con cuatro, 16 ≥ 8 + 4 + 1."
          }
        ]
      }
    ]
  },
  {
    "number": 7,
    "title": "Técnicas de transmisión de la información",
    "lessons": [
      {
        "slug": "bits-simbolos-y-banda",
        "title": "Bits, símbolos y ancho de banda",
        "intro": "Un enlace puede enviar más de un bit por intervalo de señal. Para calcular su tasa, identificá el ritmo de símbolos y cuántos estados distingue el receptor.",
        "sourcePages": "3–18",
        "sections": [
          {
            "title": "Cuatro combinaciones de datos y señal",
            "body": "La fuente puede producir datos analógicos o digitales. La representación que viaja por el medio también puede ser analógica o digital. Una conversación digitalizada, un módem telefónico y un enlace de banda base corresponden a combinaciones distintas."
          },
          {
            "title": "De baudios a bits por segundo",
            "body": "Si cada símbolo representa un grupo fijo y M = 2ᵏ, cada símbolo transporta k = log₂ M bits. Con un período Tₛ en segundos, el ritmo de símbolo es Rₛ = 1/Tₛ y la tasa binaria bruta es Rᵦ = Rₛ × k. El rendimiento útil puede bajar por los bits de control o sincronización."
          },
          {
            "title": "Ancho de banda",
            "body": "En el dominio de las frecuencias, una banda entre f₁ y f₂ tiene ancho f₂ − f₁ en Hz. Para señales con componentes débiles muy alejadas interesa la banda efectiva que concentra la potencia relevante. En redes también se habla de «ancho de banda» al indicar la capacidad en bit/s. La unidad permite distinguir los dos usos."
          }
        ],
        "example": {
          "question": "Un sistema de ocho símbolos trabaja a 2 400 baudios. ¿Cuánto dura cada símbolo y qué tasa binaria bruta produce?",
          "answer": "Cada símbolo dura 1/2 400 s ≈ 417 µs. Ocho estados representan 3 bits, de modo que Rᵦ = 2 400 × 3 = 7 200 bit/s."
        },
        "quiz": [
          {
            "question": "Un canal ocupa de 500 Hz a 3 500 Hz. ¿Qué ancho ocupa?",
            "options": [
              "4 000 Hz",
              "3 000 Hz",
              "7 000 Hz"
            ],
            "correct": 1,
            "explanation": "Se resta el extremo inferior al superior."
          },
          {
            "question": "A igual tasa de símbolos, ¿qué cambio duplica los bits por símbolo?",
            "options": [
              "Pasar de 4 a 16 estados",
              "Pasar de 4 a 8 estados",
              "Reducir el período de símbolo a la mitad"
            ],
            "correct": 0,
            "explanation": "Cuatro estados representan 2 bits y dieciséis representan 4."
          }
        ]
      },
      {
        "slug": "serie-sincronismo-duplex",
        "title": "Serie, sincronismo y sentido de transmisión",
        "intro": "Al describir un enlace conviene distinguir cómo se colocan los bits en los conductores, cómo se reconoce su posición en el tiempo y en qué sentidos se puede transmitir.",
        "sourcePages": "19–38",
        "sections": [
          {
            "title": "Serie y paralelo",
            "body": "En paralelo, varias líneas transportan bits del mismo grupo en el mismo ciclo. En serie los bits se suceden en el tiempo. En ambos casos el receptor debe muestrear en un instante válido. Una pequeña diferencia entre relojes se acumula si se prolonga el intervalo sin resincronización."
          },
          {
            "title": "Delimitación de caracteres y tramas",
            "body": "En transmisión asíncrona, un bit de inicio marca cada carácter y uno o más bits de parada permiten separarlo del siguiente. En síncrona, los caracteres pueden viajar consecutivamente dentro de una trama. Los protocolos orientados al bit pueden delimitar la trama con una bandera y aplicar reglas de transparencia para que los datos no se confundan con el delimitador."
          },
          {
            "title": "Simplex, semidúplex y dúplex completo",
            "body": "Simplex admite un sentido, como la radiodifusión hacia el oyente. Semidúplex admite ambos por turnos, como un handy. Dúplex completo admite ambos simultáneamente. Esta clasificación es independiente de la distinción entre serie y paralelo."
          }
        ],
        "example": {
          "question": "Una interfaz asíncrona usa 1 bit de inicio, 8 de datos y 1 de parada. A 9 600 bit/s, ¿cuántos bytes útiles por segundo entran en un envío continuo?",
          "answer": "Cada carácter ocupa 10 intervalos de bit. Entran 9 600 / 10 = 960 caracteres de ocho bits por segundo. La fracción útil es 8/10 = 80 %, suponiendo que no haya pausas ni paridad adicional."
        },
        "quiz": [
          {
            "question": "Una radio permite responder al soltar el botón de transmisión. ¿Qué modo usa?",
            "options": [
              "Simplex",
              "Dúplex completo",
              "Semidúplex"
            ],
            "correct": 2,
            "explanation": "Ambos extremos transmiten, pero deben turnarse."
          },
          {
            "question": "¿Qué recurso se asocia a una UART asíncrona?",
            "options": [
              "Una longitud de onda por carácter",
              "Un bit de inicio por carácter",
              "Una ranura fija en una trama E1"
            ],
            "correct": 1,
            "explanation": "La transición de inicio permite que el receptor vuelva a alinear su muestreo para ese carácter."
          }
        ]
      },
      {
        "slug": "nrz-rz-manchester",
        "title": "NRZ, RZ y Manchester",
        "intro": "Para dibujar una señal de línea, marcá primero los límites de bit. Luego indicá qué significan los niveles y las transiciones según la convención usada.",
        "sourcePages": "39–54",
        "sections": [
          {
            "title": "Codificación por nivel o por inversión",
            "body": "En NRZ-L cada valor de bit tiene un nivel asignado, que se conserva durante su intervalo. En NRZ-I, según la convención del apunte, un 1 invierte el nivel al comienzo y un 0 lo conserva. Para reconstruir el dibujo hay que conocer el nivel anterior al primer bit."
          },
          {
            "title": "Transición y recuperación de reloj",
            "body": "RZ polar representa el bit con un pulso y vuelve a cero dentro del intervalo. Manchester cambia de nivel en la mitad de cada bit y la dirección de ese cambio codifica el dato según la convención elegida. En Manchester diferencial, la transición central sirve de reloj y se interpreta la presencia o ausencia de transición inicial. Más transiciones facilitan el sincronismo y suelen requerir más banda."
          }
        ],
        "example": {
          "question": "Dibujá los niveles de NRZ-I para 10110 si el nivel previo es bajo y cada 1 invierte.",
          "answer": "Primer 1, sube. El 0 mantiene alto. El siguiente 1 baja y el otro 1 sube. El último 0 mantiene el nivel. La secuencia de niveles por intervalo es alto, alto, bajo, alto, alto."
        },
        "quiz": [
          {
            "question": "¿Qué permanece garantizado en Manchester con una secuencia de ceros?",
            "options": [
              "Una transición en el centro de cada bit",
              "Un nivel constante en todo el mensaje",
              "Una inversión sólo al inicio de los unos"
            ],
            "correct": 0,
            "explanation": "El cambio central está presente en todos los bits y permite recuperar el reloj."
          },
          {
            "question": "Para dibujar NRZ-I, además de la secuencia y la regla de inversión, ¿qué dato hace falta?",
            "options": [
              "La dirección MAC de destino",
              "El nivel inmediatamente anterior",
              "La longitud de una trama Ethernet"
            ],
            "correct": 1,
            "explanation": "La codificación es diferencial y el primer nivel depende del estado previo."
          }
        ]
      },
      {
        "slug": "ami-b8zs-hdb3",
        "title": "AMI y sustitución de ceros",
        "intro": "Los códigos bipolares conservan un registro de la polaridad de la última marca. Las sustituciones ayudan a que el receptor siga el reloj durante las cadenas largas de ceros.",
        "sourcePages": "55–66",
        "sections": [
          {
            "title": "Alternancia de marcas",
            "body": "En AMI, 0 se representa con nivel cero y los unos se envían con pulsos alternados positivos y negativos. Una sucesión larga de unos conserva transiciones, mientras que muchos ceros seguidos dejan la línea sin cambios. Dos marcas sucesivas de la misma polaridad constituyen una violación de la regla AMI."
          },
          {
            "title": "Violaciones deliberadas",
            "body": "B8ZS reemplaza ocho ceros por 000VB0VB. HDB3 reemplaza cuatro ceros por 000V cuando hubo una cantidad impar de marcas desde la última sustitución, o por B00V cuando fue par. B respeta la alternancia y V la viola. El receptor reconoce el patrón y restaura los ceros originales."
          }
        ],
        "example": {
          "question": "En HDB3 llegaron cuatro ceros después de una cantidad impar de marcas. La última marca fue positiva. ¿Qué se transmite en esos cuatro intervalos?",
          "answer": "Corresponde 000V. Los tres primeros intervalos quedan en cero y el último lleva un pulso positivo que repite el signo de la marca anterior. El receptor reconoce la violación y reconstruye cuatro ceros."
        },
        "quiz": [
          {
            "question": "En AMI, si el primer 1 es positivo, ¿cómo se codifica 1011?",
            "options": [
              "+ 0 + −",
              "+ 0 − +",
              "0 + 0 −"
            ],
            "correct": 1,
            "explanation": "Las tres marcas alternan +, −, +. El cero no cambia el signo pendiente."
          },
          {
            "question": "¿Qué criterio decide entre 000V y B00V en HDB3?",
            "options": [
              "El color del conductor",
              "El total de bits del mensaje",
              "La paridad del número de marcas desde la sustitución anterior"
            ],
            "correct": 2,
            "explanation": "HDB3 usa ese conteo para elegir la sustitución y controlar el balance de polaridades."
          }
        ]
      }
    ]
  },
  {
    "number": 8,
    "title": "Modulación y multiplexación de señales",
    "lessons": [
      {
        "slug": "portadora-ask-fsk-psk",
        "title": "Portadora, ASK, FSK y PSK",
        "intro": "Para identificar la modulación en un oscilograma, compará dos intervalos de símbolo. Mirá si cambian la altura de los ciclos, su separación o su posición respecto de una referencia.",
        "sourcePages": "5–26",
        "sections": [
          {
            "title": "De la moduladora a la portadora",
            "body": "La moduladora aporta la información. La portadora permite colocarla en la banda que transmite el medio o recibe la antena. En modulación analógica, AM varía la amplitud, FM la frecuencia instantánea y PM la fase según una señal continua. La demodulación recupera la información a partir de esas variaciones."
          },
          {
            "title": "Conmutación entre estados",
            "body": "Con datos digitales se eligen estados discretos. ASK conmuta amplitudes y OOK usa amplitud cero para uno de los estados. FSK conmuta frecuencias. BPSK representa dos estados de fase separados 180°. Una perturbación de amplitud dificulta particularmente la decisión en ASK."
          }
        ],
        "example": {
          "question": "Durante todos los intervalos se mantiene la amplitud. Para un 0 se cuentan cuatro ciclos y para un 1 se cuentan seis en el mismo tiempo. ¿Cómo se codificó el dato?",
          "answer": "Se usó FSK. Al variar el número de ciclos dentro de una duración fija se modifica la frecuencia. En BPSK se buscaría un cambio de fase respecto de la referencia."
        },
        "quiz": [
          {
            "question": "Una portadora aparece para el 1 y desaparece para el 0. ¿Qué esquema es?",
            "options": [
              "BPSK",
              "OOK",
              "PWM"
            ],
            "correct": 1,
            "explanation": "OOK es una variante de ASK con dos amplitudes, una de ellas nula."
          },
          {
            "question": "Dos símbolos ocupan el mismo tiempo y tienen igual amplitud y frecuencia, pero fases opuestas. ¿Qué esquema encaja?",
            "options": [
              "BPSK",
              "FSK",
              "PAM unipolar"
            ],
            "correct": 0,
            "explanation": "La diferencia de fase de π radianes representa los dos estados."
          }
        ]
      },
      {
        "slug": "constelaciones-qam",
        "title": "QPSK, QAM y constelaciones",
        "intro": "Una constelación representa los símbolos en el plano de las componentes en fase (I) y en cuadratura (Q). La cantidad de puntos determina cuántos bits pueden agruparse por símbolo.",
        "sourcePages": "27–45",
        "sections": [
          {
            "title": "Interpretar un diagrama de estados",
            "body": "La distancia de un punto al origen representa amplitud y su ángulo representa fase. QPSK tiene cuatro fases con una misma amplitud. En QAM se combinan las dos componentes y aparecen puntos con distintas fases y amplitudes. Para encontrar M contá los puntos realmente usados."
          },
          {
            "title": "Orden de modulación y ruido",
            "body": "A ritmo Rₛ, una constelación de M = 2ᵏ puntos entrega Rₛ × k bit/s brutos. Si aumenta M a potencia media fija, los puntos suelen quedar más cerca entre sí y el ruido puede hacer que el receptor elija un vecino. Un equipo adaptativo puede bajar el orden cuando cae la relación señal/ruido."
          }
        ],
        "example": {
          "question": "Un módem envía símbolos cada 0,5 ms. ¿Qué cambia al pasar de QPSK a 64-QAM a ese mismo ritmo?",
          "answer": "Rₛ = 1/0,0005 s = 2 000 baudios. QPSK lleva 2 bits por símbolo y entrega 4 000 bit/s. 64-QAM lleva 6 y entrega 12 000 bit/s. El receptor debe distinguir más puntos en cada decisión."
        },
        "quiz": [
          {
            "question": "Una constelación transmite 5 bits por símbolo. ¿Cuántos puntos usa?",
            "options": [
              "10",
              "25",
              "32"
            ],
            "correct": 2,
            "explanation": "2⁵ = 32 combinaciones diferentes."
          },
          {
            "question": "¿Qué representa el ángulo de un punto en el plano I/Q?",
            "options": [
              "La fase del símbolo",
              "La duración de la trama",
              "El ruido térmico"
            ],
            "correct": 0,
            "explanation": "El ángulo se mide respecto del eje de referencia de la portadora."
          }
        ]
      },
      {
        "slug": "pulsos-y-pcm",
        "title": "PAM, PWM, PPM y digitalización PCM",
        "intro": "Tomar muestras fija cuándo se observa una señal. Para representarla con bits hay que decidir también qué valores de amplitud se admiten y cómo se codifican.",
        "sourcePages": "47–78",
        "sections": [
          {
            "title": "Qué parte del pulso lleva la muestra",
            "body": "En PAM varía la amplitud, en PWM (o PDM) varía el ancho y en PPM varía la posición dentro de una referencia temporal. Para una señal de banda base limitada a B Hz, la frecuencia de muestreo ideal debe alcanzar como mínimo 2B. En un sistema real se deja margen para el filtro antialias."
          },
          {
            "title": "De muestras a palabras binarias",
            "body": "PCM toma la muestra, aproxima su amplitud a un nivel y codifica el índice de ese nivel. Con n bits hay 2ⁿ niveles. Para un canal sin sobrecarga, Rᵦ = fₛ × n. Si la cuantificación es uniforme y abarca un rango fijo, añadir un bit duplica los niveles y aproximadamente reduce a la mitad el paso."
          },
          {
            "title": "Señales de baja amplitud",
            "body": "Con paso uniforme, el error absoluto de redondeo puede ser pequeño y a la vez representar una fracción grande de una señal débil. La cuantificación no uniforme y la compansión, como las leyes A y µ, dan más resolución a las amplitudes bajas."
          }
        ],
        "example": {
          "question": "Querés digitalizar un canal de voz de banda limitada a 3,4 kHz con 8 000 muestras/s y 256 niveles. ¿Alcanza el muestreo y cuál es la tasa?",
          "answer": "El mínimo ideal es 6,8 kHz. La frecuencia elegida lo supera. Como 256 = 2⁸, se necesitan 8 bits/muestra y la tasa es 8 000 × 8 = 64 000 bit/s por canal."
        },
        "quiz": [
          {
            "question": "La amplitud y el ancho de los pulsos son fijos, pero cambia el instante de aparición. ¿Qué modulación se observa?",
            "options": [
              "PAM",
              "PPM",
              "PWM"
            ],
            "correct": 1,
            "explanation": "En PPM la posición temporal representa el valor de la muestra."
          },
          {
            "question": "Se mantienen 8 000 muestras/s y se pasa de 8 a 10 bits por muestra. ¿Cuál es la nueva tasa de un canal?",
            "options": [
              "64 kb/s",
              "800 kb/s",
              "80 kb/s"
            ],
            "correct": 2,
            "explanation": "La tasa es 8 000 × 10 = 80 000 bit/s."
          }
        ]
      },
      {
        "slug": "fdm-tdm-wdm",
        "title": "FDM, TDM y WDM",
        "intro": "Varios canales pueden viajar por un mismo enlace si el receptor tiene un criterio para separarlos. En FDM los distingue por frecuencia, en TDM por tiempo y en WDM por longitud de onda.",
        "sourcePages": "79–104 y 118–126",
        "sections": [
          {
            "title": "División por frecuencia y por longitud de onda",
            "body": "En FDM cada canal ocupa una banda diferente. Para presupuestar espectro, sumá las bandas útiles y las guardas entre vecinos. En WDM, un multiplexor óptico combina señales de diferentes longitudes de onda en una fibra y el demultiplexor las separa. DWDM aproxima más las portadoras ópticas que CWDM."
          },
          {
            "title": "Ranuras fijas y demanda variable",
            "body": "TDM síncrona reserva una posición por fuente en cada trama, incluso si no tiene datos para ese turno. La tasa de salida se obtiene con bits por trama × tramas por segundo, incluyendo sincronismo. En TDM estadística, las ranuras se asignan a entradas activas. Se aprovechan los silencios a costa de identificar la procedencia y gestionar las esperas."
          }
        ],
        "example": {
          "question": "Un multiplexor toma 2 bits de cada una de cuatro entradas de 10 kb/s y agrega un bit de sincronismo por trama. ¿Qué tasa necesita la salida?",
          "answer": "Cada entrada aporta 2 bits por trama. Para transportar sus 10 000 bit/s hacen falta 5 000 tramas/s. Cada trama lleva 4 × 2 + 1 = 9 bits, así que la salida necesita 45 000 bit/s."
        },
        "quiz": [
          {
            "question": "Tres bandas útiles de 4 kHz se separan por guardas de 1 kHz entre vecinas. ¿Qué ancho total ocupan?",
            "options": [
              "14 kHz",
              "15 kHz",
              "12 kHz"
            ],
            "correct": 0,
            "explanation": "Hay tres bandas y dos espacios intermedios, por lo que 3 × 4 + 2 × 1 = 14 kHz."
          },
          {
            "question": "¿Qué dato identifica un canal de una trama TDM síncrona una vez logrado el sincronismo?",
            "options": [
              "La potencia de la antena",
              "La posición de su ranura",
              "La longitud de onda de cada bit"
            ],
            "correct": 1,
            "explanation": "El orden prefijado de ranuras permite al demultiplexor entregar la información al destino adecuado."
          }
        ]
      },
      {
        "slug": "pdh-sdh",
        "title": "Jerarquías digitales PDH y SDH",
        "intro": "El canal telefónico PCM de 64 kb/s sirve como unidad para entender las tramas E1 y T1. El tiempo de trama conecta las tasas que parecen distintas a primera vista.",
        "sourcePages": "105–117",
        "sections": [
          {
            "title": "Calcular E1 y T1",
            "body": "Un E1 transporta 32 ranuras de 8 bits en 125 µs. En la configuración telefónica clásica con señalización asociada hay 30 canales de voz y dos ranuras destinadas a alineación y señalización. Un T1 transporta 24 palabras de 8 bits más un bit de alineación por trama. Ambos envían 8 000 tramas/s."
          },
          {
            "title": "Tributarios y referencia de reloj",
            "body": "PDH agrupa flujos de reloj casi iguales mediante niveles de multiplexación y mecanismos de justificación. SDH organiza tributarios dentro de contenedores y utiliza una referencia síncrona. En STM-1 la trama tiene 9 × 270 bytes y se repite cada 125 µs. Parte de la trama cumple funciones de transporte y gestión."
          }
        ],
        "example": {
          "question": "¿Cómo obtenés las tasas de un T1 y un STM-1 sin memorizarlas?",
          "answer": "T1 lleva 24 × 8 + 1 = 193 bits por trama. A 8 000 tramas/s entrega 1,544 Mb/s. STM-1 lleva 9 × 270 × 8 = 19 440 bits por trama. Al mismo ritmo de trama entrega 155,52 Mb/s."
        },
        "quiz": [
          {
            "question": "¿Cuál es la tasa total de E1?",
            "options": [
              "1,920 Mb/s",
              "1,544 Mb/s",
              "2,048 Mb/s"
            ],
            "correct": 2,
            "explanation": "32 ranuras × 8 bits × 8 000 tramas/s = 2 048 000 bit/s. 1,920 Mb/s corresponde a los 30 canales de voz."
          },
          {
            "question": "¿Qué duración corresponde a 8 000 tramas por segundo?",
            "options": [
              "125 µs",
              "8 µs",
              "125 ms"
            ],
            "correct": 0,
            "explanation": "Un segundo dividido por 8 000 equivale a 0,000125 s."
          }
        ]
      }
    ]
  },
  {
    "number": 9,
    "title": "Equipos de comunicación de datos",
    "lessons": [
      {
        "slug": "modem-y-banda-vocal",
        "title": "El módem de banda vocal",
        "intro": "Un módem permite que equipos digitales intercambien datos por un circuito diseñado para voz. La banda del canal y la relación señal/ruido condicionan qué símbolos puede distinguir el receptor.",
        "sourcePages": "2–19",
        "sections": [
          {
            "title": "Modulación en los extremos",
            "body": "El equipo terminal entrega bits al módem. El modulador selecciona estados de una portadora compatibles con el canal telefónico y el demodulador identifica los estados recibidos para recuperar los datos. Las recomendaciones de la serie V de la UIT-T especifican modos de funcionamiento para que los extremos puedan interoperar."
          },
          {
            "title": "Limitación del canal",
            "body": "La telefonía convencional deja pasar aproximadamente la banda vocal. ASK, FSK, PSK o QAM emplean ese espacio de maneras distintas. Un símbolo con más estados puede representar más bits sin acelerar el reloj, pero necesita una señal suficientemente limpia. La modalidad descendente de los módems de 56k aprovecha una conexión digital del proveedor a la red telefónica."
          }
        ],
        "example": {
          "question": "Dos módems negocian 2 400 símbolos/s y cuatro bits por símbolo. ¿Qué tasa binaria bruta ofrece el enlace?",
          "answer": "Cada símbolo elige entre 16 estados. Rᵦ = 2 400 × 4 = 9 600 bit/s. Para obtener la tasa útil de datos también habría que considerar el protocolo usado."
        },
        "quiz": [
          {
            "question": "¿Qué hace el demodulador del extremo receptor?",
            "options": [
              "Asigna una dirección IP a cada tono",
              "Recupera los símbolos a partir de la señal recibida",
              "Suma todas las longitudes de onda"
            ],
            "correct": 1,
            "explanation": "La señal de línea debe volver a convertirse en decisiones de símbolos que representan datos."
          },
          {
            "question": "¿Qué permite subir la tasa a igual ritmo de símbolos si el canal lo tolera?",
            "options": [
              "Reducir el número de estados posibles",
              "Agregar únicamente bits de parada",
              "Representar más bits por símbolo"
            ],
            "correct": 2,
            "explanation": "Una constelación con más estados distinguibles contiene más información por símbolo."
          }
        ]
      },
      {
        "slug": "adsl-dmt-dslam",
        "title": "ADSL, DMT y DSLAM",
        "intro": "En un acceso ADSL conviven voz, subida y bajada sobre el par de cobre. Seguí el recorrido desde el teléfono y el módem hasta el equipo de la central.",
        "sourcePages": "18–47",
        "sections": [
          {
            "title": "Qué separa el splitter",
            "body": "La telefonía utiliza la parte baja del espectro. ADSL emplea bandas superiores para datos y dedica más capacidad a la bajada. Un splitter separa la rama de voz de la rama de datos. La unidad del abonado es la ATU-R y la de la central es la ATU-C. En la central el DSLAM concentra las líneas de múltiples abonados hacia la red de datos."
          },
          {
            "title": "Multitono discreto",
            "body": "DMT divide la banda disponible en subportadoras. Cada tono usa una constelación cuya carga de bits depende de la relación señal/ruido en esa frecuencia. Una interferencia localizada puede reducir la carga o inhabilitar algunos tonos. Para estimar la tasa bruta, sumá los bits aportados por los tonos activos en un símbolo DMT y multiplicá por la tasa de esos símbolos."
          }
        ],
        "example": {
          "question": "Cuatro subportadoras aportan 2, 4, 0 y 6 bits por símbolo DMT. Si se envían 4 000 símbolos DMT por segundo, ¿cuál es la tasa bruta?",
          "answer": "Cada símbolo conjunto entrega 2 + 4 + 0 + 6 = 12 bits. La tasa es 12 × 4 000 = 48 000 bit/s antes de sobrecargas. El tercer tono se conserva sin datos en este ejemplo."
        },
        "quiz": [
          {
            "question": "¿Qué equipo concentra múltiples accesos DSL en la central?",
            "options": [
              "El DSLAM",
              "El splitter de cada teléfono",
              "El punto de acceso Wi-Fi"
            ],
            "correct": 0,
            "explanation": "El DSLAM reúne las terminaciones DSL y conecta el tráfico con la red de agregación."
          },
          {
            "question": "Si aumenta el ruido sólo en algunas frecuencias, ¿qué cambio permite DMT?",
            "options": [
              "Sustituir todos los tonos por un canal de voz",
              "Reducir los bits de los tonos afectados",
              "Duplicar por defecto los bits de todos los tonos"
            ],
            "correct": 1,
            "explanation": "La carga se ajusta por subportadora según las condiciones del enlace en esa frecuencia."
          }
        ]
      },
      {
        "slug": "acceso-cobre-fibra-pon",
        "title": "xDSL, FTTx y redes PON",
        "intro": "La sigla de acceso indica hasta dónde llega la fibra y qué medio cubre el último tramo. Al dibujar el recorrido, señalá en qué punto cambia el medio y qué dispositivos necesitan energía.",
        "sourcePages": "43–58",
        "sections": [
          {
            "title": "Distancia de cobre",
            "body": "ADSL, ADSL2+ y VDSL son tecnologías de la familia xDSL. La atenuación del par crece con la distancia y limita las tasas posibles. Acercar la fibra hasta una caja en la calle o hasta el edificio permite acortar el tramo de cobre y usar VDSL sobre ese último segmento. Algunas variantes DSL ofrecen servicios simétricos."
          },
          {
            "title": "Hasta dónde llega la fibra",
            "body": "FTTN significa fibra hasta el nodo, FTTC hasta la acera o gabinete cercano, FTTB hasta el edificio y FTTH hasta el hogar. HFC combina fibra y coaxial en el acceso. El nombre del tendido identifica los medios y su extensión, pero por sí solo no determina la velocidad contratada."
          },
          {
            "title": "Armar el esquema PON",
            "body": "En la central se ubica la OLT. Una red de distribución óptica la conecta a un divisor pasivo, que reparte la señal entre ramas. Las ONU u ONT terminan los enlaces en el extremo de los usuarios. La planta entre OLT y terminales es pasiva. La potencia óptica disponible debe cubrir la pérdida de fibra, conectores y división."
          }
        ],
        "example": {
          "question": "Llega una fibra al subsuelo de un edificio y cada departamento conserva un enlace VDSL2 de cobre. ¿Es FTTH? ¿Cómo se nombra el acceso?",
          "answer": "Es FTTB con VDSL2 en el tramo final. Para hablar de FTTH, la fibra tendría que llegar hasta el hogar del abonado. En un esquema del caso se marca el cambio de medio en el subsuelo."
        },
        "quiz": [
          {
            "question": "¿Qué elemento se ubica en la red de distribución pasiva de una PON?",
            "options": [
              "Un módem de banda vocal por ramal",
              "Un enrutador con batería por vivienda",
              "Un divisor óptico"
            ],
            "correct": 2,
            "explanation": "El divisor reparte potencia entre ramales sin alimentación eléctrica."
          },
          {
            "question": "Al trasladar el equipo VDSL desde una central distante hasta el gabinete de la cuadra, ¿qué cambia favorablemente?",
            "options": [
              "Se acorta el tramo de cobre",
              "La voz deja de usar banda",
              "Se eliminan todas las pérdidas ópticas"
            ],
            "correct": 0,
            "explanation": "Un bucle más corto tiende a atenuar menos las frecuencias que se usan para datos."
          }
        ]
      }
    ]
  },
  {
    "number": 10,
    "title": "Capa física de redes de datos",
    "lessons": [
      {
        "slug": "ieee-802-y-ethernet",
        "title": "IEEE 802 y Ethernet",
        "intro": "Para seguir un dato desde una placa de red hasta el medio, separá las reglas de la trama de las propiedades físicas de la señal que la transporta.",
        "sourcePages": "1–14",
        "sections": [
          {
            "title": "PHY, MAC y LLC",
            "body": "La capa física especifica cuestiones como medio, señalización e interfaz de transmisión. En el modelo IEEE 802, la capa de enlace incluye la subcapa MAC, que trata direcciones físicas y acceso al medio, y LLC, de control de enlace lógico. Una interfaz de red implementa funciones de enlace y de conexión física."
          },
          {
            "title": "Qué significa el nombre Ethernet",
            "body": "En 100BASE-T, 100 indica 100 Mb/s, BASE indica banda base y T indica par trenzado. Ethernet también tiene variantes ópticas. Entre edificios, la fibra evita una continuidad eléctrica y ofrece inmunidad a interferencias electromagnéticas. El alcance depende de la variante y del presupuesto óptico."
          },
          {
            "title": "Qué viaja en la trama",
            "body": "Una trama Ethernet clásica sin etiqueta incluye direcciones MAC de origen y destino, un campo de longitud o tipo según el formato, datos, relleno si hace falta y un FCS de cuatro bytes. El rango de 64 a 1 518 bytes se cuenta desde la dirección destino hasta el FCS, sin el preámbulo."
          }
        ],
        "example": {
          "question": "Una captura muestra dos direcciones de 48 bits y al final una verificación de 32 bits. ¿Cuántos bytes ocupan juntas esas tres piezas?",
          "answer": "Cada dirección usa 48/8 = 6 bytes y el FCS usa 32/8 = 4 bytes. En total ocupan 6 + 6 + 4 = 16 bytes. Todavía faltan los otros campos para calcular la longitud de la trama."
        },
        "quiz": [
          {
            "question": "¿Qué subcapa se ocupa del acceso al medio en IEEE 802?",
            "options": [
              "LLC",
              "MAC",
              "Aplicación"
            ],
            "correct": 1,
            "explanation": "MAC significa control de acceso al medio y también se relaciona con las direcciones físicas."
          },
          {
            "question": "En 100BASE-T, ¿qué indica T?",
            "options": [
              "Par trenzado",
              "Una trama de 100 bytes",
              "Multiplexación por tiempo"
            ],
            "correct": 0,
            "explanation": "El sufijo identifica el medio de cobre de pares trenzados."
          }
        ]
      },
      {
        "slug": "ethernet-codificacion-fisica",
        "title": "Codificaciones físicas de Ethernet",
        "intro": "Dos variantes Ethernet pueden ofrecer la misma tasa útil al nivel MAC y usar distinta señalización física. Leé el nombre del medio antes de elegir cómo dibujar la señal.",
        "sourcePages": "15–22",
        "sections": [
          {
            "title": "Manchester y codificación por bloques",
            "body": "La unidad ilustra Manchester en Ethernet de 10 Mb/s. En Fast Ethernet, 100BASE-TX y 100BASE-FX aplican 4B/5B. Cada grupo de cuatro bits de datos se convierte en una palabra de cinco. El repertorio de palabras facilita obtener las transiciones que necesita el receptor."
          },
          {
            "title": "Del bloque al medio",
            "body": "Después del mapeo 4B/5B, 100BASE-TX usa MLT-3 sobre cobre, con tres niveles, y 100BASE-FX usa NRZI en fibra. En variantes ópticas de mayor velocidad aparecen otros esquemas, por ejemplo 64B/66B para 10GBASE-SR. El factor de expansión depende de los bits transmitidos por cada bloque útil."
          }
        ],
        "example": {
          "question": "Una variante transmite 100 Mb/s con codificación 4B/5B. ¿Cuál es el ritmo binario después de esa etapa?",
          "answer": "Por cada 4 bits de entrada salen 5. El flujo codificado es de 100 × 5/4 = 125 Mb/s. La tasa indicada aquí corresponde a bits del código antes de considerar la forma física de los pulsos."
        },
        "quiz": [
          {
            "question": "Dos variantes Fast Ethernet usan 4B/5B. ¿Cuál emplea MLT-3 en el cobre?",
            "options": [
              "100BASE-FX",
              "10BASE-T",
              "100BASE-TX"
            ],
            "correct": 2,
            "explanation": "100BASE-TX lleva el flujo codificado por pares de cobre mediante MLT-3."
          },
          {
            "question": "Sin contar otras sobrecargas, ¿qué fracción de un flujo 64B/66B corresponde a bits de entrada?",
            "options": [
              "66/64",
              "64/66",
              "2/64"
            ],
            "correct": 1,
            "explanation": "Por cada 66 bits emitidos se transportan 64 de entrada."
          }
        ]
      },
      {
        "slug": "alcance-redes-inalambricas",
        "title": "WPAN, WLAN, WMAN y acceso fijo inalámbrico",
        "intro": "Un auricular, el Wi-Fi del aula y la conexión de un barrio pueden usar radio para fines diferentes. Clasificá cada tramo por los extremos que conecta y su alcance previsto.",
        "sourcePages": "23–35 y 50–55",
        "sections": [
          {
            "title": "Cuatro escalas",
            "body": "Una WPAN conecta dispositivos próximos a una persona, como teléfono y auricular. Una WLAN, como IEEE 802.11, conecta equipos de un entorno local. Una WMAN cubre un ámbito metropolitano, como en el ejemplo WiMAX de IEEE 802.16. Las redes móviles de amplia cobertura se clasifican como WWAN. Las distancias dibujadas en los esquemas son orientativas."
          },
          {
            "title": "Punto de acceso, router y CPE",
            "body": "En una WLAN de infraestructura, el punto de acceso enlaza estaciones Wi-Fi con la red de distribución. El router dirige tráfico entre redes. Un equipo doméstico puede reunir ambas funciones. En acceso fijo inalámbrico (FWA), una estación base entrega conectividad al equipo del abonado (CPE), que luego puede distribuirla por Ethernet o Wi-Fi."
          },
          {
            "title": "Elegir un enlace",
            "body": "El medio inalámbrico facilita movilidad y evita tender cable hasta cada equipo. Comparte espectro, sufre interferencias y se ve afectado por obstáculos. Al comparar opciones, además del alcance importan el rendimiento requerido, el consumo de los terminales y las condiciones del lugar."
          }
        ],
        "example": {
          "question": "Una estación base da Internet por radio a una casa. Adentro, una notebook usa Wi-Fi y unos auriculares usan Bluetooth. ¿Qué tramos identificás?",
          "answer": "La estación base y el CPE forman el acceso fijo inalámbrico. La notebook y el punto de acceso integran la WLAN doméstica. Los auriculares y su dispositivo forman un enlace personal WPAN."
        },
        "quiz": [
          {
            "question": "¿Qué equipo une estaciones Wi-Fi de un aula con la red Ethernet de la facultad en la misma LAN?",
            "options": [
              "Punto de acceso",
              "Divisor PON",
              "Modulador de banda vocal"
            ],
            "correct": 0,
            "explanation": "El punto de acceso puede funcionar como puente entre la WLAN y la distribución cableada."
          },
          {
            "question": "¿Qué tecnología se asocia en el apunte a la escala metropolitana IEEE 802.16?",
            "options": [
              "Bluetooth",
              "Wi-Fi",
              "WiMAX"
            ],
            "correct": 2,
            "explanation": "IEEE 802.16 se estudia como acceso inalámbrico de banda ancha de ámbito metropolitano."
          }
        ]
      },
      {
        "slug": "wifi-espectro-y-mimo",
        "title": "Wi-Fi, espectro ensanchado, OFDM y MIMO",
        "intro": "Los esquemas de la cátedra muestran varias maneras de aprovechar el aire. Algunas cambian cómo se reparte la energía en frecuencia y otras aprovechan antenas o asignan recursos a distintas estaciones.",
        "sourcePages": "33–49",
        "sections": [
          {
            "title": "FHSS y DSSS",
            "body": "Con FHSS, transmisor y receptor siguen una secuencia coordinada de saltos de frecuencia. En DSSS, cada bit se combina con una secuencia más rápida de chips que ensancha el espectro, y el receptor utiliza el código para recuperar la señal. Son dos formas de espectro ensanchado."
          },
          {
            "title": "OFDM y recursos multiusuario",
            "body": "OFDM envía información en paralelo por subportadoras ortogonales. Sus espectros pueden superponerse, pero la ortogonalidad permite separarlos en recepción con sincronización adecuada. OFDMA asigna grupos de subportadoras a usuarios distintos dentro de una misma oportunidad de transmisión."
          },
          {
            "title": "MIMO y acceso compartido",
            "body": "MIMO emplea varias antenas transmisoras y receptoras para aprovechar las trayectorias de propagación. Cuando las condiciones permiten separar flujos espaciales, se puede subir la tasa sin aumentar la banda en igual proporción. CSMA/CA coordina el acceso al canal en una WLAN. La tasa física anunciada y la tasa útil de una aplicación pueden diferir por esperas, cabeceras y retransmisiones."
          }
        ],
        "example": {
          "question": "En un diagrama, dos estaciones ocupan grupos diferentes de subportadoras durante el mismo intervalo. En otro diagrama, una estación usa dos flujos espaciales. ¿Qué recurso cambia en cada uno?",
          "answer": "En el primero se reparte la frecuencia entre usuarios mediante OFDMA. En el segundo se aprovechan dimensiones espaciales de un sistema MIMO. Ambos mecanismos pueden coexistir."
        },
        "quiz": [
          {
            "question": "¿Qué distingue un esquema FHSS?",
            "options": [
              "Dos antenas transmiten siempre la misma portadora",
              "La frecuencia cambia siguiendo un patrón conocido en ambos extremos",
              "Cada símbolo se transmite únicamente con paridad par"
            ],
            "correct": 1,
            "explanation": "Los saltos coordinados permiten que transmisor y receptor coincidan en la frecuencia elegida."
          },
          {
            "question": "¿Qué propiedad permite separar las subportadoras superpuestas de OFDM?",
            "options": [
              "Su ortogonalidad durante el intervalo de símbolo",
              "El uso de una antena por cada bit",
              "La existencia de una longitud de onda óptica por usuario"
            ],
            "correct": 0,
            "explanation": "Con la separación y sincronización adecuadas, las subportadoras se proyectan de forma independiente en el receptor."
          }
        ]
      }
    ]
  }
];
