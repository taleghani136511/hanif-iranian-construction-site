(function(){
"use strict";
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var finePointer = window.matchMedia("(pointer: fine)").matches;
var hasGsap = typeof window.gsap !== "undefined";
if (reduced || !hasGsap) document.documentElement.classList.add("no-anim");

/* ---------- منوی موبایل ---------- */
var menuBtn = document.getElementById("menu-btn");
var mainNav = document.getElementById("main-nav");
menuBtn.addEventListener("click", function(){
  var open = mainNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});
mainNav.addEventListener("click", function(e){
  if (e.target.tagName === "A") { mainNav.classList.remove("open"); menuBtn.setAttribute("aria-expanded","false"); }
});

/* ---------- داده خدمات (همان خدمات واقعی اعلام‌شده شرکت، بدون ادعای ساختگی) ---------- */
var SERVICES = [
  {title:"گودبرداری", desc:"برنامه‌ریزی و اجرای گودبرداری با توجه به شرایط زمین، دسترسی کارگاه، عمق عملیات و الزامات ایمنی پروژه.", img:"assets/images/service-earthworks.webp", alt:"بیل مکانیکی در کارگاه خاک‌برداری"},
  {title:"تحکیم خاک", desc:"پایدارسازی و تقویت خاک محل پروژه متناسب با شرایط زمین و روش اجرایی انتخاب‌شده، پیش از ادامه عملیات.", img:"assets/images/about-engineering.webp", alt:"بررسی نقشه‌های اجرایی پروژه"},
  {title:"مقاوم‌سازی اسکلت", desc:"افزایش ظرفیت و پایداری اسکلت‌های فلزی و بتنی موجود با روش متناسب با وضعیت سازه و هدف پروژه.", img:"assets/images/rebar.webp", alt:"آرماتوربندی اسکلت بتنی"},
  {title:"اجرای اسکلت فلزی و بتنی", desc:"اجرای اسکلت ساختمان‌های فلزی و بتنی طبق نقشه‌های اجرایی، با کنترل کیفیت در هر مرحله.", img:"assets/images/hero-construction.webp", alt:"کارگاه اجرای سازه بتنی"},
  {title:"برش بتن و عملیات تخصصی", desc:"برش بتن با سیم‌برش و وال‌ساو و عملیات تخصصی کنترل‌شده در سازه‌های موجود.", img:"assets/images/service-wall-saw.webp", alt:"برش بتن با دستگاه وال‌ساو"}
];
var cardsWrap = document.getElementById("service-cards");
var detailTitle = document.getElementById("service-detail-title");
var detailDesc = document.getElementById("service-detail-desc");
var detailImg = document.getElementById("service-detail-img");
var currentService = 0;

SERVICES.forEach(function(s, i){
  var b = document.createElement("button");
  b.type = "button"; b.className = "service-card"; b.setAttribute("role","option");
  b.setAttribute("aria-selected", i===0 ? "true" : "false");
  b.innerHTML = "<span>"+s.title+"</span><small>انتخاب کنید ←</small>";
  b.addEventListener("click", function(){ selectService(i, b); });
  cardsWrap.appendChild(b);
});

function selectService(i, btn){
  if (i === currentService) return;
  var prevBtn = cardsWrap.children[currentService];
  prevBtn.setAttribute("aria-selected","false");
  btn.setAttribute("aria-selected","true");
  currentService = i;
  var s = SERVICES[i];
  var apply = function(){
    detailTitle.textContent = s.title;
    detailDesc.textContent = s.desc;
    detailImg.src = s.img; detailImg.alt = s.alt;
    var op = document.querySelector('input[name="operation"][value="'+s.title+'"]');
    if (op) op.checked = true;
  };
  if (hasGsap && !reduced && window.Flip) {
    var state = Flip.getState(".service-detail");
    apply();
    Flip.from(state, {duration:.6, ease:"power3.inOut", absolute:true,
      onEnter:function(el){ return gsap.from(el,{opacity:0,y:24,duration:.45,stagger:.05}); }});
  } else {
    apply();
  }
}
document.getElementById("service-to-form").addEventListener("click", function(){
  goToStep(3);
  document.getElementById("pricing").scrollIntoView({behavior: reduced ? "auto" : "smooth"});
});

/* ---------- پارالاکس واقعی سه‌لایه + ظهور هنگام اسکرول ---------- */
if (hasGsap && !reduced && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  if (window.Flip) gsap.registerPlugin(Flip);
  document.querySelectorAll(".px-layer").forEach(function(layer){
    var depth = parseFloat(layer.getAttribute("data-px")) || 30;
    gsap.fromTo(layer, {yPercent:-depth/12}, {yPercent:depth/12, ease:"none",
      scrollTrigger:{trigger:"#hero-stage", start:"top top", end:"bottom top", scrub:true}});
  });
  if (finePointer) {
    var stage = document.getElementById("hero-stage");
    stage.addEventListener("pointermove", function(e){
      var r = stage.getBoundingClientRect();
      var dx = (e.clientX - r.left)/r.width - .5;
      var dy = (e.clientY - r.top)/r.height - .5;
      document.querySelectorAll(".px-layer").forEach(function(layer){
        var d = parseFloat(layer.getAttribute("data-px")) || 30;
        gsap.to(layer, {x: dx * d * -0.35, duration:.9, ease:"power2.out", overwrite:"auto"});
      });
    });
  }
  gsap.utils.toArray(".reveal").forEach(function(el){
    gsap.to(el, {opacity:1, y:0, duration:.9, ease:"power3.out",
      scrollTrigger:{trigger:el, start:"top 88%", once:true}});
  });
  /* stagger کارت‌های خدمات و نمونه‌کارها */
  gsap.from(".service-card", {opacity:0, x:28, duration:.6, stagger:.08, ease:"power3.out",
    scrollTrigger:{trigger:"#service-cards", start:"top 85%", once:true}});
  gsap.from(".steps-list li", {opacity:0, y:26, duration:.55, stagger:.1, ease:"power3.out",
    scrollTrigger:{trigger:".steps-list", start:"top 85%", once:true}});
  gsap.from(".portfolio-card", {opacity:0, y:34, duration:.65, stagger:.1, ease:"power3.out",
    scrollTrigger:{trigger:"#portfolio-grid", start:"top 85%", once:true}});
}

/* ---------- تیلت سه‌بعدی روی کارت‌ها (فقط پوینتر دقیق) ---------- */
if (finePointer && !reduced) {
  document.addEventListener("pointermove", function(e){
    var card = e.target.closest && e.target.closest(".service-card, .portfolio-card");
    document.querySelectorAll(".tilting").forEach(function(c){ if (c !== card) { c.classList.remove("tilting"); if(hasGsap) gsap.set(c,{rotateX:0,rotateY:0}); }});
    if (!card) return;
    card.classList.add("tilting");
    var r = card.getBoundingClientRect();
    var rx = ((e.clientY - r.top)/r.height - .5) * -7;
    var ry = ((e.clientX - r.left)/r.width - .5) * 7;
    if (hasGsap) gsap.to(card, {rotateX:rx, rotateY:ry, transformPerspective:800, duration:.5, ease:"power2.out"});
  });
}

/* ---------- فرم مرحله‌ای قیمت‌دهی ---------- */
var form = document.getElementById("quote-form");
var panes = Array.prototype.slice.call(document.querySelectorAll(".step-pane"));
var total = panes.length;
var step = 1;
var bar = document.getElementById("step-bar");
var countEl = document.getElementById("step-count");
var prevBtn = document.getElementById("step-prev");
var nextBtn = document.getElementById("step-next");
var submitBtn = document.getElementById("step-submit");
var errorEl = document.getElementById("form-error");
var chosenPhotos = [];

var opWrap = document.getElementById("operation-choices");
SERVICES.forEach(function(s){
  var lab = document.createElement("label"); lab.className = "choice";
  lab.innerHTML = '<input type="radio" name="operation" value="'+s.title+'"><span>'+s.title+'</span>';
  opWrap.appendChild(lab);
});

document.querySelectorAll("#area-chips .chip").forEach(function(chip){
  chip.addEventListener("click", function(){
    document.querySelectorAll("#area-chips .chip").forEach(function(c){ c.classList.remove("selected"); });
    chip.classList.add("selected");
    document.getElementById("area-input").value = "";
    document.getElementById("area-input").dataset.label = chip.getAttribute("data-area");
  });
});
document.getElementById("area-input").addEventListener("input", function(){
  document.querySelectorAll("#area-chips .chip").forEach(function(c){ c.classList.remove("selected"); });
  this.dataset.label = "";
});

var photosInput = document.getElementById("photos-input");
var drop = document.getElementById("file-drop");
var previews = document.getElementById("photo-previews");
function addPhotos(files){
  Array.prototype.forEach.call(files, function(f){
    if (chosenPhotos.length >= 5) return;
    if (!f.type || f.type.indexOf("image/") !== 0) return;
    chosenPhotos.push(f);
    var fig = document.createElement("figure");
    var img = document.createElement("img");
    img.src = URL.createObjectURL(f); img.alt = "عکس افزوده‌شده پروژه: " + f.name;
    var rm = document.createElement("button"); rm.type = "button"; rm.textContent = "×";
    rm.setAttribute("aria-label", "حذف عکس " + f.name);
    rm.addEventListener("click", function(){
      chosenPhotos = chosenPhotos.filter(function(x){ return x !== f; });
      fig.remove();
    });
    fig.appendChild(img); fig.appendChild(rm); previews.appendChild(fig);
  });
}
photosInput.addEventListener("change", function(){ addPhotos(this.files); this.value=""; });
["dragover","dragenter"].forEach(function(ev){ drop.addEventListener(ev, function(e){ e.preventDefault(); drop.classList.add("drag"); }); });
["dragleave","drop"].forEach(function(ev){ drop.addEventListener(ev, function(e){ e.preventDefault(); drop.classList.remove("drag"); }); });
drop.addEventListener("drop", function(e){ if (e.dataTransfer) addPhotos(e.dataTransfer.files); });

function getVal(name){
  var el = form.querySelector('[name="'+name+'"]:checked');
  return el ? el.value : "";
}
function areaVal(){
  var inp = document.getElementById("area-input");
  if (inp.dataset.label) return inp.dataset.label;
  return inp.value ? (inp.value + " متر مربع") : "";
}
function validateStep(n){
  if (n === 1 && !getVal("structure")) return "لطفاً نوع سازه را انتخاب کنید.";
  if (n === 2 && !areaVal()) return "متراژ یا یکی از بازه‌های تقریبی را وارد کنید.";
  if (n === 3 && !getVal("operation")) return "نوع عملیات را انتخاب کنید.";
  if (n === 4 && !document.getElementById("city-input").value.trim()) return "شهر پروژه را بنویسید.";
  if (n === 6) {
    if (!document.getElementById("fullname-input").value.trim()) return "نام خود را بنویسید تا بدانیم با چه کسی هماهنگ کنیم.";
    var phone = document.getElementById("phone-input").value.replace(/[^\d]/g,"");
    if (phone.length < 10) return "شماره تماس معتبر وارد کنید.";
  }
  return "";
}
function refreshSummary(){
  var lines = [];
  if (getVal("structure")) lines.push("نوع سازه: <b>"+getVal("structure")+"</b>");
  if (areaVal()) lines.push("متراژ تقریبی: <b>"+areaVal()+"</b>");
  if (getVal("operation")) lines.push("نوع عملیات: <b>"+getVal("operation")+"</b>");
  if (document.getElementById("city-input").value.trim()) lines.push("شهر پروژه: <b>"+document.getElementById("city-input").value.trim()+"</b>");
  if (chosenPhotos.length) lines.push("عکس‌های پیوست: <b>"+chosenPhotos.length+" عکس</b>");
  document.getElementById("quote-summary").innerHTML = lines.length ? lines.join("<br>") : "هنوز اطلاعاتی ثبت نشده است.";
}
function goToStep(n){
  step = Math.max(1, Math.min(total, n));
  panes.forEach(function(p){ p.hidden = parseInt(p.getAttribute("data-step"),10) !== step; });
  bar.style.width = (step/total*100) + "%";
  countEl.textContent = "مرحله " + step + " از " + total + ": " + panes[step-1].getAttribute("data-label");
  prevBtn.hidden = step === 1;
  nextBtn.hidden = step === total;
  submitBtn.hidden = step !== total;
  errorEl.hidden = true;
  if (step === total) refreshSummary();
  var first = panes[step-1].querySelector("input,textarea,button:not(.chip)");
  if (first && step > 1) { try{ first.focus({preventScroll:true}); }catch(e){} }
}
nextBtn.addEventListener("click", function(){
  var err = validateStep(step);
  if (err) { errorEl.textContent = err; errorEl.hidden = false; return; }
  goToStep(step+1);
});
prevBtn.addEventListener("click", function(){ goToStep(step-1); });

function buildSummaryText(){
  var lines = ["درخواست قیمت پروژه — حنیف ایرانیان",
    "نوع سازه: " + (getVal("structure")||"-"),
    "متراژ تقریبی: " + (areaVal()||"-"),
    "نوع عملیات: " + (getVal("operation")||"-"),
    "شهر پروژه: " + (document.getElementById("city-input").value.trim()||"-"),
    "عکس پیوست: " + chosenPhotos.length + " عدد",
    "نام: " + document.getElementById("fullname-input").value.trim(),
    "شماره تماس: " + document.getElementById("phone-input").value.trim()];
  var notes = document.getElementById("notes-input").value.trim();
  if (notes) lines.push("توضیحات: " + notes);
  return lines.join("\n");
}
form.addEventListener("submit", function(e){
  e.preventDefault();
  var err = validateStep(6);
  if (err) { errorEl.textContent = err; errorEl.hidden = false; return; }
  var text = buildSummaryText();
  var box = document.getElementById("quote-result");
  document.getElementById("quote-result-text").textContent = text;
  box.hidden = false;
  box.scrollIntoView({behavior: reduced ? "auto" : "smooth", block:"center"});
});
document.getElementById("copy-summary").addEventListener("click", function(){
  var text = buildSummaryText();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function(){ alert("متن درخواست کپی شد."); });
  } else { alert(text); }
});
document.getElementById("download-summary").addEventListener("click", function(){
  var blob = new Blob([buildSummaryText()], {type:"text/plain;charset=utf-8"});
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "hanif-quote-request.txt";
  document.body.appendChild(a); a.click(); a.remove();
});
goToStep(1);

/* ---------- نمونه‌کارها: فقط نمونه چیدمان با برچسب شفاف ---------- */
var PORTFOLIO = [
  {img:"assets/images/project-demolition.webp", title:"تخریب و آماده‌سازی سازه", desc:"نمونه چیدمان برای خدمت تخریب کنترل‌شده"},
  {img:"assets/images/project-cutting.webp", title:"برش دقیق بتن", desc:"نمونه چیدمان برای سیم‌برش و وال‌ساو"},
  {img:"assets/images/rebar.webp", title:"آرماتوربندی سازه", desc:"نمونه چیدمان برای آرماتوربندی و خاموت‌زنی"},
  {img:"assets/images/service-earthworks.webp", title:"خاک‌برداری و آماده‌سازی محل", desc:"نمونه چیدمان برای عملیات خاکی"},
  {img:"assets/images/hero-construction.webp", title:"اجرای اسکلت", desc:"نمونه چیدمان برای اجرای سازه"},
  {img:"assets/images/capabilities-cutting.webp", title:"برش بتن در کارگاه", desc:"نمونه چیدمان برای عملیات تخصصی برش"}
];
var grid = document.getElementById("portfolio-grid");
var lightbox = document.getElementById("lightbox");
var lbImg = document.getElementById("lightbox-img");
var lbCap = document.getElementById("lightbox-caption");
PORTFOLIO.forEach(function(p){
  var card = document.createElement("button");
  card.type = "button"; card.className = "portfolio-card";
  card.setAttribute("aria-label", "نمایش بزرگ: تصویر نمونه " + p.title);
  card.innerHTML = '<img src="'+p.img+'" alt="تصویر نمونه: '+p.title+'" loading="lazy"><span class="pc-body"><span class="sample-tag">نمونه چیدمان</span><h3>'+p.title+'</h3><p>'+p.desc+'</p></span>';
  card.addEventListener("click", function(){
    lbImg.src = p.img; lbImg.alt = "تصویر نمونه: " + p.title;
    lbCap.textContent = p.title + " — نمونه چیدمان، نه پروژه واقعی";
    lightbox.classList.add("open"); lightbox.setAttribute("aria-hidden","false");
    document.getElementById("lightbox-close").focus();
  });
  grid.appendChild(card);
});
function closeLb(){ lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden","true"); }
document.getElementById("lightbox-close").addEventListener("click", closeLb);
lightbox.addEventListener("click", function(e){ if (e.target === lightbox) closeLb(); });
document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeLb(); });

/* ---------- فرم تماس پایانی ---------- */
document.getElementById("contact-form-el").addEventListener("submit", function(e){
  e.preventDefault();
  var f = e.target;
  var text = "پیام از سایت حنیف ایرانیان\nنام: " + f.cname.value.trim() + "\nراه ارتباطی: " + f.cway.value.trim() +
    (f.csubject.value.trim() ? "\nموضوع: " + f.csubject.value.trim() : "") + "\nپیام: " + f.cmessage.value.trim();
  document.getElementById("contact-status").textContent = "پیام شما آماده شد؛ برای ارسال، آن را کپی کنید. (نسخه نمایشی تا تأیید شماره شرکت)";
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(function(){});
});
})();
