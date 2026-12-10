/* PoemAnimation runtime: responsive scaling from the original component plus site entry. */
(function () {
  const content = document.getElementById('welcome-content');
  const gate = document.getElementById('welcome-gate');
  const enter = document.getElementById('welcome-enter');

  function adjustContentSize() {
    if (!content) return;
    const viewportWidth = window.innerWidth;
    const baseWidth = 1000;
    const scaleFactor = viewportWidth < baseWidth ? (viewportWidth / baseWidth) * 0.9 : 1;
    content.style.transform = `scale(${scaleFactor})`;
  }

  adjustContentSize();
  window.addEventListener('resize', adjustContentSize);

  if (enter && gate) {
    enter.addEventListener('click', function () {
      gate.classList.add('is-leaving');
      window.setTimeout(function () {
        gate.hidden = true;
        document.body.classList.remove('welcome-active');
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 520);
    });
  }
})();
