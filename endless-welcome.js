/* Endless runtime: vanilla equivalent of the supplied GSAP timeline for this static site. */
(function () {
  const world = document.getElementById('endless-world');
  if (!world) return;
  const planes = Array.from(world.querySelectorAll('.endless-plane'));
  const total = planes.length;
  const Z_FAR = -2400;
  const Z_NEAR = 780;
  const RANGE = Z_NEAR - Z_FAR;
  const DURATION = 16000;
  const FADE_IN = 0.06;
  const FADE_OUT = 0.04;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let layout = { planeW: 300, planeH: 400, offsetX: 400, angle: 24 };
  let start = performance.now();
  let raf = 0;

  function applyLayout() {
    const width = window.innerWidth;
    layout = {
      planeW: width < 768 ? Math.min(width * 0.26, 200) : Math.min(width * 0.26, 440),
      planeH: (width < 768 ? Math.min(width * 0.26, 200) : Math.min(width * 0.26, 440)) * (4 / 3),
      offsetX: width * 0.33,
      angle: 24
    };
    planes.forEach((plane, index) => {
      plane.style.width = `${layout.planeW}px`;
      plane.style.height = `${layout.planeH}px`;
      plane.dataset.side = index % 2 === 0 ? 'left' : 'right';
    });
    render(reduceMotion ? 0 : performance.now());
  }

  function opacityForProgress(progress) {
    if (progress < FADE_IN) return Math.max(0, progress / FADE_IN);
    if (progress > 1 - FADE_OUT) return Math.max(0, (1 - progress) / FADE_OUT);
    return 1;
  }

  function render(now) {
    const elapsed = reduceMotion ? 0 : (now - start) % DURATION;
    planes.forEach((plane, index) => {
      const progress = ((elapsed / DURATION) + index / total) % 1;
      const z = Z_FAR + progress * RANGE;
      const x = plane.dataset.side === 'left' ? -layout.offsetX : layout.offsetX;
      plane.style.transform = `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) rotateY(${plane.dataset.side === 'left' ? layout.angle : -layout.angle}deg)`;
      plane.querySelector('img').style.opacity = String(opacityForProgress(progress));
      plane.style.zIndex = String(Math.round(progress * 1000));
    });
    if (!reduceMotion) raf = requestAnimationFrame(render);
  }

  applyLayout();
  window.addEventListener('resize', applyLayout);
  if (!reduceMotion) raf = requestAnimationFrame(render);
  window.addEventListener('pagehide', () => cancelAnimationFrame(raf), { once: true });
})();
