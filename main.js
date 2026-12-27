const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Coordenadas exactas del local en Felipe Carrillo Puerto, Q. Roo
const COORDENADAS_UBICACION = "19.57460,-88.03575";

const coordsLimpias = COORDENADAS_UBICACION.replace(/\s+/g, "");
const tieneCoordenadasValidas = /^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/.test(coordsLimpias);

const DIRECCION_OFICIAL =
  "C. 61 1487, Francisco May, 77240 Felipe Carrillo Puerto, Q.R.";

const URL_UBICACION_MAPS = tieneCoordenadasValidas
  ? `https://www.google.com/maps/search/?api=1&query=${coordsLimpias}`
  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DIRECCION_OFICIAL)}`;

// WhatsApp de la encargada (código de país + 10 dígitos, sin espacios ni símbolos)
const TELEFONO_WHATSAPP = "529838094761";
const MENSAJE_WHATSAPP =
  "Hola Lupita, me gustaría consultar información sobre alguno de tus productos.";

const URL_WHATSAPP = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(
  MENSAJE_WHATSAPP
)}`;

// Sincronizar enlace de la marca con la ubicación exacta
const enlaceMarcaUbicacion = document.getElementById("enlace-marca-ubicacion");
if (enlaceMarcaUbicacion) {
  enlaceMarcaUbicacion.href = URL_UBICACION_MAPS;
}

// Referencias de la interfaz
const btnMenuMovil = document.getElementById("btn-menu-movil");
const menuNavegacion = document.getElementById("menu-navegacion");
const botonesNav = document.querySelectorAll(".nav-btn");
const btnTema = document.getElementById("btn-tema");

const tituloSeccion = document.getElementById("titulo-seccion");
const badgeEstado = document.getElementById("badge-estado");
const contenidoSeccion = document.getElementById("contenido-seccion");

// Contenido de los módulos
const seccionesInfo = {
  "Inicio": {
    badge: "",
    html: `
      <div class="faq-lista">
        <article class="faq-item">
          <h3>¿Qué es Bellos Momentos Joyeria?</h3>
          <p>Es un pequeño emprendimiento local en Felipe Carrillo Puerto, Quintana Roo, dedicado a la venta de bisutería y accesorios diseñados para acompañar celebraciones, regalos y el día a día con piezas accesibles, femeninas y llenas de estilo.</p>
        </article>
        <article class="faq-item">
          <h3>¿Por qué se llama Bellos Momentos Joyeria?</h3>
          <p>...</p>
        </article>
        <article class="faq-item">
          <h3>Objetivo del Portal Web</h3>
          <p>Mostrar el catálogo de bisutería, facilitar pedidos y consultas personalizadas, compartir novedades de temporada y dar a conocer la historia y ubicación del emprendimiento.</p>
        </article>
      </div>
    `
  },

  "Contacto y Ubicación": {
    badge: "",
    html: `
      <div class="faq-lista">
        <article class="faq-item">
          <h3>Nombre de la encargada</h3>
          <p>Lupita</p>
          <h3>Número de contacto</h3>
          <p>983 809 4761</p>
          <h3>Dirección</h3>
          <p>C. 61 1487, Francisco May, 77240 Felipe Carrillo Puerto, Q.R.</p>
        </article>
      </div>
      <div class="acciones-fila" style="margin-top:0.9rem;">
        <a
          id="btn-mapa-ubicacion"
          href="${URL_UBICACION_MAPS}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-accion btn-acento-rosa"
        >🧭 Ver ubicación en Google Maps</a>
        <a
          id="btn-whatsapp"
          href="${URL_WHATSAPP}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-accion btn-acento-rosa"
        >💬 Contactar</a>
      </div>
    `
  }
};

// Recuperar sección y tema guardados previamente
const seccionGuardada = localStorage.getItem("bellos_momentos_joyeria_seccion_actual");
let seccionActual = seccionesInfo[seccionGuardada] ? seccionGuardada : "Inicio";
let modoClaro = localStorage.getItem("bellos_momentos_joyeria_modo_claro") === "true";

let tiempo = 0;
let anchoPantalla = window.innerWidth;
let altoPantalla = window.innerHeight;

if (modoClaro) {
  document.body.classList.add("modo-claro");
  if (btnTema) btnTema.textContent = "Modo Oscuro";
}

function mostrarSeccion(nombreSeccion) {
  const datos = seccionesInfo[nombreSeccion];
  if (!datos) return;

  seccionActual = nombreSeccion;
  localStorage.setItem("bellos_momentos_joyeria_seccion_actual", nombreSeccion);

  botonesNav.forEach((b) => {
    b.classList.toggle("activo", b.dataset.seccion === nombreSeccion);
  });

  if (tituloSeccion) tituloSeccion.textContent = nombreSeccion;
  if (badgeEstado) {
    badgeEstado.textContent = datos.badge;
    badgeEstado.style.display = datos.badge ? "inline-block" : "none";
  }
  if (contenidoSeccion) contenidoSeccion.innerHTML = datos.html;
}

mostrarSeccion(seccionActual);

function redimensionar() {
  const dpr = window.devicePixelRatio || 1;
  anchoPantalla = window.innerWidth;
  altoPantalla = window.innerHeight;

  canvas.width = anchoPantalla * dpr;
  canvas.height = altoPantalla * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", redimensionar);
window.addEventListener("orientationchange", redimensionar);
redimensionar();

// 1. Navegación entre botones
botonesNav.forEach((boton) => {
  boton.addEventListener("click", () => {
    mostrarSeccion(boton.dataset.seccion);
    if (menuNavegacion) menuNavegacion.classList.remove("abierto");
  });
});

// 2. Menú móvil
if (btnMenuMovil && menuNavegacion) {
  btnMenuMovil.addEventListener("click", () => {
    menuNavegacion.classList.toggle("abierto");
  });
}

// 3. Modo Claro / Oscuro
if (btnTema) {
  btnTema.addEventListener("click", () => {
    modoClaro = !modoClaro;
    localStorage.setItem("bellos_momentos_joyeria_modo_claro", modoClaro);
    document.body.classList.toggle("modo-claro", modoClaro);
    btnTema.textContent = modoClaro ? "Modo Oscuro" : "Modo Claro";
  });
}

// =========================================================
// 4. BUCLE PRINCIPAL DE ANIMACIÓN
// =========================================================
const nubesNeblina = [
  { baseX: 0.22, baseY: 0.28, radioX: 0.48, velX: 0.18, velY: 0.12, fase: 0.0, color: "A" },
  { baseX: 0.78, baseY: 0.32, radioX: 0.52, velX: -0.15, velY: 0.14, fase: 1.7, color: "B" },
  { baseX: 0.35, baseY: 0.76, radioX: 0.56, velX: 0.13, velY: -0.16, fase: 3.1, color: "B" },
  { baseX: 0.72, baseY: 0.72, radioX: 0.50, velX: -0.19, velY: -0.11, fase: 4.5, color: "A" },
  { baseX: 0.52, baseY: 0.50, radioX: 0.44, velX: 0.11, velY: 0.09, fase: 2.4, color: "A" },
  { baseX: 0.15, baseY: 0.60, radioX: 0.42, velX: 0.16, velY: -0.10, fase: 5.2, color: "B" }
];

const nubesAmanecer = [
  {
    yRatio: 0.17,
    speed: 0.011,
    startOffset: 0.05,
    scale: 1.15,
    tono: "A",
    lobulos: [
      [-0.46, 0.08, 0.22, 0.14],
      [-0.24, -0.05, 0.28, 0.20],
      [0.02, -0.11, 0.33, 0.23],
      [0.27, -0.02, 0.25, 0.17],
      [0.48, 0.09, 0.20, 0.12]
    ]
  },
  {
    yRatio: 0.34,
    speed: 0.0085,
    startOffset: 0.58,
    scale: 1.32,
    tono: "B",
    lobulos: [
      [-0.52, 0.10, 0.24, 0.15],
      [-0.28, -0.04, 0.31, 0.21],
      [-0.03, -0.14, 0.36, 0.25],
      [0.22, -0.06, 0.30, 0.20],
      [0.44, 0.06, 0.23, 0.15],
      [0.60, 0.12, 0.18, 0.10]
    ]
  },
  {
    yRatio: 0.55,
    speed: 0.013,
    startOffset: 0.30,
    scale: 1.06,
    tono: "A",
    lobulos: [
      [-0.44, 0.09, 0.21, 0.13],
      [-0.19, -0.06, 0.29, 0.20],
      [0.08, -0.09, 0.31, 0.21],
      [0.34, 0.03, 0.24, 0.15],
      [0.54, 0.11, 0.18, 0.11]
    ]
  },
  {
    yRatio: 0.74,
    speed: 0.0095,
    startOffset: 0.82,
    scale: 1.24,
    tono: "B",
    lobulos: [
      [-0.50, 0.11, 0.23, 0.14],
      [-0.25, -0.03, 0.30, 0.20],
      [0.01, -0.12, 0.35, 0.24],
      [0.26, -0.04, 0.27, 0.18],
      [0.50, 0.09, 0.21, 0.13]
    ]
  },
  {
    yRatio: 0.89,
    speed: 0.012,
    startOffset: 0.44,
    scale: 1.10,
    tono: "A",
    lobulos: [
      [-0.42, 0.08, 0.22, 0.13],
      [-0.15, -0.06, 0.30, 0.19],
      [0.14, -0.05, 0.28, 0.18],
      [0.42, 0.07, 0.20, 0.12]
    ]
  }
];

const nubeCanvas = document.createElement("canvas");
const nubeCtx = nubeCanvas.getContext("2d");

function crearEstrellasIrregulares(cantidad = 78) {
  const lista = [];
  let intentos = 0;

  while (lista.length < cantidad && intentos < cantidad * 25) {
    intentos++;
    const x = Math.random();
    const y = Math.random();
    const distMin = 0.045 + Math.random() * 0.03;

    const muyCerca = lista.some((e) => Math.hypot(e.x - x, e.y - y) < distMin);
    if (muyCerca && intentos < cantidad * 12) continue;

    const puntas = 4 + Math.floor(Math.random() * 3);
    const radiosPuntas = Array.from({ length: puntas }, () => ({
      exterior: 0.65 + Math.random() * 0.95,
      interior: 0.22 + Math.random() * 0.28,
      anguloOffset: (Math.random() - 0.5) * 0.35
    }));

    lista.push({
      x,
      y,
      tamano: 1.6 + Math.pow(Math.random(), 2.2) * 4.4,
      rotacionBase: Math.random() * Math.PI * 2,
      velRotacion: (Math.random() - 0.5) * 0.022,
      velTitileoLento: 1.3 + Math.random() * 2.1,
      velTitileoRapido: 4.5 + Math.random() * 6.5,
      faseLenta: Math.random() * Math.PI * 2,
      faseRapida: Math.random() * Math.PI * 2,
      pulsoOffset: Math.random() * 120,
      tono: Math.random() < 0.55 ? "A" : "B",
      puntas,
      radiosPuntas
    });
  }

  return lista;
}

const estrellas = crearEstrellasIrregulares(78);

function calcularTitileo(estrella, tiempoActual) {
  const ondaLenta = 0.5 + 0.5 * Math.sin(tiempoActual * estrella.velTitileoLento + estrella.faseLenta);
  const ondaRapida = 0.5 + 0.5 * Math.sin(tiempoActual * estrella.velTitileoRapido + estrella.faseRapida);

  const ciclo = (tiempoActual * 1.4 + estrella.pulsoOffset) % 18;
  const rafaga = ciclo < 1.2 ? Math.sin((ciclo / 1.2) * Math.PI) : 0;

  const brillo = Math.min(1.25, 0.14 + ondaLenta * 0.52 + ondaRapida * 0.28 + rafaga * 0.45);
  const escala = 0.72 + ondaLenta * 0.28 + ondaRapida * 0.18 + rafaga * 0.36;

  return { brillo, escala };
}

function dibujarEstrellaIrregular(estrella, tiempoActual, titileo) {
  const { brillo, escala } = titileo;
  const px = estrella.x * anchoPantalla;
  const py = estrella.y * altoPantalla;
  const rotacion = estrella.rotacionBase + tiempoActual * estrella.velRotacion;
  const tamanoActual = estrella.tamano * escala;

  const haloRadio = tamanoActual * (3.2 + brillo * 1.4);
  const halo = ctx.createRadialGradient(px, py, 0, px, py, haloRadio);
  if (estrella.tono === "A") {
    halo.addColorStop(0, `rgba(244, 148, 192, ${Math.min(0.75, 0.45 * brillo)})`);
    halo.addColorStop(1, "rgba(244, 148, 192, 0)");
  } else {
    halo.addColorStop(0, `rgba(228, 134, 186, ${Math.min(0.68, 0.38 * brillo)})`);
    halo.addColorStop(1, "rgba(228, 134, 186, 0)");
  }
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(px, py, haloRadio, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(rotacion);

  ctx.beginPath();
  const totalVertices = estrella.puntas * 2;
  for (let i = 0; i < totalVertices; i++) {
    const idxPunta = Math.floor(i / 2);
    const info = estrella.radiosPuntas[idxPunta];
    const esExterior = i % 2 === 0;
    const angulo = (i / totalVertices) * Math.PI * 2 + (esExterior ? info.anguloOffset : 0);
    const r = tamanoActual * (esExterior ? info.exterior : info.interior);
    const vx = Math.cos(angulo) * r;
    const vy = Math.sin(angulo) * r;

    if (i === 0) ctx.moveTo(vx, vy);
    else ctx.lineTo(vx, vy);
  }
  ctx.closePath();

  ctx.fillStyle =
    estrella.tono === "A"
      ? `rgba(248, 162, 202, ${Math.min(1, 0.96 * brillo)})`
      : `rgba(234, 144, 196, ${Math.min(1, 0.92 * brillo)})`;
  ctx.fill();
  ctx.restore();
}

function dibujarNubeAmanecer(nube, tiempoActual) {
  const anchoNube = Math.max(320, anchoPantalla * 0.44 * nube.scale);
  const altoNube = anchoNube * 0.56;
  const recorrido = anchoPantalla + anchoNube * 1.4;
  const progreso = ((tiempoActual * nube.speed + nube.startOffset) % 1 + 1) % 1;
  const cx = -anchoNube * 0.7 + progreso * recorrido;
  const cy = altoPantalla * nube.yRatio + Math.sin(tiempoActual * 0.45 + nube.startOffset * 12) * 12;

  const w = Math.ceil(anchoNube);
  const h = Math.ceil(altoNube);
  if (nubeCanvas.width !== w || nubeCanvas.height !== h) {
    nubeCanvas.width = w;
    nubeCanvas.height = h;
  }

  nubeCtx.clearRect(0, 0, w, h);
  nubeCtx.globalCompositeOperation = "source-over";

  const esCoral = nube.tono === "A";
  const luzRgb = esCoral ? "248, 202, 178" : "232, 186, 212";
  const medioRgb = esCoral ? "216, 126, 114" : "164, 102, 152";
  const sombraRgb = esCoral ? "172, 92, 98" : "118, 68, 124";

  const baseY = h * 0.68;
  nubeCtx.beginPath();
  nubeCtx.moveTo(w * 0.08, baseY);
  nubeCtx.lineTo(w * 0.92, baseY);
  nubeCtx.quadraticCurveTo(w * 0.96, h * 0.52, w * 0.80, h * 0.45);
  nubeCtx.bezierCurveTo(w * 0.72, h * 0.16, w * 0.45, h * 0.14, w * 0.34, h * 0.36);
  nubeCtx.bezierCurveTo(w * 0.20, h * 0.24, w * 0.06, h * 0.44, w * 0.08, baseY);
  nubeCtx.closePath();

  const gradCuerpo = nubeCtx.createLinearGradient(0, h * 0.15, 0, baseY);
  gradCuerpo.addColorStop(0, `rgba(${luzRgb}, 0.56)`);
  gradCuerpo.addColorStop(0.58, `rgba(${medioRgb}, 0.44)`);
  gradCuerpo.addColorStop(1, `rgba(${sombraRgb}, 0.32)`);
  nubeCtx.fillStyle = gradCuerpo;
  nubeCtx.fill();

  for (const [dx, dy, rx, ry] of nube.lobulos) {
    const lx = w * (0.5 + dx * 0.78);
    const ly = h * (0.56 + dy * 1.15);
    const radX = w * rx * 0.65;
    const radY = h * ry * 0.75;

    const gradLobulo = nubeCtx.createRadialGradient(lx, ly - radY * 0.2, radY * 0.1, lx, ly, Math.max(radX, radY));
    gradLobulo.addColorStop(0, `rgba(${luzRgb}, 0.34)`);
    gradLobulo.addColorStop(0.65, `rgba(${medioRgb}, 0.16)`);
    gradLobulo.addColorStop(1, `rgba(${medioRgb}, 0)`);

    nubeCtx.fillStyle = gradLobulo;
    nubeCtx.beginPath();
    nubeCtx.ellipse(lx, ly, radX, radY, 0, 0, Math.PI * 2);
    nubeCtx.fill();
  }

  nubeCtx.globalCompositeOperation = "destination-in";
  const maskX = nubeCtx.createLinearGradient(0, 0, w, 0);
  maskX.addColorStop(0, "rgba(0,0,0,0)");
  maskX.addColorStop(0.18, "rgba(0,0,0,1)");
  maskX.addColorStop(0.82, "rgba(0,0,0,1)");
  maskX.addColorStop(1, "rgba(0,0,0,0)");
  nubeCtx.fillStyle = maskX;
  nubeCtx.fillRect(0, 0, w, h);

  const maskY = nubeCtx.createLinearGradient(0, 0, 0, h);
  maskY.addColorStop(0, "rgba(0,0,0,0)");
  maskY.addColorStop(0.22, "rgba(0,0,0,1)");
  maskY.addColorStop(0.84, "rgba(0,0,0,0.85)");
  maskY.addColorStop(1, "rgba(0,0,0,0)");
  nubeCtx.fillStyle = maskY;
  nubeCtx.fillRect(0, 0, w, h);

  ctx.drawImage(nubeCanvas, cx - w / 2, cy - h / 2);
}

function animar() {
  tiempo += 0.008;

  const gradienteBase = ctx.createLinearGradient(0, 0, anchoPantalla, altoPantalla);
  if (modoClaro) {
    gradienteBase.addColorStop(0, "#f4e6de");
    gradienteBase.addColorStop(0.52, "#edd2c8");
    gradienteBase.addColorStop(1, "#dfd0e2");
  } else {
    gradienteBase.addColorStop(0, "#140e12");
    gradienteBase.addColorStop(0.5, "#1f151b");
    gradienteBase.addColorStop(1, "#171018");
  }
  ctx.fillStyle = gradienteBase;
  ctx.fillRect(0, 0, anchoPantalla, altoPantalla);

  if (modoClaro) {
    const solX = anchoPantalla * 0.16;
    const solY = altoPantalla * 0.16;
    const solRadio = Math.max(anchoPantalla, altoPantalla) * 0.56;
    const haloAmanecer = ctx.createRadialGradient(solX, solY, 0, solX, solY, solRadio);
    haloAmanecer.addColorStop(0, "rgba(245, 204, 168, 0.34)");
    haloAmanecer.addColorStop(0.45, "rgba(232, 166, 146, 0.14)");
    haloAmanecer.addColorStop(1, "rgba(232, 166, 146, 0)");
    ctx.fillStyle = haloAmanecer;
    ctx.fillRect(0, 0, anchoPantalla, altoPantalla);

    for (const nube of nubesAmanecer) {
      dibujarNubeAmanecer(nube, tiempo);
    }
  } else {
    ctx.save();
    ctx.globalCompositeOperation = "screen";

    const escalaMax = Math.max(anchoPantalla, altoPantalla);

    for (const nube of nubesNeblina) {
      const offsetX = Math.sin(tiempo * nube.velX + nube.fase) * anchoPantalla * 0.14;
      const offsetY = Math.cos(tiempo * nube.velY + nube.fase * 1.3) * altoPantalla * 0.12;

      const cx = anchoPantalla * nube.baseX + offsetX;
      const cy = altoPantalla * nube.baseY + offsetY;
      const radio = escalaMax * (nube.radioX + Math.sin(tiempo * 0.6 + nube.fase) * 0.05) * 0.62;

      const grad = ctx.createRadialGradient(cx, cy, radio * 0.04, cx, cy, radio);

      if (nube.color === "A") {
        grad.addColorStop(0, "rgba(218, 122, 166, 0.24)");
        grad.addColorStop(0.55, "rgba(218, 122, 166, 0.08)");
        grad.addColorStop(1, "rgba(218, 122, 166, 0)");
      } else {
        grad.addColorStop(0, "rgba(128, 62, 118, 0.28)");
        grad.addColorStop(0.55, "rgba(128, 62, 118, 0.10)");
        grad.addColorStop(1, "rgba(128, 62, 118, 0)");
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radio, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const estrella of estrellas) {
      const titileo = calcularTitileo(estrella, tiempo);
      dibujarEstrellaIrregular(estrella, tiempo, titileo);
    }

    ctx.restore();
  }

  requestAnimationFrame(animar);
}

animar();
