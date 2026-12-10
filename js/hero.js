/* Built module by module. A ghosted plan of the kitchen sits on grid paper; the real cabinet modules (clipped slices of
   the photo) rise into place one by one, right to left as Hebrew reads, each one drawing a dimension line in cm above
   it. Then the dimensions fade and the finished kitchen settles. */
(() => {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;
  const stage = hero.querySelector(".hero__stage"), mods = [...hero.querySelectorAll("[data-mod]")];
  const dims = [...hero.querySelectorAll("[data-dim]")], dimsBox = hero.querySelector("[data-dims]");
  const ghost = hero.querySelector(".ghost"), caps = [...hero.querySelectorAll("[data-caps] li")];
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const ramp = (p, a, z) => clamp((p - a) / (z - a));
  const out = (t) => 1 - Math.pow(1 - t, 3);
  const N = mods.length, A = 0.05, Z = 0.72, STEP = (Z - A) / N, LEN = STEP * 1.9;
  let last = -1;
  function update(p) {
    stage.style.setProperty("--p", p.toFixed(4));
    for (let k = 0; k < N; k++) {
      const i = N - 1 - k;                 // right to left
      const t = ramp(p, A + k * STEP, A + k * STEP + LEN), e = out(t);
      mods[i].style.opacity = Math.min(1, t * 2.2).toFixed(3);
      mods[i].style.transform = `translateY(${((1 - e) * 16).toFixed(2)}%)`;
      const d = ramp(t, 0.55, 1);
      dims[i].style.opacity = d.toFixed(3);
      dims[i].style.setProperty("--d", d.toFixed(3));
    }
    dimsBox.style.opacity = (1 - ramp(p, 0.8, 0.92)).toFixed(3);
    ghost.style.opacity = (0.16 * (1 - ramp(p, 0.6, 0.85))).toFixed(3);
    const cap = p < 0.06 ? 0 : p < 0.74 ? 1 : 2;
    if (cap !== last) { last = cap; caps.forEach((c, i) => c.classList.toggle("is-now", i === cap)); }
  }
  window.HERO = { update };
  update(0);
})();
