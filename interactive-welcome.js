(() => {
  const carousel = document.getElementById('iw-carousel');
  const track = document.getElementById('iw-track');
  if (!carousel || !track) return;
  const cards = [...track.querySelectorAll('.iw-card')];
  const dots = [...document.querySelectorAll('#iw-dots button')];
  const title = document.getElementById('iw-card-title');
  const location = document.getElementById('iw-card-location');
  const index = document.getElementById('iw-card-index');
  let active = 0;
  let pointerId = null;
  let startX = 0;
  let dragX = 0;
  let dragging = false;

  const fa = n => String(n).padStart(2, '0').replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
  const signed = n => n > cards.length / 2 ? n - cards.length : n;

  function render() {
    cards.forEach((card, i) => {
      const offset = signed(i - active);
      const visible = Math.abs(offset) <= 2;
      const side = offset < 0 ? -1 : 1;
      const distance = Math.abs(offset);
      const x = distance === 0 ? 0 : side * (distance === 1 ? 31 : 52);
      const z = distance === 0 ? 80 : distance === 1 ? -90 : -190 - distance * 35;
      const rotate = distance === 0 ? -1 : side * (distance === 1 ? -22 : 24);
      const rotateZ = distance === 0 ? -1 : side * (distance === 1 ? 4 : -5);
      card.style.transform = `translate(-50%,-50%) translate3d(${x}%,${distance * 8}px,${z}px) rotateY(${rotate}deg) rotateZ(${rotateZ}deg)`;
      card.style.opacity = visible ? '1' : '0';
      card.style.filter = distance === 0 ? 'brightness(1)' : `brightness(${Math.max(.48, 1 - distance * .18)})`;
      card.style.zIndex = String(10 - distance);
      card.classList.toggle('is-active', distance === 0);
    });
    const current = cards[active];
    if (title) title.textContent = current.dataset.title;
    if (location) location.textContent = current.dataset.location;
    if (index) index.textContent = `${fa(active + 1)} / ${fa(cards.length)}`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === active));
  }

  function move(step) { active = (active + step + cards.length) % cards.length; render(); }
  function finishDrag() {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('is-dragging');
    cards.forEach(card => card.classList.remove('dragging'));
    if (Math.abs(dragX) > 45) move(dragX < 0 ? 1 : -1);
    else render();
    dragX = 0;
  }

  track.addEventListener('pointerdown', event => {
    pointerId = event.pointerId; startX = event.clientX; dragX = 0; dragging = true;
    track.setPointerCapture(pointerId); track.classList.add('is-dragging'); cards.forEach(card => card.classList.add('dragging'));
  });
  track.addEventListener('pointermove', event => {
    if (!dragging || event.pointerId !== pointerId) return;
    dragX = event.clientX - startX;
    const activeCard = cards[active];
    activeCard.style.transform = `translate(calc(-50% + ${dragX}px),-50%) translateZ(80px) rotateY(${dragX * -.055}deg) rotateZ(${dragX * -.018}deg)`;
  });
  track.addEventListener('pointerup', finishDrag); track.addEventListener('pointercancel', finishDrag); track.addEventListener('lostpointercapture', finishDrag);
  dots.forEach((dot, i) => dot.addEventListener('click', () => { active = i; render(); }));
  carousel.addEventListener('wheel', event => { if (Math.abs(event.deltaX) > 8 || Math.abs(event.deltaY) > 12) { event.preventDefault(); move(event.deltaX > 0 || event.deltaY > 0 ? 1 : -1); } }, {passive:false});
  render();
})();
