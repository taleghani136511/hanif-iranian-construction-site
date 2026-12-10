(() => {
  const section = document.querySelector('.poem-animation');
  if (!section) return;
  const words = [...section.querySelectorAll('.poem-animation-text span')];
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let timer;
  const play = () => {
    if (reduced) return;
    let index = 0;
    clearInterval(timer);
    timer = setInterval(() => {
      words.forEach((word, i) => word.classList.toggle('is-lit', i === index));
      index = (index + 1) % words.length;
    }, 1250);
  };
  words.forEach(word => word.addEventListener('mouseenter', () => word.classList.add('is-lit')));
  new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { play(); }
    else { clearInterval(timer); words.forEach(word => word.classList.remove('is-lit')); }
  }), {threshold: .35}).observe(section);
})();