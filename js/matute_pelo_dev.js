/* v417 — MATUTE: guardia izquierda y los dos ganchos con el pelo largo (rulos hasta el cuello), SOLO NIVEL DESARROLLADOR (?dev=1).
   Dibujos nuevos de ChatGPT (lienzo 1122 × 1402) convertidos sin pérdida, mismo grupo de escala (V298: el alto del dibujo es el mismo
   que el anterior) y ubicados apoyando los pies donde estaban los anteriores (sin recentrar ni estirar).
   Reemplaza los cuadros n_guardia_w, n_pina_gancho_e, n_pina_gancho_w y (v418) n_pina_cross_w, así los usan todas las animaciones que ya los usaban
   (guardia hacia la izquierda, botón de gancho, combo y 3.ª piña de la serie). El juego normal sigue con los anteriores hasta que Darío apruebe. */
(function () {
  if (!/[?&]dev=1/.test(location.search)) return;
  const D = (window.SPRITES_REFERENTES || {}).matute; if (!D || !D.frames) return;
  const N = {"n_guardia_w":{"src":"assets/referentes/matute/v298/guardia_w_pelo.webp","pie":1177.5,"ancla":454},"n_pina_gancho_e":{"src":"assets/referentes/matute/v298/pina_gancho_e_pelo.webp","pie":1178.5,"ancla":427},"n_pina_gancho_w":{"src":"assets/referentes/matute/v298/pina_gancho_w_pelo.webp","pie":1179.5,"ancla":328},"n_pina_cross_w":{"src":"assets/referentes/matute/v298/pina_cross_w_pelo.webp","pie":1180.5,"ancla":483.0}};
  for (const [k, v] of Object.entries(N)) if (D.frames[k]) D.frames[k] = { ...D.frames[k], ...v };
})();
