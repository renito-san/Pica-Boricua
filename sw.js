// Pica Boricua — service worker de producción (picaboricua.com).
// La caché v12 fuerza el refresco tras el PAQUETE DE ARREGLOS de la
// auditoría 2026-12-28: la carrera se dibuja en un canvas (la capa
// DOM no sostenía los frames), el juez corre en un Worker con su
// veredicto reutilizado (fuera el congelamiento al correr), el
// crucero se rebalanceó a 7.5 s con la definición intacta, settle
// e hitstop en las paradas, celebración por múltiplo con conteo
// del premio, y la orientación quedó SOLO en landscape (sin
// puerta ni aviso: portrait auto-rota a la vista girada canónica).
// CAMBIO DE INSTALACIÓN (punto 11 de la auditoría): el install ya
// NO espera los fetches cross-origin a picaboricua.com — solo
// precarga los assets locales y activa; los binarios de producción
// se cachean en segundo plano tras la activación, sin bloquearla,
// y el manejador fetch los sigue sirviendo al vuelo si aún no
// están guardados. puerta.webp sale de la precarga (la puerta ya
// no existe) y logo.webp también (se carga diferido, solo en la
// primera visita, y se cachea al vuelo cuando se pide).
// Las NAVEGACIONES van network-first (la página siempre se pide a
// la red primero; la caché solo responde sin conexión) y los
// assets cache-first. La caché es propia de este origen.
// La v13 fuerza el refresco tras el ARREGLO DEL VIEWPORT HOSTIL:
// la escala de la etapa ya no se deriva del tamaño de #game
// (dimensionado con 100dvh/100vw — en el WKWebView de la app de
// Muse esas unidades quedan resueltas contra un viewport
// inicial de ~980 y la etapa se veía ~2.5× recortada) sino del
// viewport medido en JS (visualViewport/innerWidth), con las
// cajas fijadas en px y re-ajuste en resize/orientationchange/
// visualViewport.resize/pageshow/load más pases diferidos.
// La v14 fuerza el refresco tras la CORRECCIÓN DEL RIEL: la
// elipse de la pista se reconstruyó desde la medición de la
// pintura base (centro 970,498 · borde exterior 232×65.4 ·
// carriles en los centros de las bandas verdes pintadas) — la
// heredada venía de otra base y los caballos corrían fuera de
// su riel. El juez y los resultados no cambian; cambia dónde
// se dibuja la carrera.
// La v15 fuerza el refresco tras la CORRECCIÓN TRIPLE de
// René: (1) LANDSCAPE ÚNICAMENTE — una sola presentación, la
// escena integrada tal cual en toda configuración; el modo
// compacto salió del código; (2) el anuncio de la jugada
// nombra LA CELDA TOCADA (la matriz 24×4 probó que conjunto,
// resaltado y fichas siempre coincidieron, pero la cuarta y
// Bajando se anunciaban por otra casilla); (3) la placa
// numerada va SOBRE el caballo (su centro caía en ρ≈250–277,
// fuera del disco de 232) y la oclusión del piquero se trazó
// desde su intrusión medida en la pintura (x≈732–895).
// La v16 fuerza el refresco tras el INTERCAMBIO DE NOMBRES
// de René (2026-12-28, con su «Sí» expreso): la COLUMNA de
// 4 que cruza el tablero es «BAJANDO» y el BLOQUE 2×2 es
// «A LA CUARTA» — el juego los traía al revés desde su
// origen. Los conjuntos, el ancla y el dinero no cambian;
// solo los nombres, en los letreros, el globo, la tiza, el
// cuaderno y la ayuda.
// La v17 fuerza el refresco tras la OCLUSIÓN RECONSTRUIDA
// del piquero: la de la v15 solo trazaba su intrusión
// DENTRO del disco (nada sobre y≈434) y los caballos — que
// se alzan sobre el borde en el arco superior-izquierdo,
// donde TODAS las paradas caen por la fórmula del sorteo —
// le cruzaban la quijada y la cara (fuga medida: 1,014
// píxeles de caballo sobre su silueta, caja x 739–818 ·
// y 424–458). El polígono nuevo traza su silueta COMPLETA
// sobre la pintura en juego (escena.webp): cabeza, cara,
// cuello, torso, brazo y manigueta.
// La v18 fuerza el refresco tras la PRESENTACIÓN FIJA de
// René (2026-12-28, jugando la v17): «Quiero permanecer en la
// pantalla grande todo el tiempo — no se ponga pequeña cuando
// viro el teléfono.» La presentación queda fija: una sola —
// la vista girada grande (+90°) — con la escala calculada UNA
// vez desde la pantalla física completa (screen por max/min),
// nunca del viewport; nada se recalcula al girar (fuera la
// vista nativa de lado, el rot-neg y todo listener de
// re-ajuste: virar ya no encoge ni recompone nada).
// La v19 fuerza el refresco tras el ARREGLO DE LA PASTILLA
// (aprobado por René, 2026-12-28, jugando la v18): la pastilla
// La pastilla de marca vivía a 16 px de etapa del borde que en
// la vista girada es el borde derecho del teléfono y el
// viewport visible del navegador dentro de la app — unos px
// más estrecho que la pantalla física — se la comía («se lee
// la marca cortada y el resto queda fuera», verificado en su
// grabación fotograma a fotograma). La pastilla baja a
// top:330 de la etapa, con margen real desde la esquina y sin
// cubrir tablero, pizarrita ni anillo. Nada más cambia: la
// presentación fija, el juez, la oclusión, el riel y los
// nombres quedan byte a byte como estaban.
// La v20 fuerza el refresco tras la FORMA FINAL de René
// (2026-12-28, anotando su captura de la v18/v19): «Que el
// juego se vea en full screen en landscape todo el tiempo.
// Que no haya ningún cambio para portrait ni nada.» La vista
// girada MUERE y con ella la presentación fija desde la
// pantalla física — que dejaba el juego muy abajo, con las
// fichas de $30 y el ¡A CORRER! cortados por la barra del
// navegador, la pastilla comida otra vez y la vista al revés
// al girar. La etapa queda landscape NATIVA, sin rotación
// CSS ni ramas de orientación, ajustada por fitStage()
// contra la VENTANA VISIBLE (visualViewport con las guardas
// de la v13) y centrada en los dos ejes, con re-ajuste al
// girar y al moverse el cromo: acostado llena el área
// visible; vertical queda la misma etapa acostada al centro,
// sin avisos ni puertas. Fullscreen al primer toque donde la
// API exista y metas de standalone para el icono de pantalla
// de inicio. El juez, el riel, la oclusión y los nombres no
// cambian.
// La v21 fuerza el refresco tras el ARREGLO DEL PARPADEO
// NEGRO al salir de la definición (René, 2026-12-28,
// grabación de la v20 medida fotograma a fotograma: la
// etapa en negro ~0.8 s antes de volver a la vista ancha).
// La causa: el zoom era una transition CSS sobre #zoomWrap;
// al salir, el bucle de dibujo ya había parado y la
// transición animaba una capa estática y gigante cuyo
// raster el WebView del teléfono descartaba a mitad de
// camino — hasta el re-raster se veía el fondo #000 de
// .stage. El zoom ahora lo conduce el propio bucle de
// dibujo en las dos direcciones (transform en línea por
// frame, misma duración y curva), con el canvas
// repintándose durante toda la salida y la capa residente
// (will-change): las condiciones de la entrada, que nunca
// parpadeó. La forma v20, el juez, el riel, la oclusión y
// los nombres no cambian.
// La v22 fuerza el refresco tras la VERSIÓN COMPLETA
// (2026-12-30): la competencia en línea (Supabase) y la analítica
// (GoatCounter) de la v16 quedan RECONECTADOS en la escena —
// módulo de competencia verbatim del vivo con su interfaz en el
// pliegue del cuaderno, eventos de GoatCounter en los mismos
// puntos del vivo y los contadores locales vivos. Es la
// candidata a reemplazar al juego vivo en picaboricua.com
// cuando René dé su veredicto jugándola. La forma, el juez,
// el riel, la oclusión, los nombres y el sonido no cambian.
// La v23 fuerza el refresco tras la VERSIÓN SIMPLE
// (2027-01-01): la competencia en línea y los puntos de la casa
// SALEN por completo (la app se queda con la apuesta y el
// dinero) y entra el TUTORIAL de primera vez que señala la
// mesa paso a paso. La forma, el juez, el riel, la oclusión,
// los nombres, el sonido y la analítica no cambian.
// La v23.1 (2027-01-01) simplifica el resultado de la
// carrera: el panel y el globo ya no enumeran a los que
// quedaron cerca de la línea ni a los que se pasaron; quedan
// el ganador, tu jugada, el saldo y el historial.
// La v23.3 (2027-01-01) añade el MENSAJE DE INSTALACIÓN
// entre la bienvenida y el tutorial: en el primer flujo, una
// tarjeta guía al jugador a guardar la app en su pantalla de
// inicio, con los pasos de su plataforma (iPhone o Android).
// Una sola vez (picaspr_instalar_v1); en standalone o en
// escritorio no sale.
// La v23.4 (2027-01-01) desacopla ese mensaje del tutorial:
// sale una vez ante todo jugador que no lo haya visto, nuevo
// o veterano (antes solo lo veía quien tampoco había visto
// el tutorial), y la variante de iPhone añade la nota de
// Safari — fuera de Safari, iOS no ofrece «Añadir a pantalla
// de inicio» en la hoja de Compartir.
// La v23.5 (2027-01-01) es el ARREGLO DE RAÍZ de René
// («arréglalo, no hagas unos parches»): con la v23.4 ya en
// vivo, la pantalla siguió sin salirle en su iPhone. Dos
// frentes. (1) La guía de instalación queda PERMANENTE y
// REABRIBLE: «¿Cómo se juega?» gana la entrada «Lleva la
// caseta en tu teléfono», que abre la tarjeta cuando el
// jugador quiera, sin depender de la aparición automática
// de una sola vez (frágil por diseño: marcas locales y la
// ventana exacta de la actualización). En standalone la
// entrada no se pinta. (2) TOMA DE CONTROL: este SW ya
// traía skipWaiting + clients.claim y navegaciones
// network-first — la pieza que faltaba estaba en la página,
// que solo registraba el SW y dejaba el descubrimiento de
// la versión nueva al chequeo propio del navegador (que
// puede reutilizar el sw.js de su caché HTTP por horas).
// La página ahora pide registration.update() al cargar y
// en cada pageshow, y se recarga una sola vez, con guarda,
// cuando una versión nueva toma el control a mitad de
// sesión (y también cuando el navegador restaura la vista
// desde su memoria: pageshow persistido, la vista congelada
// que a René le sobrevivió a dos publicaciones). La nota de
// iPhone se corrige con la evidencia de su grabación: la
// opción SÍ puede estar en la hoja de Compartir de otra
// app, escondida bajo «Ver más» — la nota manda buscarla
// ahí primero y deja Safari como reserva. Enmienda del
// mismo día (decisión de René): el mensaje de instalación
// enseña las DOS plataformas juntas, en dos secciones
// rotuladas («En iPhone» / «En Android») — la del jugador
// primero y marcada «TU TELÉFONO», la nota pegada a la
// sección de iPhone — y es UNA sola versión del mensaje
// en toda la app, la misma que abre la entrada permanente
// de «¿Cómo se juega?». El esquema de cachés no cambia:
// mismo nombre por versión, la nueva precarga lo suyo
// como las anteriores.
// La v23.6 (2027-01-01) fuerza el refresco tras las
// INSTRUCCIONES DE ENTRADA de René (dictadas con fotos):
// la bienvenida sale SIEMPRE en cada carga (la marca
// picaspr_bienvenida_v2 deja de ser puerta) y la tarjeta
// de instalación sale SIEMPRE tras ella en el flujo del
// navegador de teléfono (la puerta de una sola vez de
// picaspr_instalar_v1 sale; en standalone sigue
// suprimida) — orden cerrado: bienvenida → instalación →
// escena, con el tutorial de primera vez detrás de las
// dos tarjetas. Y entra el AVISO DE LANDSCAPE: con la
// escena activa y el teléfono en vertical, una pantalla
// de la casa recomienda girar («Gira tu teléfono»), sin
// botón de cerrar, y se quita sola al llegar el landscape
// — instrucción nueva que DEROGA la línea de la spec del
// 2026-12-28 «sin avisos de giro»; la presentación de la
// escena no cambia. Las esquinas blancas del logo en las
// dos tarjetas se recortan por CSS (el asset no se toca).
// El motor, el juez, el sonido y la analítica no cambian.
// La v23.7 (2027-01-02) fuerza el refresco tras el paquete
// «A JUGAR MÁS» aprobado por René, montado sobre la v23.6
// SIN tocar su flujo de entrada: «Repetir jugada» que
// RE-COMPONE la jugada anterior y la deja puesta (ya no
// la corre al tocarla, y se ofrece solo con jugada
// anterior y saldo que la cubra); la caja de toque de las
// fichas de monto al mínimo de 48×48 px CSS en el teléfono
// landscape; «Compartir mi gane» tras ganar (imagen de
// canvas de la casa, Web Share con archivo o WhatsApp, y
// el evento GoatCounter «compartir»); los tres datos
// curiosos verificados en el repertorio ambiental del
// Piquero; la regla del poste enseñada en el resultado
// con una línea del resultado real; y las ocho frases
// nuevas del Piquero (seis verbatim, dos como plantilla
// con el número real). El motor, el juez y el sonido no
// cambian.
// La v23.7.1 (2027-01-02) fuerza el refresco tras la
// CORRECCIÓN DE LOS DOS DESTELLOS que René cazó en su
// grabación de la v23.7 en prueba: las entregas entre
// tarjetas de la entrada ahora montan la cobertura
// siguiente antes de levantar la actual (cobertura
// continua, sin temporizadores ni escena desnuda entre
// tarjetas), y el aviso de landscape gana PRIORIDAD sobre
// el tutorial por decisión suya del mismo día («La
// pantalla de gira del teléfono se queda hasta que gires
// el teléfono»): terminadas las tarjetas, en portrait el
// aviso está arriba y se queda, el tutorial pendiente no
// arranca hasta girar, y al volver a vertical a mitad de
// tutorial o de escena el aviso regresa y todo continúa
// intacto al acostarlo. Nada más cambia.
// La v23.7.3 (2027-01-02) fuerza el refresco tras la
// CAMA DE BULLICIO pedida por René («no escucho el
// bullicio de la gente»): entra bullicio.mp3 — el loop
// de 30 s sin costura de las grabaciones CC0 de las
// piezas (gente-A de eguobyte y gente-B de SoundSnap,
// CC0 1.0) — que la página suena de fondo en toda la
// escena por una vía WebAudio propia, fuera del bloque
// PicaSnd, subiendo gradual en la carrera y agachándose
// bajo la voz del piquero. El archivo entra a la
// precarga local para que la cama suene también sin
// conexión. El motor, el juez, el flujo de entrada y
// el resto del sonido no cambian.

const CACHE_NAME = "pica-escena-prototipo-v23-7-3";
const PROD = "https://picaboricua.com/";
const LOCAL_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./escena.webp",
  "./caballo.webp",
  "./bullicio.mp3"
];
const PROD_ASSETS = [
  "icon-192.png",
  "icon-512.png",
  "apple-touch-icon.png",
  "sonidos/manigueta.wav",
  "sonidos/tac.wav",
  "sonidos/moneda.wav",
  "sonidos/toc.wav",
  "sonidos/victoria.wav",
  "sonidos/derrota.wav"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(LOCAL_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
  // Segundo plano, SIN bloquear la activación: cada binario de
  // producción se guarda bajo SU URL local (el motor pide
  // "sonidos/tac.wav" y la caché responde sin tocar la red). Si un
  // fetch falla, el manejador fetch lo sirve al vuelo como siempre.
  caches.open(CACHE_NAME).then((cache) => {
    PROD_ASSETS.forEach((path) => {
      fetch(PROD + path).then((resp) => {
        if (resp && resp.ok) {
          return cache.put(new URL(path, self.registration.scope).toString(), resp);
        }
      }).catch(() => {});
    });
  }).catch(() => {});
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  // Navegaciones: NETWORK-FIRST. La página se pide siempre a la red
  // primero y la respuesta fresca refresca la caché; la copia cacheada
  // solo se sirve cuando no hay conexión. Ninguna copia vieja del
  // index puede servirse habiendo red.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then((response) => {
        if (response && response.status === 200 && new URL(request.url).origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => caches.match(request, { ignoreSearch: true })
        .then((cached) => cached || caches.match("./index.html")))
    );
    return;
  }
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.status === 200 && new URL(request.url).origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => {
        // Sin caché ni red: si es un binario conocido, se pide a producción.
        const url = new URL(request.url);
        const rel = url.pathname.split("/").slice(-2).join("/");
        const hit = PROD_ASSETS.find((p) => url.pathname.endsWith("/" + p) || rel === p);
        if (hit) return fetch(PROD + hit);
        if (request.mode === "navigate") return caches.match("./index.html");
        return Response.error();
      });
    })
  );
});
