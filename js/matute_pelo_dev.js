/* v417 — MATUTE: guardia izquierda y los dos ganchos con el pelo largo (rulos hasta el cuello), SOLO NIVEL DESARROLLADOR (?dev=1).
   Dibujos nuevos de ChatGPT (lienzo 1122 × 1402) convertidos sin pérdida, mismo grupo de escala (V298: el alto del dibujo es el mismo
   que el anterior) y ubicados apoyando los pies donde estaban los anteriores (sin recentrar ni estirar).
   Reemplaza los cuadros n_guardia_w, n_pina_gancho_e, n_pina_gancho_w (v418) n_pina_cross_w y (v420) n_patada_alta_w, n_patada_media_w, n_patada_opuesta_w, así los usan todas las animaciones que ya los usaban
   (guardia hacia la izquierda, botón de gancho, combo y 3.ª piña de la serie). El juego normal sigue con los anteriores hasta que Darío apruebe. */
(function () {
  if (!/[?&]dev=1/.test(location.search)) return;
  const D = (window.SPRITES_REFERENTES || {}).matute; if (!D || !D.frames) return;
  const N = {"n_guardia_w":{"src":"assets/referentes/matute/v298/guardia_w_pelo.webp","pie":1177.5,"ancla":454},"n_pina_gancho_e":{"src":"assets/referentes/matute/v298/pina_gancho_e_pelo.webp","pie":1178.5,"ancla":427},"n_pina_gancho_w":{"src":"assets/referentes/matute/v298/pina_gancho_w_pelo.webp","pie":1179.5,"ancla":328},"n_pina_cross_w":{"src":"assets/referentes/matute/v298/pina_cross_w_pelo.webp","pie":1180.5,"ancla":483.0},"n_patada_alta_w":{"src":"assets/referentes/matute/v298/patada_alta_w_pelo.webp","pie":952.5,"ancla":564.0},"n_patada_media_w":{"src":"assets/referentes/matute/v298/patada_media_w_pelo.webp","pie":1181.5,"ancla":422.0},"n_patada_opuesta_w":{"src":"assets/referentes/matute/v298/patada_opuesta_w_pelo.webp","pie":1178.5,"ancla":541.0}};
  for (const [k, v] of Object.entries(N)) if (D.frames[k]) D.frames[k] = { ...D.frames[k], ...v };
  // v419–v421: TAMAÑO (medido en el juego, a la escala real). Un solo valor por dibujo de pose (nunca en la caminata):
  // · guardia derecha, bloqueos y reacciones al golpe están dibujados más grandes (cabeza y torso ~10 % más) → ×0,90
  // · recta (los dos lados), cross derecha, patada alta (los dos lados) y agarre están dibujados más chicos (Matute «se achicaba al pegar») → hasta la estatura de la guardia
  const V = D.altoReferencia.V298, T = { n_guardia_e: 0.90, n_reaccion_01: 0.90, n_reaccion_02: 0.90, n_reaccion_03: 0.90, n_bloqueo_e: 0.90, n_bloqueo_w: 0.90,
    n_pina_recta_e: 1.11, n_pina_recta_w: 1.10, n_pina_cross_e: 1.084, n_patada_alta_e: 1.125, n_patada_alta_w: 1.11, n_agarre: 1.047 };
  const A = { ...D.altoReferencia };
  for (const [k, f] of Object.entries(T)) { if (!D.frames[k]) continue; const g = 'MAT_' + k; A[g] = V / f; D.frames[k] = { ...D.frames[k], grupo: g }; }
  D.altoReferencia = A;
})();
