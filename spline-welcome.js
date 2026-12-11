const sceneUrl = 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode';

async function loadSplineScene() {
  const canvas = document.getElementById('spline-canvas');
  const stage = document.getElementById('spline-stage');
  const spotlight = document.querySelector('.spline-spotlight');
  if (!canvas || !stage) return;

  try {
    const { Application } = await import('https://cdn.jsdelivr.net/npm/@splinetool/runtime@1.9.59/+esm');
    const app = new Application(canvas);
    await app.load(sceneUrl);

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
    console.warn('Spline scene could not be loaded:', error);
    stage.classList.add('spline-fallback');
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
