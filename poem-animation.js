
(() => {
  const gate = document.querySelector('.welcome-gate');
  const inner = gate?.querySelector('.welcome-gate-inner');
  const layers = gate ? [...gate.querySelectorAll('[data-welcome-depth]')] : [];
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (!gate || !inner || reduced) return;
  gate.addEventListener('pointermove', event => {
    const x = event.clientX / innerWidth * 2 - 1;
    const y = event.clientY / innerHeight * 2 - 1;
    inner.style.transform = `rotateX(${y * -1.4}deg) rotateY(${x * 1.8}deg)`;
    layers.forEach(layer => {
      const depth = Number(layer.dataset.welcomeDepth || 0);
      layer.style.translate = `${x * depth * 24}px ${y * depth * 18}px`;
    });
  });
  gate.addEventListener('pointerleave', () => {
    inner.style.transform = '';
    layers.forEach(layer => { layer.style.translate = ''; });
  });
})();
