const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const toFa = (number) => String(number).padStart(2, "0").replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);

// Bilingual first-screen welcome gate. It is intentionally functional without
// an external framework and falls back to the static site through <noscript>.
const welcomeGate = $("#welcome-gate");
const welcomeEnter = $("#welcome-enter");
if (welcomeGate) {
  document.body.classList.add("welcome-gate-active");
  requestAnimationFrame(() => { welcomeGate.classList.add("welcome-gate-ready"); welcomeEnter?.focus({preventScroll:true}); });
  const enterSite = () => {
    welcomeGate.classList.add("is-leaving");
    document.body.classList.remove("welcome-gate-active");
    const welcomeReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => { welcomeGate.remove(); document.querySelector("#top")?.focus?.({preventScroll:true}); }, welcomeReducedMotion ? 0 : 680);
  };
  welcomeEnter?.addEventListener("click", enterSite);
  welcomeEnter?.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); enterSite(); } });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && document.body.contains(welcomeGate)) enterSite(); }, {once:false});
}
const welcomeStage = $("#spline-stage");
const welcomeSpotlight = $(".spline-spotlight");
welcomeStage?.addEventListener("pointermove", event => {
  if (!welcomeSpotlight || event.pointerType === "touch") return;
  const rect = welcomeStage.getBoundingClientRect();
  welcomeSpotlight.style.left = `${event.clientX - rect.left}px`;
  welcomeSpotlight.style.top = `${event.clientY - rect.top}px`;
  welcomeSpotlight.style.opacity = "1";
});
welcomeStage?.addEventListener("pointerleave", () => { if (welcomeSpotlight) welcomeSpotlight.style.opacity = "0"; });

const referenceThumbs = $$(".reference-thumb");
const heroReferenceImage = $("#hero-reference-image");
const heroReferenceTitle = $("#hero-reference-title");
const heroReferenceKicker = $("#hero-reference-kicker");
referenceThumbs.forEach((thumb, index) => {
  const activate = () => {
    referenceThumbs.forEach((item, i) => {
      const active = i === index;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });
    if (heroReferenceImage) { heroReferenceImage.src = thumb.dataset.image; heroReferenceImage.alt = `تصویر نمایشی ${thumb.dataset.title}`; }
    if (heroReferenceTitle) heroReferenceTitle.textContent = thumb.dataset.title;
    if (heroReferenceKicker) heroReferenceKicker.textContent = thumb.dataset.kicker;
  };
  thumb.addEventListener("click", activate);
  thumb.addEventListener("keydown", event => {
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % referenceThumbs.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + referenceThumbs.length) % referenceThumbs.length;
    if (next !== null) { event.preventDefault(); referenceThumbs[next].focus(); referenceThumbs[next].click(); }
  });
});


// Campaign attribution is stored locally and copied into the project form.
const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
const campaignData = {};
const query = new URLSearchParams(window.location.search);
campaignKeys.forEach(key => { const value = query.get(key); if (value) { campaignData[key] = value; localStorage.setItem(`hanif-${key}`, value); } else campaignData[key] = localStorage.getItem(`hanif-${key}`) || ""; });
campaignData.landing_page = window.location.href; campaignData.referrer = document.referrer || "";
$$('#project-form input[type="hidden"]').forEach(input => { if (input.name in campaignData) input.value = campaignData[input.name]; });

// These hooks are intentionally passive until a real GA4/Google Ads ID and form endpoint are configured.
window.dataLayer = window.dataLayer || [];
function trackMarketingEvent(name, params = {}) { window.dataLayer.push({ event: name, ...params }); if (typeof window.gtag === "function") window.gtag("event", name, params); }
$$('[data-track]').forEach(element => element.addEventListener("click", () => trackMarketingEvent(element.dataset.track, {page_location: window.location.href, ...campaignData})));

// Optional local Anime.js enhancement. The page remains fully usable without motion.
const motionApi = window.anime || window.animejs;
const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
if (motionApi && !reducedMotion) {
  document.body.classList.add("motion-ready");
  const revealItems = $$('main > section:not(.hero)');
  revealItems.forEach(item => item.classList.add("motion-reveal"));
  const reveal = item => {
    item.classList.add("motion-visible");
    motionApi.animate(item, {opacity: 1, translateY: 0, duration: 760, ease: "out(3)"});
    const cards = $(".project-card, .partner-placeholder, .faq-list details", item);
    if (cards) motionApi.animate($$(".project-card, .partner-placeholder, .faq-list details", item), {opacity: 1, translateY: 0, duration: 620, delay: motionApi.stagger(70), ease: "out(3)"});
  };
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { reveal(entry.target); observer.unobserve(entry.target); } }), {threshold: 0.12});
  revealItems.forEach(item => observer.observe(item));
  const revealHero = () => motionApi.animate($$(".hero-copy, .hero-reference, .hero-bottom"), {opacity: 1, translateY: 0, duration: 1100, delay: motionApi.stagger(180), ease: "out(3)"});
  setTimeout(revealHero, 420);
}

const serviceData = [
  {kicker:"EXCAVATION",title:"گودبرداری",alt:"بیل مکانیکی در کارگاه عمرانی",desc:"برنامه‌ریزی و اجرای گودبرداری با توجه به شرایط زمین، دسترسی کارگاه، عمق عملیات و الزامات ایمنی پروژه.",image:"assets/images/service-earthworks.webp"},
  {kicker:"SOIL STABILIZATION",title:"تحکیم خاک",alt:"عملیات عمرانی و آماده‌سازی کارگاه",desc:"بررسی شرایط خاک و انتخاب روش مناسب برای پایدارسازی و تحکیم، با تأمین و تجهیز متناسب با نیاز واقعی پروژه.",image:"assets/images/capabilities-cutting.webp"},
  {kicker:"STRUCTURAL STRENGTHENING",title:"مقاوم‌سازی اسکلت",alt:"آرماتوربندی سازه برای مقاوم‌سازی",desc:"اجرای عملیات مقاوم‌سازی در سازه‌های فلزی و بتنی بر اساس نقشه‌ها، جزئیات اجرایی و شرایط موجود سازه.",image:"assets/images/rebar.webp"},
  {kicker:"STEEL & CONCRETE FRAME",title:"اجرای اسکلت فلزی و بتنی",alt:"آرماتوربندی و اجرای سازه",desc:"هماهنگی و اجرای اسکلت فلزی و بتنی با تمرکز بر توالی عملیات، دقت اجرا و الزامات ایمنی کارگاه.",image:"assets/images/hero-construction.webp"},
  {kicker:"CONCRETE CUTTING",title:"برش بتن و عملیات تخصصی",alt:"اپراتور در حال برش بتن با دستگاه",desc:"برش دقیق بتن و ایجاد بازشو در اجزای سازه‌ای با انتخاب روش، تیغه و تجهیزات متناسب با عمق و شرایط اجرایی.",image:"assets/images/service-wall-saw.webp"}
];
const animateMotion = (target, properties) => {
  if (!motionApi || reducedMotion) {
    const opacity = Array.isArray(properties.opacity) ? properties.opacity.at(-1) : properties.opacity;
    const translateY = Array.isArray(properties.translateY) ? properties.translateY.at(-1) : properties.translateY;
    const scale = Array.isArray(properties.scale) ? properties.scale.at(-1) : properties.scale;
    const elements = Array.isArray(target) ? target : [target];
    elements.forEach(element => {
      if (!element) return;
      if (opacity !== undefined) element.style.opacity = opacity;
      if (translateY !== undefined) element.style.transform = `translateY(${translateY}px)`;
      if (scale !== undefined) element.style.transform = `scale(${scale})`;
    });
    return Promise.resolve();
  }
  return motionApi.animate(target, properties);
};
const waitMotion = duration => new Promise(resolve => setTimeout(resolve, reducedMotion ? 0 : duration));
const serviceTabs = $$(".service-tab");
const serviceCopy = $(".service-panel-copy");
let serviceChangeInProgress = false;
async function selectService(index, focus = false) {
  const data = serviceData[index]; if (!data || serviceChangeInProgress) return;
  serviceChangeInProgress = true;
  serviceTabs.forEach((tab, i) => { const active = i === index; tab.classList.toggle("active", active); tab.setAttribute("aria-selected", String(active)); tab.tabIndex = active ? 0 : -1; if (active && focus) tab.focus(); });
  animateMotion([serviceCopy, $("#service-image")], {opacity:[1,0], translateY:[0,-24], duration:320, ease:"in(2)"});
  await waitMotion(330);
  $("#service-kicker").textContent = data.kicker; $("#service-title").textContent = data.title; $("#service-description").textContent = data.desc;
  const image = $("#service-image"); image.src = data.image; image.alt = data.alt;
  $("#service-panel")?.setAttribute("aria-labelledby", `service-tab-${index}`);
  const counter = $("#service-index"); if (counter) counter.textContent = `${toFa(index + 1)} / ${toFa(serviceData.length)}`;
  animateMotion([serviceCopy, image], {opacity:[0,1], translateY:[12,0], duration:520, ease:"out(3)"});
  await waitMotion(720);
  serviceChangeInProgress = false;
}
serviceTabs.forEach((tab, index) => { tab.addEventListener("click", () => selectService(index)); tab.addEventListener("keydown", event => { let next = null; if (["ArrowDown","ArrowRight"].includes(event.key)) next = (index + 1) % serviceTabs.length; if (["ArrowUp","ArrowLeft"].includes(event.key)) next = (index - 1 + serviceTabs.length) % serviceTabs.length; if (event.key === "Home") next = 0; if (event.key === "End") next = serviceTabs.length - 1; if (next !== null) { event.preventDefault(); selectService(next, true); } }); });

const filterButtons = $$(".filter-btn"); const projectCards = $$(".project-card"); const projectCount = $("#project-count");
let filterInProgress = false;
async function animateProjectFilter(filter, activeButton) {
  if (filterInProgress) return;
  filterInProgress = true;
  filterButtons.forEach(item => { const active = item === activeButton; item.classList.toggle("active", active); item.setAttribute("aria-pressed", String(active)); });
  const visibleCards = projectCards.filter(card => filter === "all" || card.dataset.category === filter);
  const currentCards = projectCards.filter(card => !card.classList.contains("hidden"));
  if (currentCards.length) { animateMotion(currentCards, {opacity:[1,0], translateY:[0,28], duration:300, ease:"in(2)"}); await waitMotion(320); }
  projectCards.forEach(card => { const show = visibleCards.includes(card); card.classList.toggle("hidden", !show); if (show) { card.style.opacity = "0"; card.style.transform = "translateY(34px)"; } });
  if (projectCount) projectCount.textContent = `${toFa(visibleCards.length)} / ITEMS`;
  animateMotion(visibleCards, {opacity:[0,1], translateY:[34,0], delay:motionApi && !reducedMotion ? motionApi.stagger(140) : 0, duration:720, ease:"out(3)"});
  await waitMotion(950);
  filterInProgress = false;
}
filterButtons.forEach(button => button.addEventListener("click", () => animateProjectFilter(button.dataset.filter, button)));

const lightbox = $(".lightbox"); const lightboxImage = lightbox?.querySelector("img"); const lightboxCaption = $("#lightbox-caption"); const lightboxClose = $(".lightbox-close"); let lastFocused = null;
function openLightbox(button) { if (!lightbox) return; lastFocused = button; lightboxImage.src = button.dataset.image; lightboxImage.alt = button.dataset.title; lightboxCaption.textContent = button.dataset.title; lightbox.classList.add("open"); lightbox.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; lightboxClose.focus({preventScroll:true}); animateMotion(lightbox, {opacity:[0,1], duration:420, ease:"out(2)"}); animateMotion(lightboxImage, {opacity:[0,1], scale:[.84,1], duration:760, ease:"out(3)"}); animateMotion(lightboxCaption, {opacity:[0,1], translateY:[22,0], duration:520, delay:220, ease:"out(3)"}); }
function closeLightbox() { if (!lightbox?.classList.contains("open")) return; const finish = () => { lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; lastFocused?.focus({preventScroll:true}); }; if (!motionApi || reducedMotion) { finish(); return; } motionApi.animate(lightbox, {opacity:[1,0], duration:180, ease:"in(2)"}).then(finish); }
$$(".project-open").forEach(button => button.addEventListener("click", () => openLightbox(button))); lightboxClose?.addEventListener("click", closeLightbox); lightbox?.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => { if (!lightbox?.classList.contains("open")) return; if (event.key === "Escape") closeLightbox(); if (event.key === "Tab") { event.preventDefault(); lightboxClose.focus(); } });

const menu = $(".main-nav"); const toggle = $(".menu-toggle");
function setMenu(open) { if (!menu || !toggle) return; menu.classList.toggle("open", open); toggle.setAttribute("aria-expanded", String(open)); toggle.setAttribute("aria-label", open ? "بستن منو" : "باز کردن منو"); }
toggle?.addEventListener("click", () => setMenu(!menu.classList.contains("open"))); $$(".main-nav a").forEach(link => link.addEventListener("click", () => setMenu(false)));
const hero6Menu = $(".hero6-menu"); const hero6Links = $(".hero6-links");
hero6Menu?.addEventListener("click", () => { const open = hero6Links?.classList.toggle("open"); hero6Menu.setAttribute("aria-expanded", String(Boolean(open))); });
$$('.hero6-links a').forEach(link => link.addEventListener('click', () => hero6Links?.classList.remove('open')));

const themeToggle = $(".theme-toggle");
const savedTheme = localStorage.getItem("nuvex-theme");
if (savedTheme === "light") document.body.classList.add("light-mode");
function updateTheme() { const light = document.body.classList.toggle("light-mode"); localStorage.setItem("nuvex-theme", light ? "light" : "dark"); themeToggle?.setAttribute("aria-pressed", String(light)); }
themeToggle?.addEventListener("click", updateTheme);

const WHATSAPP_NUMBER = "";
const form = $("#project-form");
form?.addEventListener("submit", event => { event.preventDefault(); const status = $(".form-status", form); if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) { trackMarketingEvent("lead_form_demo_attempt", {service: form.service?.value || "", city: form.city?.value || ""}); status.textContent = "این فرم نمایشی است؛ پس از تأیید و ثبت شماره واتساپ شرکت، ارسال درخواست فعال می‌شود."; return; } trackMarketingEvent("generate_lead", {service: form.service?.value || "", city: form.city?.value || ""}); status.textContent = "در حال آماده‌سازی درخواست..."; });

const preloader = $(".preloader"); const hidePreloader = () => preloader?.classList.add("done"); window.addEventListener("load", () => setTimeout(hidePreloader, 350)); setTimeout(hidePreloader, 4000);
