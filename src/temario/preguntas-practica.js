// Los ID conservan la unidad, el formato y el orden del material de práctica.
export const preguntasPractica = [
  // Unidad 1 · Verdadero o falso
  {
    "id": "u1-vf-01",
    "lesson": "protocolos-y-modelos",
    "tipo": "vf",
    "question": "ETSI es el organismo responsable de las especificaciones Ethernet de la familia 802.3.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "IEEE 802.3 desarrolla Ethernet. ETSI es un organismo europeo de normalización de telecomunicaciones."
  },
  {
    "id": "u1-vf-02",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "Tender fibra entre dos pisos de un edificio convierte una LAN en una WAN.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "El medio físico no determina el alcance geográfico. Ambos pisos pueden pertenecer a la misma red local."
  },
  {
    "id": "u1-vf-03",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "La sigla WAN corresponde a Wide Area Network.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Designa una red de área amplia que puede interconectar redes locales distantes."
  },
  {
    "id": "u1-vf-04",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "En MAN, la M significa Mobile.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "MAN significa Metropolitan Area Network. La clasificación alude al alcance metropolitano."
  },
  {
    "id": "u1-vf-05",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "Una WLAN puede tener puntos de acceso conectados por Ethernet a la red del edificio.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "El acceso de las estaciones es inalámbrico. La infraestructura que une los puntos de acceso puede ser cableada."
  },
  {
    "id": "u1-vf-06",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "En la clasificación por alcance, una conexión personal mediante un cable corto también puede formar parte de una PAN.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "El alcance personal describe la proximidad de los dispositivos. La red puede ser cableada o inalámbrica."
  },
  {
    "id": "u1-vf-07",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "La LAN de cada sede puede seguir siendo local aunque todas las sedes estén conectadas por una MAN.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La clasificación de la red que interconecta las sedes y la de cada red interna corresponden a escalas diferentes."
  },
  {
    "id": "u1-vf-08",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "Compartir una carpeta de una computadora doméstica crea por sí solo una SAN.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Compartir archivos es un servicio. Una SAN es una red especializada que conecta servidores con recursos de almacenamiento."
  },
  {
    "id": "u1-vf-09",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "Una red dedicada a vincular servidores con cabinas de discos puede clasificarse como SAN aunque esté en una sola sala.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La categoría SAN describe el propósito de la red de almacenamiento. Una distancia mínima no forma parte de su definición."
  },
  {
    "id": "u1-vf-10",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "Una red de fibra municipal que interconecta edificios distribuidos por una ciudad es un ejemplo de MAN.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "El conjunto enlaza ubicaciones dentro de una misma área metropolitana."
  },
  {
    "id": "u1-vf-11",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "Para que una red de sucursales sea WAN tiene que cruzar una frontera internacional.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "También se considera WAN una red que abarca regiones distantes dentro de un solo país."
  },
  {
    "id": "u1-vf-12",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "Una persona puede mantener su PAN mientras viaja, aunque la ubicación geográfica de todos sus dispositivos cambie.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "El alcance relevante es el de la interconexión personal entre dispositivos próximos."
  },
  {
    "id": "u1-vf-13",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "Un teléfono pertenece exclusivamente a redes PAN por ser un equipo personal.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Además de las conexiones de corto alcance, puede usar una red móvil de cobertura amplia."
  },
  {
    "id": "u1-vf-14",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "El alcance de una red se deduce únicamente de cuántos equipos contiene.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Una PAN conecta dispositivos próximos y una WAN salva grandes distancias. La cantidad de equipos, por sí sola, no decide la clasificación."
  },
  {
    "id": "u1-vf-15",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "Un enlace punto a punto puede unir dos equipos que están en edificios distintos.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La expresión describe dos extremos directamente vinculados. El criterio es la conectividad del enlace."
  },
  {
    "id": "u1-vf-16",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "La topología física describe cómo están conectados los equipos. El tráfico previsto y el presupuesto influyen al elegirla.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "El plano de enlaces y nodos describe la topología. El costo y la carga esperada son restricciones de diseño."
  },
  {
    "id": "u1-vf-17",
    "lesson": "sistema-de-comunicacion",
    "tipo": "vf",
    "question": "En un sistema que transmite por radio, el canal es el mensaje hablado por el emisor.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La voz es el contenido a transmitir. El canal es el camino por el que la señal llega al receptor."
  },
  {
    "id": "u1-vf-18",
    "lesson": "medios-de-transmision",
    "tipo": "vf",
    "question": "El coaxial es un medio guiado incluso cuando transporta una señal de radiofrecuencia.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La estructura del cable guía el campo electromagnético. La frecuencia utilizada no convierte el enlace en inalámbrico."
  },
  {
    "id": "u1-vf-19",
    "lesson": "protocolos-y-modelos",
    "tipo": "vf",
    "question": "Al recibir una trama Ethernet, la capa física decide si el campo de dirección MAC coincide con el destino.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La física recupera símbolos y bits del medio. El tratamiento de las direcciones MAC corresponde a enlace."
  },
  {
    "id": "u1-vf-20",
    "lesson": "protocolos-y-modelos",
    "tipo": "vf",
    "question": "En una red IP dos paquetes de la misma comunicación pueden recorrer caminos distintos si cambia el encaminamiento.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La conmutación de paquetes admite decisiones de reenvío por paquete. El modelo OSI por sí solo no impone una ruta."
  },
  {
    "id": "u1-vf-21",
    "lesson": "protocolos-y-modelos",
    "tipo": "vf",
    "question": "La capa de acceso a la red del modelo TCP/IP de cuatro capas abarca funciones físicas y de enlace del modelo OSI.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Incluye tanto la transmisión por el medio como el manejo de tramas en el enlace local."
  },
  {
    "id": "u1-vf-22",
    "lesson": "protocolos-y-modelos",
    "tipo": "vf",
    "question": "Una aplicación debe agregar una quinta capa al modelo TCP/IP para acordar cómo representar caracteres.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "En el modelo de cuatro capas la representación de los datos puede resolverse en los protocolos de aplicación."
  },
  {
    "id": "u1-vf-23",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "En una estrella simple, la rotura del cable de una estación puede dejar comunicadas a las demás.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "El enlace de esa estación es independiente. El elemento central y los restantes enlaces pueden seguir operativos."
  },
  {
    "id": "u1-vf-24",
    "lesson": "topologias-y-alcance",
    "tipo": "vf",
    "question": "Una rotura de la troncal de un bus coaxial puede afectar a estaciones cuyos conectores siguen intactos.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "El medio compartido pierde continuidad y puede quedar mal terminado. Esto compromete comunicaciones fuera del punto de rotura."
  },
  {
    "id": "u1-vf-25",
    "lesson": "medios-de-transmision",
    "tipo": "vf",
    "question": "Una fibra monomodo tiene un tope universal de 10 Gb/s fijado por el diámetro de su núcleo.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La tasa depende de los transceptores, la dispersión y las condiciones del enlace. Hay enlaces monomodo por encima de 10 Gb/s."
  },
  {
    "id": "u1-vf-26",
    "lesson": "medios-de-transmision",
    "tipo": "vf",
    "question": "La ausencia de interferencia electromagnética en la fibra elimina también sus pérdidas por empalmes.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La inmunidad al ruido electromagnético no evita pérdidas ópticas por empalmes, conectores o curvaturas."
  },
  {
    "id": "u1-vf-27",
    "lesson": "sistema-de-comunicacion",
    "tipo": "vf",
    "question": "Al enviar una trama por un enlace serie, el receptor obtiene sus datos a partir de una sucesión de símbolos físicos.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La trama es una estructura lógica. Los símbolos, que pueden representar uno o varios bits, se transmiten a lo largo del tiempo."
  },
  {
    "id": "u1-vf-28",
    "lesson": "medios-de-transmision",
    "tipo": "vf",
    "question": "En un radioenlace terrestre de microondas con haz estrecho, un obstáculo en la trayectoria puede degradar la recepción.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "El trazado del enlace y el despeje entre antenas influyen en el nivel de señal recibido."
  },

  // Unidad 1 · Opción múltiple
  {
    "id": "u1-mc-01",
    "lesson": "sistema-de-comunicacion",
    "tipo": "mc",
    "question": "Una aplicación recibe todos los cuadros de video intactos, pero varios llegan después del instante de reproducción. ¿Qué requisito falla?",
    "options": [
      "La puntualidad",
      "La exactitud de los bits",
      "La identificación del destinatario",
      "La conversión de caracteres"
    ],
    "correct": 0,
    "explanation": "La exactitud y la entrega no bastan cuando los datos tienen un plazo de reproducción."
  },
  {
    "id": "u1-mc-02",
    "lesson": "sistema-de-comunicacion",
    "tipo": "mc",
    "question": "La capacidad nominal de un enlace sigue en 100 Mb/s. En hora pico los paquetes esperan más en la cola. ¿Qué métrica crece por esa espera?",
    "options": [
      "La capacidad física",
      "La latencia",
      "El número de bits por byte",
      "La velocidad de propagación"
    ],
    "correct": 1,
    "explanation": "El tiempo en cola forma parte de la latencia. La congestión no aumenta la capacidad nominal del enlace."
  },
  {
    "id": "u1-mc-03",
    "lesson": "topologias-y-alcance",
    "tipo": "mc",
    "question": "En una estrella con 12 estaciones y un único conmutador, ¿cuántos enlaces nuevos se necesitan para añadir una estación sin modificar los que ya existen?",
    "options": [
      "12",
      "2",
      "1",
      "13"
    ],
    "correct": 2,
    "explanation": "Cada estación tiene un único enlace al centro. Basta conectar la nueva estación a un puerto libre."
  },
  {
    "id": "u1-mc-04",
    "lesson": "topologias-y-alcance",
    "tipo": "mc",
    "question": "En una topología clásica, cada estación recibe de su vecina y retransmite hacia la siguiente hasta cerrar el recorrido. ¿Qué topología es?",
    "options": [
      "Malla",
      "Estrella",
      "Bus",
      "Anillo"
    ],
    "correct": 3,
    "explanation": "El recorrido cerrado de vecino a vecino caracteriza un anillo."
  },
  {
    "id": "u1-mc-05",
    "lesson": "topologias-y-alcance",
    "tipo": "mc",
    "question": "Una universidad conecta las LAN de distintas ciudades mediante una red interurbana. ¿Qué combinación describe el conjunto?",
    "options": [
      "Una PAN por ciudad y un bus entre ellas",
      "Una única LAN por el solo hecho de compartir administración",
      "Varias LAN interconectadas por una WAN",
      "Una SAN que reemplaza a todas las LAN"
    ],
    "correct": 2,
    "explanation": "Las sedes conservan redes locales y el tramo que une ciudades cubre un área amplia."
  },
  {
    "id": "u1-mc-06",
    "lesson": "topologias-y-alcance",
    "tipo": "mc",
    "question": "¿Qué tráfico esperás encontrar en una SAN que presenta volúmenes de disco a servidores?",
    "options": [
      "Lecturas y escrituras sobre almacenamiento",
      "Impresión doméstica exclusivamente",
      "Asociación entre auriculares Bluetooth",
      "Difusión de una emisora de radio"
    ],
    "correct": 0,
    "explanation": "La función específica de una SAN es dar conectividad entre servidores y recursos de almacenamiento."
  },
  {
    "id": "u1-mc-07",
    "lesson": "protocolos-y-modelos",
    "tipo": "mc",
    "question": "¿Qué par asocia correctamente cada familia IEEE con su tecnología?",
    "options": [
      "802.3 con Wi-Fi y 802.11 con Ethernet",
      "802.3 con Ethernet y 802.11 con WLAN",
      "802.11 con fibra monomodo y 802.3 con TCP",
      "802.3 con HTTP y 802.11 con DNS"
    ],
    "correct": 1,
    "explanation": "802.3 corresponde a Ethernet y 802.11 a redes locales inalámbricas."
  },
  {
    "id": "u1-mc-08",
    "lesson": "protocolos-y-modelos",
    "tipo": "mc",
    "question": "¿Cuál es el orden descendente de las cuatro capas de TCP/IP usadas en la materia?",
    "options": [
      "Aplicación, transporte, internet, acceso a la red",
      "Transporte, aplicación, acceso a la red, internet",
      "Aplicación, internet, transporte, acceso a la red",
      "Acceso a la red, aplicación, internet, transporte"
    ],
    "correct": 0,
    "explanation": "Desde el servicio de aplicación se pasa al transporte, al procesamiento IP y finalmente a la entrega sobre el medio local."
  },
  {
    "id": "u1-mc-09",
    "lesson": "protocolos-y-modelos",
    "tipo": "mc",
    "question": "En la comparación entre OSI y TCP/IP, ¿qué capa se conserva con el nombre «transporte» en ambos modelos?",
    "options": [
      "La responsable de elegir la ruta entre redes",
      "La que acuerda el conector del cable",
      "La que se ocupa de la comunicación entre procesos de los extremos",
      "La que interpreta directamente los niveles de tensión"
    ],
    "correct": 2,
    "explanation": "Transporte da servicio a los procesos extremos. El encaminamiento pertenece a red o internet y la señalización corresponde a física."
  },
  {
    "id": "u1-mc-10",
    "lesson": "protocolos-y-modelos",
    "tipo": "mc",
    "question": "Un adaptador reemplaza un transmisor eléctrico por uno óptico y conserva la estructura de las tramas. ¿Qué cambió directamente?",
    "options": [
      "La capa de aplicación",
      "La representación de los bits en el medio",
      "El algoritmo de encaminamiento IP",
      "Las direcciones de todos los destinos"
    ],
    "correct": 1,
    "explanation": "La interfaz física convierte los datos en las señales apropiadas para cada medio."
  },
  {
    "id": "u1-mc-11",
    "lesson": "medios-de-transmision",
    "tipo": "mc",
    "question": "¿Qué transductor convierte en señal eléctrica los pulsos de luz al final de un enlace de fibra?",
    "options": [
      "Una antena parabólica",
      "Un micrófono",
      "Un fotodetector",
      "Un parlante"
    ],
    "correct": 2,
    "explanation": "Un fotodetector recibe la potencia óptica y produce una señal eléctrica."
  },
  {
    "id": "u1-mc-12",
    "lesson": "medios-de-transmision",
    "tipo": "mc",
    "question": "¿Qué propiedad identifica a una guía monomodo frente a una multimodo en la longitud de onda de trabajo?",
    "options": [
      "Necesita siempre un amplificador por kilómetro",
      "Propaga un solo modo espacial guiado",
      "Usa cobre entre el núcleo y el revestimiento",
      "La luz viaja sin ninguna atenuación"
    ],
    "correct": 1,
    "explanation": "El diseño del núcleo y la longitud de onda de operación determinan cuántos modos se propagan."
  },
  {
    "id": "u1-mc-13",
    "lesson": "medios-de-transmision",
    "tipo": "mc",
    "question": "En una instalación histórica 10BASE2 con coaxial RG-58, ¿qué impedancia deben tener las terminaciones?",
    "options": [
      "75 Ω",
      "100 Ω",
      "120 Ω",
      "50 Ω"
    ],
    "correct": 3,
    "explanation": "El RG-58 utilizado por 10BASE2 tiene una impedancia característica de 50 Ω. Adaptar la terminación reduce las reflexiones."
  },
  {
    "id": "u1-mc-14",
    "lesson": "medios-de-transmision",
    "tipo": "mc",
    "question": "¿Cuál de estas portadoras está dentro del rango de microondas de 2 a 40 GHz considerado en el apunte?",
    "options": [
      "900 kHz",
      "100 MHz",
      "6 GHz",
      "200 THz"
    ],
    "correct": 2,
    "explanation": "6 GHz está entre los extremos indicados. La frecuencia en THz pertenece al dominio óptico en este ejemplo."
  },
  {
    "id": "u1-mc-15",
    "lesson": "medios-de-transmision",
    "tipo": "mc",
    "question": "Para unir dos edificios por un enlace fijo, ¿qué efecto tiene concentrar la radiación de una antena hacia el otro extremo?",
    "options": [
      "Aumenta la ganancia en esa dirección y exige alinear la antena",
      "Distribuye por igual la potencia en todas las direcciones",
      "Elimina la necesidad de potencia de transmisión",
      "Garantiza que ningún obstáculo cause pérdida"
    ],
    "correct": 0,
    "explanation": "Un haz directivo concentra la energía en una región angular. Una mala alineación puede reducir la potencia recibida."
  },

  // Unidad 2 · Verdadero o falso
  {
    "id": "u2-vf-01",
    "lesson": "espectro-y-armonicas",
    "tipo": "vf",
    "question": "Dos componentes sinusoidales a 1 y 3 kHz pueden aparecer como dos líneas distintas en el espectro unilateral de amplitud de su suma.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "El espectro informa qué frecuencias están presentes. Para esas dos sinusoides ideales aparecen líneas en sus respectivas frecuencias."
  },
  {
    "id": "u2-vf-02",
    "lesson": "clasificacion-de-senales",
    "tipo": "vf",
    "question": "Escribir x[n] con n entero obliga a que la amplitud x[n] también sea entera.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "El índice discreto describe los instantes admitidos. Los valores de las muestras pueden ser reales."
  },
  {
    "id": "u2-vf-03",
    "lesson": "clasificacion-de-senales",
    "tipo": "vf",
    "question": "Un sensor ideal que representa temperatura con una tensión que varía de manera continua produce una señal de amplitud analógica.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "En el modelo analógico se admite un continuo de valores de amplitud dentro del rango del sensor."
  },
  {
    "id": "u2-vf-04",
    "lesson": "clasificacion-de-senales",
    "tipo": "vf",
    "question": "Una señal de 256 niveles distintos ya tiene amplitud continua porque el número de estados posibles es grande.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Los 256 valores siguen formando un conjunto discreto. Una resolución más fina no elimina la cuantificación."
  },
  {
    "id": "u2-vf-05",
    "lesson": "clasificacion-de-senales",
    "tipo": "vf",
    "question": "Conocer la distribución de probabilidad de un ruido aleatorio permite predecir exactamente cada muestra futura.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La distribución caracteriza resultados posibles y su probabilidad. En general queda incertidumbre sobre la realización concreta."
  },
  {
    "id": "u2-vf-06",
    "lesson": "clasificacion-de-senales",
    "tipo": "vf",
    "question": "Una sinusoide de amplitud, frecuencia y fase conocidas es determinística.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Con esos parámetros y un instante t se puede calcular el valor de la señal."
  },
  {
    "id": "u2-vf-07",
    "lesson": "clasificacion-de-senales",
    "tipo": "vf",
    "question": "Un pulso aislado no nulo es aperiódico aunque su forma aparezca como límite al separar cada vez más los pulsos de un tren.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "No tiene un período finito de repetición. El límite T → ∞ sirve para relacionar el pulso aislado con un tren periódico."
  },
  {
    "id": "u2-vf-08",
    "lesson": "clasificacion-de-senales",
    "tipo": "vf",
    "question": "Si x(t + T) = x(t) para todo t y T > 0, entonces 2T también es un período de esa señal.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Aplicar dos veces la igualdad da x(t + 2T) = x(t). El período fundamental es el menor período positivo, cuando existe."
  },
  {
    "id": "u2-vf-09",
    "lesson": "serie-de-fourier",
    "tipo": "vf",
    "question": "Si x(2 ms) = 3 y x(−2 ms) = −3, la señal puede ser par respecto del origen.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La simetría par exige igualdad en cada par de instantes opuestos. Un solo par diferente la descarta."
  },
  {
    "id": "u2-vf-10",
    "lesson": "serie-de-fourier",
    "tipo": "vf",
    "question": "Para una señal impar, una muestra x(t₁) = −4 implica x(−t₁) = 4.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La condición es x(−t) = −x(t). Reflejar el tiempo invierte el signo de la amplitud."
  },
  {
    "id": "u2-vf-11",
    "lesson": "serie-de-fourier",
    "tipo": "vf",
    "question": "Una señal impar real definida en t = 0 puede tener x(0) = 2.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Al evaluar la condición de imparidad en el origen se obtiene x(0) = −x(0), por lo que el valor debe ser cero."
  },
  {
    "id": "u2-vf-12",
    "lesson": "espectro-y-armonicas",
    "tipo": "vf",
    "question": "Si el período fundamental es 2 ms, la segunda armónica está en 1 kHz.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "f₀ = 1/0,002 = 500 Hz. La segunda armónica está en 2f₀ = 1 000 Hz."
  },
  {
    "id": "u2-vf-13",
    "lesson": "serie-de-fourier",
    "tipo": "vf",
    "question": "Cambiar el signo de un coeficiente real que multiplica un coseno equivale a agregar 360° a su fase.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "El coseno cambia de signo al desplazar su fase 180°. Un giro completo devuelve la misma señal."
  },
  {
    "id": "u2-vf-14",
    "lesson": "serie-de-fourier",
    "tipo": "vf",
    "question": "En una serie trigonométrica se puede representar la componente continua y usar senos y cosenos sólo con índices de armónica positivos.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "El término de índice cero da la media. Un par seno-coseno por cada armónica positiva basta para la representación real."
  },
  {
    "id": "u2-vf-15",
    "lesson": "serie-de-fourier",
    "tipo": "vf",
    "question": "Para una señal real, los coeficientes complejos de índices n y −n son conjugados.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La simetría conjugada hace que las contribuciones de ambas frecuencias se combinen para producir una señal real."
  },
  {
    "id": "u2-vf-16",
    "lesson": "transformada-y-pulso",
    "tipo": "vf",
    "question": "Las líneas de un tren rectangular ideal pueden muestrear una envolvente sinc, incluso si alguna armónica cae en un cero de esa envolvente.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La serie evalúa la envolvente en múltiplos de la frecuencia de repetición. Un valor nulo del coeficiente hace que esa raya esté ausente."
  },
  {
    "id": "u2-vf-17",
    "lesson": "transformada-y-pulso",
    "tipo": "vf",
    "question": "El espectro de un único pulso rectangular finito consiste únicamente en rayas separadas por la inversa de su duración.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Su transformada es continua y tiene forma sinc. Las rayas equiespaciadas son propias del tren periódico de pulsos."
  },
  {
    "id": "u2-vf-18",
    "lesson": "serie-de-fourier",
    "tipo": "vf",
    "question": "Una sola componente cosenoidal real a 1 kHz necesita dos términos exponenciales complejos, a +1 kHz y −1 kHz.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La identidad de Euler expresa el coseno como la semisuma de dos exponenciales de frecuencias opuestas."
  },
  {
    "id": "u2-vf-19",
    "lesson": "espectro-y-armonicas",
    "tipo": "vf",
    "question": "Dos especificaciones de ancho de banda efectivo pueden dar cifras diferentes si una exige contener el 90 % de la potencia y la otra el 99 %.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La medida depende del criterio de concentración elegido. Un porcentaje mayor puede requerir una banda más ancha."
  },
  {
    "id": "u2-vf-20",
    "lesson": "transformada-y-pulso",
    "tipo": "vf",
    "question": "Para pulsos rectangulares de 0,25 ms de ancho, el primer cero positivo de la envolvente sinc está a 250 Hz.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La posición es 1/p = 1/0,00025 = 4 000 Hz. La unidad del ancho del pulso debe pasarse a segundos."
  },

  // Unidad 2 · Opción múltiple
  {
    "id": "u2-mc-01",
    "lesson": "transformada-y-pulso",
    "tipo": "mc",
    "question": "En el tren rectangular de la figura, p es el ancho de cada pulso y T el período. Si se reduce p a la mitad y se conserva T, ¿qué cambia?",
    "options": [
      "El primer cero positivo de la envolvente se aleja al doble y la separación de rayas se conserva",
      "La separación entre rayas se duplica y el primer cero se conserva",
      "El primer cero se acerca a la mitad y las rayas se separan más",
      "El ciclo de actividad se duplica y desaparece el espectro de líneas"
    ],
    "correct": 0,
    "explanation": "Las rayas están separadas por 1/T. El primer cero de la envolvente está en 1/p, así que al reducir p a la mitad su frecuencia se duplica.",
    "figura": {
      "src": "figuras/u2/q_pT.jpg",
      "ancho": 650,
      "alto": 181,
      "alt": "Tren de pulsos rectangulares de amplitud A, con ancho p y período T marcados en el eje del tiempo."
    }
  },
  {
    "id": "u2-mc-02",
    "lesson": "transformada-y-pulso",
    "tipo": "mc",
    "question": "En el pulso aislado de la figura se duplica la amplitud A y se conserva el ancho a. ¿Qué ocurre con su espectro y su energía?",
    "options": [
      "El primer cero se mueve al doble",
      "La magnitud espectral permanece igual y la energía se duplica",
      "La magnitud se duplica en cada frecuencia y la energía se cuadruplica",
      "El espectro se convierte en un tren de rayas"
    ],
    "correct": 2,
    "explanation": "La transformada es lineal en la amplitud. La energía integra |x(t)|², por lo que al duplicar A crece por un factor cuatro. Los ceros conservan su posición.",
    "figura": {
      "src": "figuras/u2/q_pulso.jpg",
      "ancho": 593,
      "alto": 201,
      "alt": "Pulso rectangular de amplitud A centrado en el origen, entre −a/2 y a/2."
    }
  },
  {
    "id": "u2-mc-03",
    "lesson": "serie-de-fourier",
    "tipo": "mc",
    "question": "Una señal periódica real tiene media cero y armónicas en f₀ y 3f₀. ¿Cuál representación trigonométrica puede describirla?",
    "options": [
      "Un único valor constante",
      "Una distribución continua para toda frecuencia entre f₀ y 3f₀",
      "Una serie que obligatoriamente contenga todas las armónicas pares",
      "Senos y cosenos en f₀ y 3f₀, con coeficientes adecuados"
    ],
    "correct": 3,
    "explanation": "Los coeficientes de las demás armónicas pueden ser cero. Una señal periódica no tiene por qué ocupar todos los múltiplos de su fundamental."
  },
  {
    "id": "u2-mc-04",
    "lesson": "espectro-y-armonicas",
    "tipo": "mc",
    "question": "Un pasabanda ideal deja pasar frecuencias positivas entre 2 y 6 kHz. ¿Qué par da su ancho y el punto medio aritmético de esa banda?",
    "options": [
      "4 kHz y 4 kHz",
      "8 kHz y 2 kHz",
      "2 kHz y 6 kHz",
      "6 kHz y 3 kHz"
    ],
    "correct": 0,
    "explanation": "El ancho es 6 − 2 = 4 kHz. El punto medio aritmético es (6 + 2)/2 = 4 kHz."
  },
  {
    "id": "u2-mc-05",
    "lesson": "serie-de-fourier",
    "tipo": "mc",
    "question": "Para x(t) = 2 + sen(2πf₀t), con f₀ > 0, ¿qué simetría tiene la señal completa?",
    "options": [
      "Es par por tener una constante",
      "Es impar por tener un seno",
      "Es a la vez par e impar",
      "No es par ni impar"
    ],
    "correct": 3,
    "explanation": "La constante es par y el seno es impar. x(−t) = 2 − sen(2πf₀t) difiere tanto de x(t) como de −x(t) en general."
  },
  {
    "id": "u2-mc-06",
    "lesson": "clasificacion-de-senales",
    "tipo": "mc",
    "question": "En espacio libre, ¿qué longitud de onda corresponde a una portadora de 2,4 GHz? Usá c ≈ 3 × 10⁸ m/s.",
    "options": [
      "12,5 cm",
      "1,25 m",
      "12,5 mm",
      "1,25 cm"
    ],
    "correct": 0,
    "explanation": "λ = c/f = 3 × 10⁸ / (2,4 × 10⁹) = 0,125 m."
  },
  {
    "id": "u2-mc-07",
    "lesson": "transformada-y-pulso",
    "tipo": "mc",
    "question": "Un tren de pulsos rectangulares tiene T = 8 ms y ancho p = 2 ms. ¿Cuál es el primer índice positivo de armónica en un cero de la envolvente?",
    "options": [
      "2",
      "4",
      "8",
      "16"
    ],
    "correct": 1,
    "explanation": "La fundamental vale 125 Hz y el primer cero está a 500 Hz. El índice es 500/125 = 4."
  },
  {
    "id": "u2-mc-08",
    "lesson": "filtros",
    "tipo": "mc",
    "question": "Lejos del corte, un pasabajos de primer orden está en su tramo asintótico. ¿Cómo cambia aproximadamente su ganancia si la frecuencia se multiplica por cuatro?",
    "options": [
      "Desciende 3 dB",
      "Desciende 6 dB",
      "Desciende 12 dB",
      "Desciende 40 dB"
    ],
    "correct": 2,
    "explanation": "Multiplicar por cuatro equivale a dos octavas. La pendiente asintótica es de unos −6 dB por octava."
  },
  {
    "id": "u2-mc-09",
    "lesson": "filtros",
    "tipo": "mc",
    "question": "Un pasabajos RC sin carga usa R = 1 kΩ y C = 1 µF. ¿Cuál es su frecuencia de corte aproximada?",
    "options": [
      "159 Hz",
      "1 kHz",
      "628 Hz",
      "1,59 kHz"
    ],
    "correct": 0,
    "explanation": "fc = 1/(2πRC) = 1/(2π × 1 000 × 10⁻⁶) ≈ 159 Hz."
  },
  {
    "id": "u2-mc-10",
    "lesson": "filtros",
    "tipo": "mc",
    "question": "En el punto de media potencia de un pasabajos RC con ganancia unitaria en continua, la entrada tiene 2 V de amplitud. ¿Qué amplitud de salida esperás?",
    "options": [
      "1 V",
      "1,41 V",
      "2,83 V",
      "0,5 V"
    ],
    "correct": 1,
    "explanation": "En el corte, el factor de tensión es 1/√2. La amplitud de salida es 2/√2 ≈ 1,41 V."
  },

  // Unidad 3 · Verdadero o falso
  {
    "id": "u3-vf-01",
    "lesson": "decibeles-y-potencia",
    "tipo": "vf",
    "question": "Un atenuador especificado en 10 dB reduce la potencia de salida al 10 % de la entrada.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La pérdida positiva de 10 dB equivale a una ganancia de −10 dB. El cociente de potencias vale 10^(−10/10) = 0,1."
  },
  {
    "id": "u3-vf-02",
    "lesson": "decibeles-y-potencia",
    "tipo": "vf",
    "question": "Si la ganancia de potencia se define como 10 log₁₀(Psal/Pent), una etapa pasiva con pérdidas tiene ganancia positiva.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Con Psal < Pent el cociente es menor que uno y su logaritmo es negativo. La pérdida como magnitud se puede expresar con signo positivo."
  },
  {
    "id": "u3-vf-03",
    "lesson": "decibeles-y-potencia",
    "tipo": "vf",
    "question": "Dos atenuadores de 3 dB en cascada dejan aproximadamente la cuarta parte de la potencia de entrada.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Las pérdidas suman 6 dB. La relación de potencia es 10^(−6/10) ≈ 0,25."
  },
  {
    "id": "u3-vf-04",
    "lesson": "decibeles-y-potencia",
    "tipo": "vf",
    "question": "Para obtener la ganancia total en dB de dos etapas en cascada hay que multiplicar los valores numéricos expresados en dB.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Las ganancias lineales de potencia se multiplican. Al expresarlas con logaritmos, los valores en dB se suman algebraicamente."
  },
  {
    "id": "u3-vf-05",
    "lesson": "distorsion-y-perturbaciones",
    "tipo": "vf",
    "question": "Si un canal atenúa las componentes altas de una señal mucho más que las bajas, puede modificar la forma de onda.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La respuesta en magnitud no es plana en la banda ocupada. Las componentes dejan de sumarse en las proporciones originales."
  },
  {
    "id": "u3-vf-06",
    "lesson": "decibeles-y-potencia",
    "tipo": "vf",
    "question": "El nivel de 0 dBm corresponde a potencia nula.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "0 dBm significa 1 mW. Es el nivel de referencia para el cociente de potencias empleado en dBm."
  },
  {
    "id": "u3-vf-07",
    "lesson": "decibeles-y-potencia",
    "tipo": "vf",
    "question": "Una potencia de −60 dBm equivale a 1 nW.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "10^(−60/10) mW = 10⁻⁶ mW = 10⁻⁹ W."
  },
  {
    "id": "u3-vf-08",
    "lesson": "presupuesto-de-enlace",
    "tipo": "vf",
    "question": "Una ganancia de antena expresada en dBi se refiere a un radiador isotrópico.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La i indica la referencia isotrópica. Es una ganancia relativa, no una potencia absoluta."
  },
  {
    "id": "u3-vf-09",
    "lesson": "presupuesto-de-enlace",
    "tipo": "vf",
    "question": "Si una potencia recibida medida en dBm queda por debajo de la sensibilidad especificada, el margen respecto de ese umbral es positivo.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "El margen es potencia recibida menos sensibilidad. Resulta negativo y ya no se cumple el nivel requerido para el desempeño especificado."
  },
  {
    "id": "u3-vf-10",
    "lesson": "presupuesto-de-enlace",
    "tipo": "vf",
    "question": "En espacio libre, la pérdida de trayecto puede existir aunque el medio no absorba energía.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La potencia se distribuye sobre un frente de onda cada vez mayor y se reduce la densidad que llega a una antena receptora dada."
  },
  {
    "id": "u3-vf-11",
    "lesson": "distorsion-y-perturbaciones",
    "tipo": "vf",
    "question": "Un ruido térmico del receptor desaparece en cuanto se desconecta la señal de entrada.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La agitación térmica persiste con la temperatura. En cambio, la distorsión de una señal de prueba depende de que esa señal excite al sistema."
  },
  {
    "id": "u3-vf-12",
    "lesson": "distorsion-y-perturbaciones",
    "tipo": "vf",
    "question": "Dos trayectorias inalámbricas con retardos distintos pueden ensanchar un pulso recibido.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Las réplicas retardadas se suman y pueden dispersar la señal en el tiempo. La distorsión temporal no está restringida a los cables."
  },
  {
    "id": "u3-vf-13",
    "lesson": "distorsion-y-perturbaciones",
    "tipo": "vf",
    "question": "Un sistema lineal e invariante en el tiempo, excitado por una única sinusoide en régimen permanente, genera por sí solo una tercera armónica.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Un sistema lineal de ese tipo modifica la amplitud y fase de la sinusoide. Las armónicas nuevas son indicio de no linealidad."
  },
  {
    "id": "u3-vf-14",
    "lesson": "distorsion-y-perturbaciones",
    "tipo": "vf",
    "question": "En un modelo de ruido aditivo se representa la señal recibida como la suma de la señal útil recibida y una perturbación.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "El término aditivo se superpone a la señal en el punto de observación."
  },
  {
    "id": "u3-vf-15",
    "lesson": "distorsion-y-perturbaciones",
    "tipo": "vf",
    "question": "La presencia de ruido de receptor con la entrada terminada puede ser compatible con un ruido no correlacionado con la información.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Una fuente interna de ruido puede actuar con independencia de la excitación útil."
  },
  {
    "id": "u3-vf-16",
    "lesson": "ruido-termico-y-snr",
    "tipo": "vf",
    "question": "La agitación térmica de los portadores de carga produce ruido aun en una resistencia sin señal aplicada.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "En equilibrio térmico, el movimiento aleatorio de las cargas da lugar a fluctuaciones eléctricas."
  },
  {
    "id": "u3-vf-17",
    "lesson": "ruido-termico-y-snr",
    "tipo": "vf",
    "question": "En el modelo de ruido térmico blanco a igual temperatura, dos bandas ideales de 10 MHz admiten igual potencia de ruido aunque sus frecuencias centrales sean distintas.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Integrar la misma densidad espectral constante sobre dos intervalos de igual ancho da la misma potencia."
  },
  {
    "id": "u3-vf-18",
    "lesson": "ruido-termico-y-snr",
    "tipo": "vf",
    "question": "Para usar N = kTB se puede introducir una temperatura de 17 °C como T = 17.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La temperatura debe ser absoluta. 17 °C corresponden a 290,15 K."
  },
  {
    "id": "u3-vf-19",
    "lesson": "ruido-termico-y-snr",
    "tipo": "vf",
    "question": "Si la potencia de señal y la de ruido se multiplican por diez al mismo tiempo, la SNR en dB sube 10 dB.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "El cociente S/N queda igual, por lo que 10 log₁₀(S/N) tampoco cambia."
  },
  {
    "id": "u3-vf-20",
    "lesson": "ruido-termico-y-snr",
    "tipo": "vf",
    "question": "Un receptor que empeora la relación señal/ruido tiene factor de ruido F mayor que uno.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Con la definición F = SNRentrada/SNRsalida, una SNR de salida inferior produce un cociente mayor que uno."
  },
  {
    "id": "u3-vf-21",
    "lesson": "ruido-termico-y-snr",
    "tipo": "vf",
    "question": "Un índice de ruido de 3 dB significa que la SNR se degrada por un factor lineal de tres.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "El factor lineal es 10^(3/10) ≈ 2. Tres decibeles corresponden aproximadamente a una degradación por dos."
  },

  // Unidad 3 · Opción múltiple
  {
    "id": "u3-mc-01",
    "lesson": "decibeles-y-potencia",
    "tipo": "mc",
    "question": "Una cadena sube de 2 a 8 mW y luego baja de 8 a 4 mW. ¿Cuál es la ganancia neta respecto de la entrada?",
    "options": [
      "+3 dB aproximadamente",
      "−3 dB aproximadamente",
      "+9 dB aproximadamente",
      "0 dB"
    ],
    "correct": 0,
    "explanation": "El cociente final/inicial es 4/2 = 2. La ganancia neta vale 10 log₁₀2 ≈ +3,01 dB."
  },
  {
    "id": "u3-mc-02",
    "lesson": "decibeles-y-potencia",
    "tipo": "mc",
    "question": "Dos fuentes independientes entregan 20 dBm cada una. Si sus potencias se suman sin pérdidas, ¿qué nivel total obtenés?",
    "options": [
      "40 dBm",
      "23 dBm aproximadamente",
      "20 dBm",
      "10 dBm"
    ],
    "correct": 1,
    "explanation": "Cada una aporta 100 mW. La suma lineal es 200 mW, cuyo nivel es 10 log₁₀(200) ≈ 23 dBm."
  },
  {
    "id": "u3-mc-03",
    "lesson": "decibeles-y-potencia",
    "tipo": "mc",
    "question": "Un amplificador de ganancia 13 dB recibe 4 mW. ¿Qué potencia entrega aproximadamente?",
    "options": [
      "17 mW",
      "52 mW",
      "13 mW",
      "80 mW"
    ],
    "correct": 3,
    "explanation": "El factor de potencia es 10^(13/10) ≈ 19,95. La salida es 4 × 19,95 ≈ 80 mW."
  },
  {
    "id": "u3-mc-04",
    "lesson": "presupuesto-de-enlace",
    "tipo": "mc",
    "question": "En espacio libre, con antenas isotrópicas, ¿cuál es la pérdida a 5,8 GHz y 100 m? Usá L = 32,45 + 20 log₁₀(f en MHz) + 20 log₁₀(d en km).",
    "options": [
      "107,72 dB",
      "87,72 dB",
      "77,72 dB",
      "92,45 dB"
    ],
    "correct": 1,
    "explanation": "f = 5 800 MHz y d = 0,1 km. Reemplazar da 32,45 + 75,27 − 20 ≈ 87,72 dB."
  },
  {
    "id": "u3-mc-05",
    "lesson": "presupuesto-de-enlace",
    "tipo": "mc",
    "question": "Un enlace recibe −65,7 dBm, el receptor necesita −82 dBm y se reservan 10 dB para desvanecimientos. ¿Cuánta pérdida adicional queda disponible?",
    "options": [
      "16,3 dB",
      "26,3 dB",
      "6,3 dB",
      "−6,3 dB"
    ],
    "correct": 2,
    "explanation": "El margen total es −65,7 − (−82) = 16,3 dB. Descontando la reserva quedan 6,3 dB."
  },
  {
    "id": "u3-mc-06",
    "lesson": "ruido-termico-y-snr",
    "tipo": "mc",
    "question": "¿A qué nivel equivale aproximadamente la potencia de ruido disponible kTB, con T = 290 K y B = 1 Hz?",
    "options": [
      "−111 dBm",
      "−114 dBm",
      "−100 dBm",
      "−174 dBm"
    ],
    "correct": 3,
    "explanation": "Con k ≈ 1,38 × 10⁻²³ J/K, kTB ≈ 4 × 10⁻²¹ W. Referido a 1 mW resulta aproximadamente −174 dBm."
  },
  {
    "id": "u3-mc-07",
    "lesson": "ruido-termico-y-snr",
    "tipo": "mc",
    "question": "Una entrada a unos 290 K aporta −174 dBm de ruido en 1 Hz. ¿Qué potencia de ruido se integra en una banda ideal de 1 MHz?",
    "options": [
      "−114 dBm",
      "−174 dBm",
      "−104 dBm",
      "−84 dBm"
    ],
    "correct": 0,
    "explanation": "La banda crece por un factor 10⁶. El aumento de potencia es 10 log₁₀(10⁶) = 60 dB."
  },
  {
    "id": "u3-mc-08",
    "lesson": "ruido-termico-y-snr",
    "tipo": "mc",
    "question": "Un receptor mide S = 60 mW y N = 5 mW en la misma banda. ¿Cuál es la SNR en decibeles?",
    "options": [
      "12 dB",
      "1,08 dB",
      "7,8 dB",
      "10,8 dB"
    ],
    "correct": 3,
    "explanation": "S/N = 60/5 = 12 en escala lineal. Su valor en dB es 10 log₁₀(12) ≈ 10,8."
  },
  {
    "id": "u3-mc-09",
    "lesson": "distorsion-y-perturbaciones",
    "tipo": "mc",
    "question": "¿Cuál de estas perturbaciones se clasifica como ruido externo de origen natural en un receptor de radio?",
    "options": [
      "Ruido de disparo del transistor",
      "Ruido atmosférico por descargas eléctricas",
      "Ruido térmico del resistor de entrada",
      "Ruido de tiempo de tránsito del semiconductor"
    ],
    "correct": 1,
    "explanation": "La descarga se origina en el entorno. Los otros fenómenos indicados ocurren en componentes del propio receptor."
  },
  {
    "id": "u3-mc-10",
    "lesson": "ruido-termico-y-snr",
    "tipo": "mc",
    "question": "Dos etapas procesan una señal de prueba. ¿Cuál conserva la SNR y, por lo tanto, tiene un factor de ruido ideal F = 1?",
    "options": [
      "La que duplica la señal y cuadruplica el ruido",
      "La que deja fija la señal y duplica el ruido",
      "La que amplifica señal y ruido de entrada por el mismo factor sin agregar ruido",
      "La que añade 3 dB a la potencia de ruido sin variar la señal"
    ],
    "correct": 2,
    "explanation": "Si ambas potencias se multiplican por el mismo factor y no se suma ruido, SNRentrada = SNRsalida."
  },

  // Unidad 4 · Verdadero o falso
  {
    "id": "u4-vf-01",
    "lesson": "autoinformacion",
    "tipo": "vf",
    "question": "Para sucesos de una misma fuente, observar el menos probable aporta más autoinformación que observar el más probable.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Para 0 < p ≤ 1, I = −log₂p crece cuando p disminuye."
  },
  {
    "id": "u4-vf-02",
    "lesson": "autoinformacion",
    "tipo": "vf",
    "question": "Si se mantiene la probabilidad de un suceso y se cambia de logaritmo en base 2 a logaritmo natural, la autoinformación se expresa en nats.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La base 2 produce bits y la base e produce nats. Cambiar la base cambia la unidad."
  },
  {
    "id": "u4-vf-03",
    "lesson": "autoinformacion",
    "tipo": "vf",
    "question": "Para dos símbolos independientes de probabilidades 1/2 y 1/4, la autoinformación de observar esa pareja es igual a la suma de las informaciones individuales.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La probabilidad conjunta es 1/8. Su información es 3 bits, igual a 1 + 2 bits."
  },
  {
    "id": "u4-vf-04",
    "lesson": "entropia-y-redundancia",
    "tipo": "vf",
    "question": "La entropía de una fuente se obtiene sumando la información de cada símbolo sin ponderar según su probabilidad.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Hay que ponderar cada información por su probabilidad. H = Σ pᵢ log₂(1/pᵢ)."
  },
  {
    "id": "u4-vf-05",
    "lesson": "entropia-y-redundancia",
    "tipo": "vf",
    "question": "En una muestra corta, el promedio observado de autoinformación tiene que coincidir exactamente con la entropía teórica de la fuente.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La entropía es una esperanza calculada con probabilidades. En una muestra finita las frecuencias observadas pueden apartarse de esas probabilidades."
  },
  {
    "id": "u4-vf-06",
    "lesson": "entropia-y-redundancia",
    "tipo": "vf",
    "question": "Para un alfabeto fijo de N símbolos, la entropía por símbolo alcanza log₂N si todos son equiprobables.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La distribución uniforme maximiza la entropía sobre ese alfabeto."
  },
  {
    "id": "u4-vf-07",
    "lesson": "entropia-y-redundancia",
    "tipo": "vf",
    "question": "Algunos sumandos de la entropía de una fuente discreta son negativos cuando sus probabilidades están entre cero y uno.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Para 0 < p ≤ 1, −p log₂p es no negativo. Los símbolos de probabilidad cero aportan cero por límite."
  },
  {
    "id": "u4-vf-08",
    "lesson": "entropia-y-redundancia",
    "tipo": "vf",
    "question": "Una fuente con dos símbolos puede tener entropía inferior a un bit por símbolo.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Un bit es el máximo binario. Si un símbolo es más probable que el otro, la distribución tiene menor incertidumbre."
  },
  {
    "id": "u4-vf-09",
    "lesson": "entropia-y-redundancia",
    "tipo": "vf",
    "question": "Una fuente binaria sin memoria puede tener redundancia relativa positiva aunque sus símbolos sucesivos sean independientes.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Si las probabilidades son desiguales, H es menor que Hmáx = 1 bit/símbolo. La dependencia temporal es otra posible causa de previsibilidad."
  },
  {
    "id": "u4-vf-10",
    "lesson": "autoinformacion",
    "tipo": "vf",
    "question": "En una fuente que suele emitir A, un símbolo B muy raro puede aportar más información que una aparición de A.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La autoinformación se refiere al suceso particular. La media de todos los sucesos es la entropía."
  },
  {
    "id": "u4-vf-11",
    "lesson": "entropia-y-redundancia",
    "tipo": "vf",
    "question": "Para una fuente con 0 < H < Hmáx, (H − Hmáx)/Hmáx da una redundancia relativa positiva.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "El numerador propuesto es negativo. La redundancia relativa se calcula con (Hmáx − H)/Hmáx."
  },
  {
    "id": "u4-vf-12",
    "lesson": "entropia-y-redundancia",
    "tipo": "vf",
    "question": "Si cada símbolo emitido repite exactamente el anterior, observar el pasado puede reducir la incertidumbre del próximo símbolo.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Conocido el símbolo anterior, el siguiente queda determinado y aporta cero información condicional."
  },
  {
    "id": "u4-vf-13",
    "lesson": "tasa-de-informacion",
    "tipo": "vf",
    "question": "Dos fuentes con igual información media por símbolo necesariamente producen los mismos bits de información por segundo.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La tasa por segundo también depende de cuántos símbolos se producen por unidad de tiempo."
  },
  {
    "id": "u4-vf-14",
    "lesson": "tasa-de-informacion",
    "tipo": "vf",
    "question": "Si la duración de cada símbolo es T y la entropía de la fuente sin memoria es H, la tasa de información es H × T.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La tasa es H/T. Se dividen bits por símbolo por segundos por símbolo para obtener bits por segundo."
  },
  {
    "id": "u4-vf-15",
    "lesson": "tasa-de-informacion",
    "tipo": "vf",
    "question": "Para fuentes sin memoria con un mismo alfabeto y un mismo ritmo fijo de emisión, la fuente equiprobable maximiza la tasa de información.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Con r símbolos/s fijo, R = rH se maximiza al maximizar H. Un cambio en el ritmo invalidaría esa comparación directa."
  },
  {
    "id": "u4-vf-16",
    "lesson": "codificacion-huffman",
    "tipo": "vf",
    "question": "Si un código prefijo asignó una palabra más larga al símbolo más frecuente que a otro menos frecuente, intercambiar ambas palabras reduce la longitud media.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Mantener el mismo conjunto de palabras preserva la propiedad prefijo. Dar la palabra corta al símbolo más probable reduce la longitud media respecto de la asignación inicial."
  },
  {
    "id": "u4-vf-17",
    "lesson": "codificacion-huffman",
    "tipo": "vf",
    "question": "Para comparar la duración media del código Morse con otro código de señalización basta contar los puntos y rayas como elementos de idéntica duración.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "En Morse las rayas y los puntos tienen duraciones distintas y también intervienen separaciones. La duración media depende de esas duraciones y de las frecuencias de uso."
  },
  {
    "id": "u4-vf-18",
    "lesson": "codificacion-huffman",
    "tipo": "vf",
    "question": "Un código binario prefijo para una fuente discreta sin memoria puede tener longitud media inferior a la entropía de esa fuente en bits por símbolo.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Para un código binario unívocamente decodificable, incluida la familia prefijo, se cumple L̄ ≥ H."
  },
  {
    "id": "u4-vf-19",
    "lesson": "codificacion-huffman",
    "tipo": "vf",
    "question": "Si un código binario prefijo alcanza L̄ = H > 0, su eficiencia H/L̄ vale 100 %.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Con longitudes y entropía medidas en bits por símbolo, el cociente es uno."
  },
  {
    "id": "u4-vf-20",
    "lesson": "codificacion-huffman",
    "tipo": "vf",
    "question": "Después de fusionar los dos pesos menores en Huffman, el peso combinado debe volver al conjunto de candidatos para las siguientes fusiones.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "El nodo combinado representa el subárbol completo y participa en igualdad de condiciones con los pesos restantes."
  },
  {
    "id": "u4-vf-21",
    "lesson": "codificacion-huffman",
    "tipo": "vf",
    "question": "Huffman garantiza que cada símbolo tendrá una palabra más corta que con un código de longitud fija.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Se minimiza la longitud media entre códigos prefijo para esos pesos. Algunos símbolos poco frecuentes pueden recibir palabras más largas."
  },
  {
    "id": "u4-vf-22",
    "lesson": "codificacion-huffman",
    "tipo": "vf",
    "question": "Intercambiar las etiquetas 0 y 1 en las dos ramas de un nodo del árbol de Huffman altera las palabras, pero conserva su longitud media.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Cambian los bits del recorrido sin variar la profundidad de ninguna hoja."
  },
  {
    "id": "u4-vf-23",
    "lesson": "codificacion-huffman",
    "tipo": "vf",
    "question": "Si una etapa agrega bits de control para detectar alteraciones en el canal, está realizando compresión de fuente.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La codificación de canal introduce redundancia controlada para proteger los datos. La codificación de fuente busca una representación eficiente."
  },

  // Unidad 4 · Opción múltiple
  {
    "id": "u4-mc-01",
    "lesson": "autoinformacion",
    "tipo": "mc",
    "question": "Un suceso aporta 4 bits de autoinformación. ¿Qué probabilidad le asignaba el modelo?",
    "options": [
      "1/4",
      "1/8",
      "1/16",
      "1/32"
    ],
    "correct": 2,
    "explanation": "Invertir I = −log₂p da p = 2⁻ᴵ = 1/16."
  },
  {
    "id": "u4-mc-02",
    "lesson": "entropia-y-redundancia",
    "tipo": "mc",
    "question": "Una fuente equiprobable se amplía de cuatro a ocho símbolos también equiprobables. ¿En cuánto aumenta su entropía?",
    "options": [
      "1 bit/símbolo",
      "2 bits/símbolo",
      "3 bits/símbolo",
      "4 bits/símbolo"
    ],
    "correct": 0,
    "explanation": "H pasa de log₂4 = 2 a log₂8 = 3 bits/símbolo. La diferencia es un bit por símbolo."
  },
  {
    "id": "u4-mc-03",
    "lesson": "entropia-y-redundancia",
    "tipo": "mc",
    "question": "Una fuente sin memoria emite A, B, C y D con probabilidades 1/2, 1/4, 1/8 y 1/8. ¿Cuál es su entropía?",
    "options": [
      "2 bits/símbolo",
      "1,5 bits/símbolo",
      "1,75 bits/símbolo",
      "1,25 bits/símbolo"
    ],
    "correct": 2,
    "explanation": "H = (1/2) × 1 + (1/4) × 2 + (1/8) × 3 + (1/8) × 3 = 1,75 bits/símbolo."
  },
  {
    "id": "u4-mc-04",
    "lesson": "entropia-y-redundancia",
    "tipo": "mc",
    "question": "Una fuente binaria con H = 0,811 bits/símbolo emite 1 000 símbolos. Respecto del máximo binario, ¿cuánto representa la redundancia media de ese bloque?",
    "options": [
      "811 bits",
      "1 000 bits",
      "18,9 bits",
      "189 bits"
    ],
    "correct": 3,
    "explanation": "La diferencia por símbolo es 1 − 0,811 = 0,189 bits. En 1 000 símbolos se obtienen 189 bits de diferencia respecto del máximo."
  },
  {
    "id": "u4-mc-05",
    "lesson": "tasa-de-informacion",
    "tipo": "mc",
    "question": "Una fuente con H = 1,75 bits/símbolo debe producir 3 500 bits de información por segundo. ¿A qué ritmo medio debe emitir?",
    "options": [
      "2 000 símbolos/s",
      "6 125 símbolos/s",
      "1 750 símbolos/s",
      "3 500 símbolos/s"
    ],
    "correct": 0,
    "explanation": "El ritmo requerido es r = R/H = 3 500/1,75 = 2 000 símbolos/s."
  },
  {
    "id": "u4-mc-06",
    "lesson": "codificacion-huffman",
    "tipo": "mc",
    "question": "Una fuente sin memoria tiene H = 2,2 bits/símbolo. Un diseño afirma usar un código binario prefijo sin pérdida con longitud media de 2 bits/símbolo. ¿Cómo evaluás el diseño?",
    "options": [
      "Es imposible para esa misma distribución y esas unidades",
      "Siempre es posible por usar dos símbolos binarios",
      "Es óptimo por ser más corto que H",
      "Sólo falla si los símbolos son equiprobables"
    ],
    "correct": 0,
    "explanation": "El límite de codificación de fuente exige L̄ ≥ H para esas condiciones. Una media de 2 no puede representar sin pérdida una fuente con H = 2,2."
  },
  {
    "id": "u4-mc-07",
    "lesson": "codificacion-huffman",
    "tipo": "mc",
    "question": "Un código binario prefijo tiene eficiencia del 80 % y longitud media de 2,5 bits/símbolo. ¿Qué entropía tiene la fuente?",
    "options": [
      "3,125 bits/símbolo",
      "0,32 bits/símbolo",
      "2 bits/símbolo",
      "2,5 bits/símbolo"
    ],
    "correct": 2,
    "explanation": "De η = H/L̄ se despeja H = ηL̄ = 0,8 × 2,5 = 2."
  },
  {
    "id": "u4-mc-08",
    "lesson": "codificacion-huffman",
    "tipo": "mc",
    "question": "Al aplicar Huffman a pesos 0,40, 0,30, 0,20 y 0,10, ¿qué pesos quedan justo después de la primera fusión?",
    "options": [
      "0,70, 0,20 y 0,10",
      "0,40, 0,30 y 0,30",
      "0,50, 0,40 y 0,10",
      "0,60, 0,30 y 0,10"
    ],
    "correct": 1,
    "explanation": "Se unen 0,10 y 0,20. Su suma 0,30 vuelve al conjunto y coexiste con el 0,30 inicial."
  },
  {
    "id": "u4-mc-09",
    "lesson": "codificacion-huffman",
    "tipo": "mc",
    "question": "Un protocolo tiene palabras binarias fijas de 11 bits y reserva 128 combinaciones para control. ¿Cuántas quedan para representar símbolos de datos?",
    "options": [
      "1 024",
      "2 048",
      "1 920",
      "2 176"
    ],
    "correct": 2,
    "explanation": "Hay 2¹¹ = 2 048 combinaciones. Una vez reservadas las 128 de control quedan 1 920."
  },
  {
    "id": "u4-mc-10",
    "lesson": "entropia-y-redundancia",
    "tipo": "mc",
    "question": "Dos fuentes sin memoria tienen probabilidades (0,7; 0,1; 0,1; 0,1) y (0,1; 0,7; 0,1; 0,1). ¿Cuál tiene mayor entropía?",
    "options": [
      "La primera por concentrar el primer símbolo",
      "La segunda por concentrar el segundo símbolo",
      "Ninguna de las dos tiene entropía definida",
      "Las dos tienen la misma entropía"
    ],
    "correct": 3,
    "explanation": "La suma −Σp log₂p depende de los valores de las probabilidades. Reasignar las mismas probabilidades a otras etiquetas conserva H."
  },

  // Unidad 5 · Verdadero o falso
  {
    "id": "u5-vf-01",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "vf",
    "question": "Conservar el ancho de banda y mejorar la relación señal/ruido de un canal gaussiano eleva su capacidad teórica de Shannon.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Con B fijo, C = B log₂(1 + S/N) crece cuando mejora el cociente lineal de potencias."
  },
  {
    "id": "u5-vf-02",
    "lesson": "simbolos-y-niveles",
    "tipo": "vf",
    "question": "Si se duplica el número de estados de cuatro a ocho con el mismo ritmo de símbolos, automáticamente se duplica la tasa binaria bruta.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Cada símbolo pasa de representar 2 a 3 bits. El aumento de tasa es un factor 3/2 si esos estados pueden distinguirse."
  },
  {
    "id": "u5-vf-03",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "vf",
    "question": "Igualar 2B log₂M a B log₂(1 + S/N) prueba que ningún transmisor físico puede usar más de √(1 + S/N) puntos de constelación.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La igualdad compara la tasa ideal de Nyquist con el límite informativo de Shannon. No impone un máximo universal de puntos. El desempeño real depende, entre otros factores, de la codificación y de la probabilidad de error admisible."
  },
  {
    "id": "u5-vf-04",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "vf",
    "question": "En el modelo de Shannon para un canal gaussiano y banda B, el parámetro S/N compara potencias de señal y de ruido medidas en esa banda.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "C = B log₂(1 + S/N). La potencia de ruido relevante es la que entra por la banda considerada."
  },
  {
    "id": "u5-vf-05",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "vf",
    "question": "Si se conoce SNRdB, en el logaritmo de Shannon se puede escribir directamente log₂(1 + SNRdB).",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Antes se convierte el cociente con S/N = 10^(SNRdB/10). Sumar uno en la escala de decibeles no tiene el sentido físico de la fórmula."
  },
  {
    "id": "u5-vf-06",
    "lesson": "eficiencia-espectral",
    "tipo": "vf",
    "question": "En un modelo blanco de densidad unilateral N₀ constante, ampliar la banda del receptor aumenta N₀.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La densidad N₀ conserva su valor en W/Hz. La potencia de ruido integrada es N = N₀B."
  },
  {
    "id": "u5-vf-07",
    "lesson": "eficiencia-espectral",
    "tipo": "vf",
    "question": "Al duplicar a la vez la potencia de señal y el ancho de banda de ruido blanco con densidad fija, la SNR mejora 3 dB.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La potencia de ruido también se duplica. El cociente entre las potencias de señal y ruido se conserva."
  },
  {
    "id": "u5-vf-08",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "vf",
    "question": "En el modelo ideal de Nyquist con tasa de símbolos 2B, duplicar M agrega 2B bit/s al límite de tasa binaria.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "log₂(2M) = 1 + log₂M. La diferencia entre ambas tasas es 2B × 1 bit por símbolo."
  },
  {
    "id": "u5-vf-09",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "vf",
    "question": "En el modelo de Shannon, a B fijo, duplicar la potencia de señal duplica siempre la capacidad.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "La capacidad depende de forma logarítmica de 1 + S/N. Con S/N = 1, duplicar S la lleva de B a B log₂3, que es menor que 2B."
  },
  {
    "id": "u5-vf-10",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "vf",
    "question": "La fórmula ideal 2B log₂M incluye por sí sola el efecto del ruido del receptor.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Su derivación considera estados distinguibles y un canal ideal sin interferencia entre símbolos. Para un canal ruidoso también hay que considerar el límite informativo y el desempeño del sistema."
  },
  {
    "id": "u5-vf-11",
    "lesson": "muestreo-nyquist",
    "tipo": "vf",
    "question": "Para una señal de banda base limitada a 5 kHz, 12 000 muestras/s superan la tasa de Nyquist ideal.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "El umbral ideal es 2 × 5 kHz = 10 kmuestras/s. Se supone filtrado previo que limite el espectro."
  },
  {
    "id": "u5-vf-12",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "vf",
    "question": "En el límite ideal de Nyquist, dos niveles aportan dos bits en cada símbolo.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Con M = 2 se obtiene log₂2 = 1 bit/símbolo. A 2B símbolos/s el máximo binario es 2B bit/s."
  },
  {
    "id": "u5-vf-13",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "vf",
    "question": "Un enlace de banda base ideal de 3 100 Hz y cuatro niveles llega a 12 400 bit/s a 6 200 símbolos/s.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La tasa ideal de símbolos es 2B y cada uno lleva log₂4 = 2 bits. La afirmación supone un canal ideal y el pulso adecuado."
  },
  {
    "id": "u5-vf-14",
    "lesson": "eficiencia-espectral",
    "tipo": "vf",
    "question": "Dos canales gaussianos con la misma SNR lineal tienen la misma eficiencia espectral máxima C/B aunque tengan distinto ancho de banda.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "El cociente teórico es log₂(1 + S/N). Las capacidades totales sí pueden ser diferentes."
  },
  {
    "id": "u5-vf-15",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "vf",
    "question": "En un canal de capacidad C, una fuente de información con R > C puede lograr una probabilidad de error arbitrariamente pequeña sólo por aumentar la longitud del código.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Para transmisión fiable el teorema requiere una tasa de información inferior a la capacidad. Aumentar el bloque no elimina el límite."
  },
  {
    "id": "u5-vf-16",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "vf",
    "question": "La capacidad de Shannon en bit/s se refiere a la tasa de información que puede transportarse con fiabilidad en el modelo.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "La tasa informativa difiere de la tasa física bruta si la transmisión incorpora redundancia."
  },
  {
    "id": "u5-vf-17",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "vf",
    "question": "Una SNR de −10 dB vuelve negativa la capacidad que predice Shannon.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "−10 dB equivale a S/N = 0,1. Para B > 0, B log₂(1,1) resulta positivo."
  },
  {
    "id": "u5-vf-18",
    "lesson": "eficiencia-espectral",
    "tipo": "vf",
    "question": "Para una tasa informativa real R positiva, con N = N₀B y Eᵦ = S/R se cumple Eᵦ/N₀ = (S/N)/(R/B).",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Al dividir S/R por N/B queda (S/N) × (B/R). No es necesario suponer R igual a la capacidad."
  },
  {
    "id": "u5-vf-19",
    "lesson": "simbolos-y-niveles",
    "tipo": "vf",
    "question": "Un sistema de ocho niveles que representa tres bits por símbolo y emite un símbolo por segundo transporta 48 bits brutos en 16 s.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 0,
    "explanation": "Son 16 símbolos de tres bits. Se cuentan los intervalos completos y no se descuenta sobrecarga."
  },
  {
    "id": "u5-vf-20",
    "lesson": "simbolos-y-niveles",
    "tipo": "vf",
    "question": "Si un alfabeto tiene diez símbolos, una palabra binaria fija de tres bits basta para distinguirlos a todos.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": 1,
    "explanation": "Tres bits ofrecen ocho combinaciones. Se necesitan ⌈log₂10⌉ = 4 bits para una palabra fija por símbolo."
  },

  // Unidad 5 · Opción múltiple
  {
    "id": "u5-mc-01",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "mc",
    "question": "Un enlace binario de banda base ideal debe entregar 10 kb/s sin interferencia entre símbolos. Según Nyquist, ¿qué ancho mínimo requiere?",
    "options": [
      "10 kHz",
      "5 kHz",
      "2,5 kHz",
      "20 kHz"
    ],
    "correct": 1,
    "explanation": "Rmáx = 2B log₂2 = 2B. Despejando B = 10 000/2 = 5 000 Hz."
  },
  {
    "id": "u5-mc-02",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "mc",
    "question": "En un canal ideal de 3 100 Hz, ¿cuántos niveles se necesitan para entregar 18 600 bit/s si se trabaja a 2B símbolos/s?",
    "options": [
      "2",
      "4",
      "16",
      "8"
    ],
    "correct": 3,
    "explanation": "Se requieren 18 600/6 200 = 3 bits por símbolo. Tres bits necesitan 2³ = 8 estados."
  },
  {
    "id": "u5-mc-03",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "mc",
    "question": "Un canal gaussiano de 1 MHz tiene una SNR de 24 dB. ¿Cuál es su capacidad de Shannon aproximada?",
    "options": [
      "2 Mb/s",
      "1 Mb/s",
      "8 Mb/s",
      "24 Mb/s"
    ],
    "correct": 2,
    "explanation": "S/N = 10^(24/10) ≈ 251,2. C = 10⁶ log₂(252,2) ≈ 7,98 Mb/s."
  },
  {
    "id": "u5-mc-04",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "mc",
    "question": "Un canal gaussiano de 3 000 Hz presenta S/N = 100 en escala lineal. ¿Qué tasa está más cerca de su capacidad?",
    "options": [
      "19 975 bit/s",
      "30 000 bit/s",
      "3 000 bit/s",
      "9 975 bit/s"
    ],
    "correct": 0,
    "explanation": "C = 3 000 × log₂(101) ≈ 19 975 bit/s."
  },
  {
    "id": "u5-mc-05",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "mc",
    "question": "Para que la capacidad de Shannon alcance 20 Mb/s en 3 MHz, ¿qué relación S/N lineal se requiere aproximadamente?",
    "options": [
      "1 000",
      "6,7",
      "101",
      "20"
    ],
    "correct": 2,
    "explanation": "S/N = 2^(20/3) − 1 ≈ 100,6. Esto equivale a unos 20 dB."
  },
  {
    "id": "u5-mc-06",
    "lesson": "capacidad-nyquist-shannon",
    "tipo": "mc",
    "question": "Un ejercicio pide igualar las expresiones 2B log₂M y B log₂(1 + S/N). Si S/N = 255 en escala lineal, ¿qué valor de M iguala ambas tasas?",
    "options": [
      "8",
      "32",
      "255",
      "16"
    ],
    "correct": 3,
    "explanation": "Al igualar, 2 log₂M = log₂256 = 8. Por lo tanto M = 16. Es un resultado de esa comparación de tasas, no un límite físico universal de constelación."
  },
  {
    "id": "u5-mc-07",
    "lesson": "eficiencia-espectral",
    "tipo": "mc",
    "question": "Se desea una eficiencia espectral de 3 (bit/s)/Hz en un canal gaussiano. Según Shannon, ¿cuál es la SNR lineal mínima en el límite ideal?",
    "options": [
      "7",
      "3",
      "8",
      "9"
    ],
    "correct": 0,
    "explanation": "Si log₂(1 + S/N) = 3, entonces S/N = 2³ − 1 = 7."
  },
  {
    "id": "u5-mc-08",
    "lesson": "eficiencia-espectral",
    "tipo": "mc",
    "question": "Con ruido blanco de densidad unilateral 2 × 10⁻¹⁸ W/Hz, el receptor amplía su banda de 1 a 3 MHz. ¿Cuánta potencia de ruido adicional entra?",
    "options": [
      "2 × 10⁻¹² W",
      "6 × 10⁻¹² W",
      "4 × 10⁻¹² W",
      "4 × 10⁻¹⁸ W"
    ],
    "correct": 2,
    "explanation": "La banda adicional es 2 × 10⁶ Hz. La potencia adicional es N₀ × ΔB = 4 × 10⁻¹² W."
  },
  {
    "id": "u5-mc-09",
    "lesson": "muestreo-nyquist",
    "tipo": "mc",
    "question": "Un conversor toma 10 000 muestras/s de una señal de banda base. Querés digitalizar una componente de 4 kHz y suprimir una interferencia de 7 kHz. ¿Qué componente debés atenuar antes del muestreo para evitar alias?",
    "options": [
      "La de 4 kHz porque es menor que la frecuencia de Nyquist",
      "La de 7 kHz porque supera la frecuencia de Nyquist de 5 kHz",
      "Ambas porque tienen frecuencia positiva",
      "Ninguna porque las dos están por debajo de 10 kHz"
    ],
    "correct": 1,
    "explanation": "El filtro antialias debe atenuar las componentes por encima de fₛ/2. La de 4 kHz queda dentro de la banda que se desea conservar."
  },
  {
    "id": "u5-mc-10",
    "lesson": "simbolos-y-niveles",
    "tipo": "mc",
    "question": "Un teclado tiene 110 caracteres equiprobables. ¿Qué par distingue la información por pulsación de la longitud mínima de una palabra binaria fija por carácter?",
    "options": [
      "6,78 bits de información y 7 bits de código",
      "7 bits de información y 6 bits de código",
      "110 bits de información y 7 bits de código",
      "6,78 bits de información y 6 bits de código"
    ],
    "correct": 0,
    "explanation": "I = log₂110 ≈ 6,78 bits. Como 2⁶ < 110 ≤ 2⁷, una palabra de longitud fija necesita 7 bits."
  },
];
