/* v416 — PRUEBA DE MEDIDAS DE LA CAMINATA (solo nivel desarrollador, ?dev=1; el juego normal no cambia).
   Medición (12/12/2026): en los 24 referentes de Primera la caminata de 8 dibujos tiene el MISMO ALTO que la guardia, pero la cabeza y el
   torso dibujados más grandes (cabeza de frente, caminata S 01 y 05 contra la guardia de frente: entre −3 % y +29 %). Con una escala sola
   no se pueden igualar las dos cosas: si se iguala la cabeza, el referente queda más bajo al caminar. Tecla O: ESTATURA IGUAL (como estaba)
   → INTERMEDIO → CABEZA IGUAL, para que Darío elija. Cambia UN valor por referente (el grupo de escala de toda su caminata), nunca cuadro por cuadro. */
(function () {
  if (!/[?&]dev=1/.test(location.search)) return;
  const S = window.SPRITES_REFERENTES || {}, F = {"alan":{"f":1.115,"g":["P8"]},"bebote":{"f":1.135,"g":["P8"]},"cdp":{"f":1.07,"g":["P8"]},"cacho":{"f":1.08,"g":["P8"]},"chapero_los_guerreros":{"f":1.29,"g":["P8"]},"corea":{"f":1.275,"g":["P8"]},"abuelo":{"f":1.125,"g":["P8"]},"el_armenio":{"f":1.17,"g":["P8"]},"el_capo_la_fiel":{"f":1.11,"g":["P8"]},"el_chivo":{"f":1.245,"g":["P8"]},"el_gallego":{"f":1.005,"g":["P8"]},"el_loco_tito":{"f":1.125,"g":["P8"]},"el_rana_los_guerreros":{"f":1.2,"g":["P8"]},"el_toro_la_fiel":{"f":1.06,"g":["P8"]},"el_viejo_la_fiel":{"f":1.075,"g":["P8"]},"gallego_emilio_los_cuervos":{"f":1.22,"g":["P8"]},"gitano":{"f":0.98,"g":["P8"]},"lucas":{"f":1.035,"g":["P8"]},"manzanita":{"f":1.25,"g":["P8"]},"matute":{"f":0.99,"g":["P8"]},"el_panadero_la_mas_popular":{"f":1.115,"g":["P8"]},"pillin_los_guerreros":{"f":1.195,"g":["P8"]},"pimpi_la_mas_popular":{"f":1.22,"g":["P8"]},"william":{"f":1.05,"g":["W40","WDG","C8"]}};
  const base = {};
  for (const [id, v] of Object.entries(F)) { const D = S[id]; if (!D || !D.altoReferencia) continue; base[id] = {}; for (const g of v.g) if (D.altoReferencia[g]) base[id][g] = D.altoReferencia[g]; }
  const MODOS = ['ESTATURA IGUAL', 'INTERMEDIO', 'CABEZA IGUAL']; let m = 0;
  const poner = () => { for (const [id, v] of Object.entries(F)) { const D = S[id]; if (!D || !base[id]) continue; const f = m === 0 ? 1 : m === 1 ? Math.sqrt(v.f) : v.f; for (const [g, a] of Object.entries(base[id])) D.altoReferencia[g] = a * f; } };
  window.MEDIDAS = { get nombre() { return MODOS[m]; }, get factores() { return F; }, alternar() { m = (m + 1) % MODOS.length; poner(); } };
})();
