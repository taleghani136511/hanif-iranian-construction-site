(() => {
  const scene = document.querySelector('[data-parallax-scene]');
  const section = document.querySelector('.poem-animation');
  if (!scene || !section) return;
  const layers = [...scene.querySelectorAll('[data-depth]')];
  const words = [...section.querySelectorAll('.poem-animation-text span')];
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let timer;
  const setScene = (x, y) => {
    if (reduced) return;
    scene.classList.add('is-pointer-active');
    scene.style.transform = `rotateX(${y * -2.8}deg) rotateY(${x * 3.6}deg)`;
    layers.forEach(layer => {
      const depth = Number(layer.dataset.depth || 0);
      layer.style.translate = `${x * depth * 24}px ${y * depth * 18}px`;
    });
  };
  scene.addEventListener('pointermove', event => {
    const rect = scene.getBoundingClientRect();
    setScene((event.clientX - rect.left) / rect.width * 2 - 1, (event.clientY - rect.top) / rect.height * 2 - 1);
  });
  scene.addEventListener('pointerleave', () => {
    scene.classList.remove('is-pointer-active');
    scene.style.transform = '';
    layers.forEach(layer => { layer.style.translate = ''; });
  });
  const playWords = () => {
    if (reduced || !words.length) return;
    let index = 0;
    clearInterval(timer);
    timer = setInterval(() => {
      words.forEach((word, i) => word.classList.toggle('is-lit', i === index));
      index = (index + 1) % words.length;
    }, 1150);
  };
  words.forEach(word => word.addEventListener('mouseenter', () => word.classList.add('is-lit')));
  new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) playWords();
    else { clearInterval(timer); words.forEach(word => word.classList.remove('is-lit')); }
  }), {threshold: .3}).observe(section);
})();