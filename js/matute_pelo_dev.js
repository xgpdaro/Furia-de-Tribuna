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
  // v419: TAMAÑO. La guardia derecha y las 3 reacciones al golpe están dibujadas más grandes que todo lo demás (cabeza y torso ~10 % más):
  // a la misma altura ocupan 1,00 contra 0,83–0,92 del resto (guardia izquierda, caminata, piñas, patadas). Se achican un 10 % con un grupo propio.
  const G = 'MAT_G90'; D.altoReferencia = { ...D.altoReferencia, [G]: D.altoReferencia.V298 / 0.90 };
  for (const k of ['n_guardia_e', 'n_reaccion_01', 'n_reaccion_02', 'n_reaccion_03']) if (D.frames[k]) D.frames[k] = { ...D.frames[k], grupo: G };
})();
