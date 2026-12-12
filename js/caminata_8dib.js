/* v408 — PRUEBA «8 DIBUJOS» para todos los referentes (solo nivel desarrollador, ?dev=1; el juego normal no cambia).
   Con William se vio (v405–v407) que la vibración al caminar sale de mostrar MUCHOS dibujos por paso doble: cada dibujo tiene la cadera y
   el torso un poco corridos y, cambiando tan rápido, se ve como temblor. Con 8 dibujos por paso doble (cada uno dura más) no vibra.
   Acá se hace lo mismo con todos los referentes: por cada dirección se eligen los 8 cuadros cuya FASE está más cerca de 0, 1/8 … 7/8
   (no se toca ningún dibujo, solo se saltean cuadros). William queda afuera: tiene su propia prueba (caminata_w40.js).
   Tecla B en el nivel desarrollador: 8 dibujos ↔ todos. */
(function () {
  if (!/[?&]dev=1/.test(location.search)) return;
  const S = window.SPRITES_REFERENTES || {};
  const elegir = (L, F) => {
    const fase = i => F ? F[i] : i / L.length;
    if (L.length <= 8) return null;
    const idx = [];
    for (let j = 0; j < 8; j++) {
      let b = 0, bd = 9;
      for (let i = 0; i < L.length; i++) { let d = Math.abs(fase(i) - j / 8); d = Math.min(d, 1 - d); if (d < bd) { bd = d; b = i; } }
      if (!idx.includes(b)) idx.push(b);
    }
    idx.sort((a, b) => a - b);
    return { L: idx.map(i => L[i]), F: idx.map(i => fase(i)) };
  };
  const guardado = [];
  for (const [id, D] of Object.entries(S)) {
    if (id === 'william' || !D || !D.anim || !D.anim.camina8) continue;
    const todos = { c: { ...D.anim.camina8 }, p: { ...(D.fases8 || {}) } }, ocho = { c: {}, p: {} };
    for (const [d, L] of Object.entries(todos.c)) {
      const r = elegir(L, todos.p[d]);
      ocho.c[d] = r ? r.L : L; ocho.p[d] = r ? r.F : (todos.p[d] || L.map((_, i) => i / L.length));
    }
    guardado.push({ D, todos, ocho });
  }
  let activo = true;
  const poner = () => { for (const g of guardado) { const v = activo ? g.ocho : g.todos; g.D.anim = { ...g.D.anim, camina8: { ...v.c } }; g.D.fases8 = { ...v.p }; } };
  poner();
  window.DIB8 = { get activo() { return activo; }, alternar() { activo = !activo; poner(); } };
})();
