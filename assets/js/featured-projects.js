(() => {
  const viewport = document.getElementById("featured-project-viewport");
  const track = document.getElementById("featured-project-track");
  if (!viewport || !track) return;

  const slides = Array.from(track.children);
  const status = document.getElementById("featured-project-status");
  const previous = document.getElementById("featured-project-prev");
  const next = document.getElementById("featured-project-next");
  let activeIndex = 0;
  let pointerStartX = null;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.setAttribute("aria-hidden", String(!isActive));
      if ("inert" in slide) slide.inert = !isActive;
    });
    if (status) status.textContent = `جای خالی ${activeIndex + 1} از ${slides.length}`;
  };

  previous?.addEventListener("click", () => showSlide(activeIndex - 1));
  next?.addEventListener("click", () => showSlide(activeIndex + 1));

  viewport.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(activeIndex + 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex - 1);
    }
  });

  viewport.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") return;
    pointerStartX = event.clientX;
  });
  viewport.addEventListener("pointerup", (event) => {
    if (pointerStartX === null) return;
    const delta = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(delta) < 48) return;
    showSlide(delta < 0 ? activeIndex + 1 : activeIndex - 1);
  });
  viewport.addEventListener("pointercancel", () => { pointerStartX = null; });

  showSlide(0);
})();
