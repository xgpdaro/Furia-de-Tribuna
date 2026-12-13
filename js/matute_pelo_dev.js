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
  // v422: MISMA ALTURA EN TODO (pedido de Darío: «que tengan la misma altura, sin hacer gigante al referente»).
  // Medido en el juego: había dos alturas (≈311 y ≈347 px a escala 1). Todo queda en 330 px: guardias, bloqueos, reacciones, piñas,
  // patadas, agarre, poder, damajuana y también la caminata (un solo valor para toda la caminata). Un valor de escala por dibujo, sin estirar.
  // (No se tocan: juntar la damajuana del piso, caída ni muerte, que son poses bajas.)
  const ALTO = {"n_guardia_e":1227.4,"n_guardia_w":1227.4,"n_guardia_s":1229.5,"n_guardia_n":1227.4,"n_bloqueo_e":1229.5,"n_bloqueo_w":1229.5,"n_reaccion_01":1225.3,"n_reaccion_02":1231.5,"n_reaccion_03":1229.5,"n_pina_recta_e":997.4,"n_pina_recta_w":1009.9,"n_pina_cross_e":1020.4,"n_pina_cross_w":1229.5,"n_pina_gancho_e":1227.4,"n_pina_gancho_w":1229.5,"n_patada_alta_e":978.5,"n_patada_alta_w":993.2,"n_patada_media_e":1229.5,"n_patada_media_w":1231.5,"n_patada_opuesta_e":1150.0,"n_patada_opuesta_w":1227.4,"n_agarre":1049.6,"n_poder_preparar":1227.4,"n_poder_impacto":1229.5,"n_recuperar_sostener":1229.5,"n_recuperar_consumir":1229.5,"n_recuperar_bajar":1227.4};
  const A = { ...D.altoReferencia, P8: 1137.5 };
  for (const [k, v] of Object.entries(ALTO)) { if (!D.frames[k]) continue; const g = 'MAT_' + k; A[g] = v; D.frames[k] = { ...D.frames[k], grupo: g }; }
  D.altoReferencia = A;
  // v424: GUARDIA IZQUIERDA = la derecha espejada (pedido de Darío: las dos guardias eran dibujos muy distintos). Se quita el par
  // guardia_e → guardia_w y el juego dibuja la guardia derecha dada vuelta (mismo tamaño y mismo apoyo en el piso).
  if (D.pares && D.pares.n_guardia_e) { D.pares = { ...D.pares }; delete D.pares.n_guardia_e; }
})();
