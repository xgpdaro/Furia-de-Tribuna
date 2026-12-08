/* v390 — TAMAÑO PAREJO ENTRE POSES (El Abuelo, El Armenio, Gitano, El Capo). Algunos cuadros vienen dibujados más chicos o más grandes que el
   resto del mismo referente (ej.: la patada media de El Armenio parecía un enano). Cada cuadro de esta lista se dibuja multiplicado por su factor
   (> 1 = más grande), con el pie fijo en el piso: se le da un alto de referencia propio (grupo ESC_<cuadro>). No se toca ninguna imagen.
   Factores medidos comparando la cabeza y el cuerpo con la guardia y la caminata (puntos en común entre imágenes) y revisados a ojo. */
(function () {
  const S = window.SPRITES_REFERENTES || {}, F = {"el_armenio":{"n_guardia_e":1.06,"n_guardia_w":1.06,"n_guardia_s":1.06,"n_guardia_n":1.06,"n_bloqueo_e":0.85,"n_bloqueo_w":0.85,"n_reaccion_02":0.76,"n_poder_preparar":0.78,"n_poder_impacto":0.94,"n_agarre":0.91,"n_recuperar_recoger":0.73,"n_pina_gancho_e":0.92,"n_pina_gancho_w":0.92,"n_patada_media_e":1.32,"n_patada_media_w":1.32,"n_patada_opuesta_e":1.05,"n_patada_opuesta_w":1.05},"abuelo":{"n_guardia_e":1.07,"n_guardia_w":1.07,"n_guardia_s":1.07,"n_guardia_n":1.07,"n_reaccion_01":0.86,"n_reaccion_03":1.09,"n_recuperar_sostener":0.92,"n_recuperar_bajar":0.92,"n_pina_gancho_e":0.91,"n_pina_gancho_w":0.91,"n_patada_media_e":1.09,"n_patada_media_w":1.09,"n_bloqueo_e":0.95,"n_bloqueo_w":0.95},"gitano":{"p_patada_a_derecha":1.07,"p_patada_a_izquierda":1.07,"p_patada_b_derecha":1.07,"p_patada_b_izquierda":1.07,"p_patada_opuesta_derecha":1.07,"p_patada_opuesta_izquierda":1.07},"el_capo_la_fiel":{"p_cross_izquierda":0.92,"p_patada_opuesta_derecha":1.15,"p_patada_opuesta_izquierda":1.05}};
  for (const [id, L] of Object.entries(F)) {
    const D = S[id]; if (!D) continue;
    for (const [k, f] of Object.entries(L)) {
      const m = D.frames[k], a = m && D.altoReferencia[m.grupo]; if (!a) continue;
      const g = 'ESC_' + k; D.altoReferencia = { ...D.altoReferencia, [g]: +(a / f).toFixed(1) }; D.frames[k] = { ...m, grupo: g };
    }
  }
})();
