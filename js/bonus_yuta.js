/* BONUS YUTA — reglas del desafío (sin dibujo: lo usa js/juego.js y se puede probar aparte).
   Desafío de 90 s entre el Nivel 5 y el Nivel 6 de toda campaña: destruir el patrullero (Chrysler Spirit de la PFA).
   · Vida total 100, repartida en 8 zonas independientes. Un golpe afecta UNA zona y descuenta vida UNA vez (por ataqueId).
   · J (piña) = 4 · K (patada) = 6 de daño base. El exceso de un golpe no pasa a otra zona. Una zona agotada da contacto, no baja vida.
   · Puntaje: 1000 por destruirlo al 100 % + 20 por segundo entero restante (el reloj se congela en el golpe final).
   Todos los valores son configurables en CONFIG. */
(function (global) {
  const CONFIG = {
    duracion: 90,                                // s de reloj desde que se toma el control
    danio: { J: 4, K: 6 },                        // daño base por impacto válido
    factorDanio: 1,                               // v323: daño completo (pedido de Darío: romperlo en el menor tiempo posible)
    puntos: { completo: 1000, porSegundo: 20 },
    vida: { tr: 12, pt: 13, pd: 15, rt: 10, rd: 10, fr: 14, ca: 12, su: 14 },   // reparto base (suma 100)
    multVida: 6,                                  // v326: ×6 (pedido de Darío: 6 a 8 veces más vida, 40–70 s el auto entero) → 600 · medido: ~48 s rápido, ~64 s normal
    /* v324 — SECTORES (pedido de Darío). El golpe cuenta por el LADO del auto donde cae (a cualquier altura) y rompe SOLO las partes
       de ese sector, en orden; lo que sobra pasa a la siguiente DEL MISMO sector, nunca a otro. Sector roto = ahí ya no pasa nada.
       El chasis (parabrisas y sirena) recién se puede romper con los dos sectores rotos, y solo pegándole al CENTRO del auto. */
    sectores: { atras: ['tr', 'rt', 'pt'], adelante: ['fr', 'ca', 'rd', 'pd'], chasis: ['su'] },
    fronteraSector: 548,                          // x del lienzo del auto: < atrás · ≥ adelante (borde entre las dos puertas). v327: se mide en el CUERPO del referente
    // v327: x (lienzo) de cada parte para romper primero la MÁS CERCANA al golpe dentro de su sector
    xParte: { tr: 110, rt: 262, pt: 430, pd: 670, rd: 960, ca: 1230, fr: 1560, su: 990 },
    centro: [560, 1350],                          // v326: x del lienzo del auto: el medio (puertas, techo y parabrisas), único lugar que rompe el chasis
    radioContacto: 7,                             // celdas de grilla (6 px del lienzo c/u) alrededor del punto de contacto
    profundidad: 110                              // px del mundo: distancia máxima entre los pies y la línea del auto
  };
  const ORDEN = ['su', 'ca', 'tr', 'pt', 'pd', 'fr', 'rt', 'rd'];   // prioridad estable de desempate (y orden de dibujo)

  function nuevaPartida(cfg = CONFIG, estadosPorZona = {}) {
    const zonas = {};
    for (const z of ORDEN) { const v = cfg.vida[z] * (cfg.multVida || 1); zonas[z] = { vida: v, max: v, estado: 0, estados: estadosPorZona[z] || 4, golpes: 0 }; }
    return { zonas, restante: cfg.duracion, congelado: null, fin: null, ataques: new Set(), validos: 0, aire: 0, agotados: 0, repetidos: 0, registro: [] };
  }
  // estado visual de una zona según SU daño: 0 intacto · 1 … N−2 intermedios (umbrales parejos) · último = destruido
  function estadoVisual(Z) {
    const perdido = Z.max - Z.vida, n = Z.estados;
    if (Z.vida <= 0) return n - 1;
    if (perdido <= 0) return 0;
    // v328: N estados (puertas 5, parabrisas y sirena 6): los intermedios se reparten parejo → 1 + piso(fracción · (N − 2))
    return Math.min(n - 2, 1 + Math.floor(perdido / Z.max * (n - 2)));
  }
  const totalMax = P => ORDEN.reduce((a, z) => a + P.zonas[z].max, 0);
  const totalPerdido = P => ORDEN.reduce((a, z) => a + (P.zonas[z].max - Math.max(0, P.zonas[z].vida)), 0);
  const porcentaje = P => Math.round(totalPerdido(P) / totalMax(P) * 100);
  const vidaTotal = P => totalMax(P) - totalPerdido(P);
  const destruido = P => ORDEN.every(z => P.zonas[z].vida <= 0);

  // Aplica UN impacto. ataqueId identifica el golpe: el mismo id nunca descuenta dos veces.
  function golpe(P, { ataqueId, boton, zona }, cfg = CONFIG) {
    if (P.fin) return { tipo: 'cerrado' };
    if (ataqueId != null && P.ataques.has(ataqueId)) { P.repetidos++; return { tipo: 'repetido' }; }
    if (ataqueId != null) P.ataques.add(ataqueId);
    if (!zona) { P.aire++; P.registro.push({ ataqueId, boton, tipo: 'aire' }); return { tipo: 'aire' }; }
    const Z = P.zonas[zona];
    if (Z.vida <= 0) { P.agotados++; P.registro.push({ ataqueId, boton, zona, tipo: 'agotada' }); return { tipo: 'agotada', zona }; }
    const base = (cfg.danio[boton] || 0) * (cfg.factorDanio || 1), d = Math.min(base, Z.vida), de = Z.estado;
    Z.vida = +(Z.vida - d).toFixed(4); Z.golpes++; P.validos++;
    Z.estado = estadoVisual(Z);
    const completo = destruido(P);
    if (completo) { P.fin = 'completo'; P.congelado = P.restante; }
    P.registro.push({ ataqueId, boton, zona, tipo: 'danio', danio: d, vida: Z.vida });
    return { tipo: 'danio', zona, danio: d, de, a: Z.estado, zonaDestruida: Z.vida <= 0, completo };
  }
  // v323: golpe a un SECTOR (atrás / adelante). Reparte el daño en orden por las partes vivas; devuelve cada cambio de estado.
  function golpeSector(P, { ataqueId, boton, sector, cx }, cfg = CONFIG) {
    if (P.fin) return { tipo: 'cerrado' };
    if (ataqueId != null && P.ataques.has(ataqueId)) { P.repetidos++; return { tipo: 'repetido' }; }
    if (ataqueId != null) P.ataques.add(ataqueId);
    if (!sector) { P.aire++; P.registro.push({ ataqueId, boton, tipo: 'aire' }); return { tipo: 'aire' }; }
    let cadena = (cfg.sectores[sector] || []).filter(z => P.zonas[z].vida > 0);   // solo las partes de ESE sector
    if (cx != null && cfg.xParte) cadena = cadena.map((z, i) => [z, Math.abs(cfg.xParte[z] - cx), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(a => a[0]);   // v327: la más cercana primero
    let resto = (cfg.danio[boton] || 0) * (cfg.factorDanio || 1); const cambios = []; let total = 0;
    for (const z of cadena) {
      if (resto <= 1e-9) break;
      const Z = P.zonas[z], d = Math.min(resto, Z.vida), de = Z.estado;
      Z.vida = +(Z.vida - d).toFixed(4); Z.golpes++; resto = +(resto - d).toFixed(4); total += d; Z.estado = estadoVisual(Z);
      cambios.push({ zona: z, danio: d, de, a: Z.estado, zonaDestruida: Z.vida <= 0 });
    }
    if (!cambios.length) { P.agotados++; P.registro.push({ ataqueId, boton, sector, tipo: 'agotada' }); return { tipo: 'agotada', sector }; }
    P.validos++;
    const completo = destruido(P); if (completo) { P.fin = 'completo'; P.congelado = P.restante; }
    P.registro.push({ ataqueId, boton, sector, tipo: 'danio', danio: total, cambios: cambios.map(c => c.zona) });
    return { tipo: 'danio', sector, zona: cambios[0].zona, danio: total, cambios, completo };
  }
  const sectorRoto = (P, sector, cfg = CONFIG) => cfg.sectores[sector].every(z => P.zonas[z].vida <= 0);
  // Avanza el reloj (solo mientras se juega). Devuelve true si se agotó en este paso.
  function avanzar(P, dt) {
    if (P.fin) return false;
    P.restante = Math.max(0, P.restante - dt);
    if (P.restante <= 0) { P.fin = 'tiempo'; P.congelado = 0; return true; }
    return false;
  }
  function resultado(P, cfg = CONFIG) {
    const completo = P.fin === 'completo', seg = completo ? Math.floor(P.congelado) : 0;
    const ptsTiempo = seg * cfg.puntos.porSegundo, ptsCompleto = completo ? cfg.puntos.completo : 0;
    return { completo, porcentaje: porcentaje(P), segundos: seg, ptsTiempo, ptsCompleto, total: ptsTiempo + ptsCompleto };
  }
  // Zona en el punto (gx, gy) de la grilla; si cae afuera del auto, la etiqueta más cercana dentro del radio. Empate: ORDEN.
  function zonaEnGrilla(G, gx, gy, radio = CONFIG.radioContacto) {
    const at = (x, y) => (x < 0 || y < 0 || x >= G.ancho || y >= G.alto) ? ' ' : G.datos[y * G.ancho + x];
    const x0 = Math.round(gx), y0 = Math.round(gy), c = at(x0, y0);
    if (c !== ' ') return { zona: ORDEN[+c - 1], dist: 0 };
    let mejor = null;
    for (let dy = -radio; dy <= radio; dy++) for (let dx = -radio; dx <= radio; dx++) {
      const d = Math.hypot(dx, dy); if (d > radio) continue;
      const v = at(x0 + dx, y0 + dy); if (v === ' ') continue;
      const z = ORDEN[+v - 1];
      if (!mejor || d < mejor.dist - 1e-9 || (Math.abs(d - mejor.dist) < 1e-9 && ORDEN.indexOf(z) < ORDEN.indexOf(mejor.zona))) mejor = { zona: z, dist: d };
    }
    return mejor;
  }
  global.BonusYuta = { CONFIG, ORDEN, nuevaPartida, estadoVisual, golpe, golpeSector, sectorRoto, avanzar, resultado, porcentaje, vidaTotal, destruido, zonaEnGrilla };
})(typeof window !== 'undefined' ? window : globalThis);
