const sceneUrl = 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode';

function markSplineFallback(stage) {
  stage.classList.add('spline-fallback');
}

async function loadSplineScene() {
  const canvas = document.getElementById('spline-canvas');
  const stage = document.getElementById('spline-stage');
  const spotlight = document.querySelector('.spline-spotlight');
  if (!canvas || !stage) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobileDevice = window.matchMedia('(max-width: 820px)').matches || navigator.connection?.saveData === true;
  if (mobileDevice || reduceMotion) {
    stage.classList.add('spline-mobile-mode');
    return;
  }

  const resizeCanvas = (app) => {
    const rect = stage.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(rect.width * ratio));
    canvas.height = Math.max(1, Math.round(rect.height * ratio));
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    if (typeof app?.setSize === 'function') app.setSize(rect.width, rect.height);
  };

  try {
    const runtime = await Promise.race([
      import('https://cdn.jsdelivr.net/npm/@splinetool/runtime@1.9.59/+esm'),
      new Promise((_, reject) => setTimeout(() => reject(new Error('Spline runtime timeout')), 9000))
    ]);
    const app = new runtime.Application(canvas);
    resizeCanvas(app);
    await Promise.race([
      app.load(sceneUrl),
      new Promise((_, reject) => setTimeout(() => reject(new Error('Spline scene timeout')), 12000))
    ]);
    resizeCanvas(app);
    new ResizeObserver(() => resizeCanvas(app)).observe(stage);

    stage.addEventListener('mousemove', (event) => {
      const rect = stage.getBoundingClientRect();
      if (spotlight) {
        spotlight.style.opacity = '1';
        spotlight.style.left = `${event.clientX - rect.left}px`;
        spotlight.style.top = `${event.clientY - rect.top}px`;
      }
    });
    stage.addEventListener('mouseleave', () => {
      if (spotlight) spotlight.style.opacity = '0';
    });
  } catch (error) {
    console.warn('Spline scene could not be loaded; using local image fallback.', error);
    markSplineFallback(stage);
  }
}

const welcomeGate = document.getElementById('welcome-gate');
const welcomeEnter = document.getElementById('welcome-enter');
welcomeEnter?.addEventListener('click', () => {
  welcomeGate?.classList.add('is-leaving');
  window.setTimeout(() => {
    if (welcomeGate) welcomeGate.hidden = true;
    document.body.classList.remove('welcome-gate-active');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, 620);
});

loadSplineScene();
