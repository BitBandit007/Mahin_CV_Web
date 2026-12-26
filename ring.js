// Draws the portrait ring with the midpoint circle algorithm.
// Only one eighth of the circle is calculated; symmetry gives the other seven.
(function () {
  const canvas = document.getElementById("ring");
  const ctx = canvas.getContext("2d");
  const N = 71, C = 35, CELL = 12;
  canvas.width = canvas.height = N * CELL;

  function octant(r) {
    const points = [];
    let x = 0, y = r, p = 1 - r;
    while (x <= y) {
      points.push([x, y]);
      x += 1;
      if (p < 0) p += 2 * x + 1;
      else { y -= 1; p += 2 * (x - y) + 1; }
    }
    return points;
  }
  function plot(x, y, colour) {
    ctx.fillStyle = colour;
    for (const [a, b] of [[x, y], [y, x], [-x, y], [-y, x], [x, -y], [y, -x], [-x, -y], [-y, -x]])
      ctx.fillRect((C + a) * CELL + 1, (C + b) * CELL + 1, CELL - 2, CELL - 2);
  }
  const rings = [[34, "#e7a23f"], [32, "#4b3f8f"]].map(([r, c]) => ({ c, points: octant(r) }));
  const total = Math.max(...rings.map(r => r.points.length));
  let timer;
  function draw(animate) {
    clearInterval(timer);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let i = 0;
    const step = () => { for (const r of rings) if (r.points[i]) plot(...r.points[i], r.c); i += 1; };
    if (!animate) { while (i < total) step(); return; }
    timer = setInterval(() => { step(); if (i >= total) clearInterval(timer); }, 45);
  }
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  draw(!calm);
  document.getElementById("again").addEventListener("click", () => draw(true));
})();
