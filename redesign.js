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

/* ---------- داده خدمات ---------- */
var SERVICES = [
  {title:"تخریب کنترل‌شده", short:"تخریب مرحله‌به‌مرحله با ماشین‌آلات بلند و کنترل غبار و ایمنی.",
   desc:"تخریب سازه‌های موجود با روش و ماشین‌آلات متناسب با نوع سازه، فضای کارگاه و شرایط اطراف؛ از بالا به پایین و با کنترل مسیر ریزش.",
   img:"assets/images/service-demolition.webp", alt:"تخریب کنترل‌شده با ماشین‌آلات در کارگاه",
   steps:["بررسی سازه و شرایط اطراف در بازدید","انتخاب روش و ماشین‌آلات تخریب","ایمن‌سازی محدوده و کنترل غبار","تخریب مرحله‌به‌مرحله از بالا به پایین","جمع‌آوری و خروج ضایعات و آماده‌سازی زمین"]},
  {title:"گودبرداری", short:"حفاری و خروج خاک با توجه به عمق، زمین و دسترسی کارگاه.",
   desc:"برنامه‌ریزی و اجرای گودبرداری با توجه به شرایط زمین، دسترسی ماشین‌آلات، عمق عملیات و الزامات ایمنی پروژه.",
   img:"assets/images/service-earthworks.webp", alt:"عملیات خاک‌برداری با ماشین‌آلات کارگاهی",
   steps:["بررسی زمین و ابعاد دقیق گود","انتخاب ماشین‌آلات بر اساس دسترسی محل","حفاری و خروج خاک به‌صورت مرحله‌ای","کنترل پایداری لبه‌ها در حین کار","تسطیح کف گود و تحویل برای مرحله بعد"]},
  {title:"تحکیم خاک", short:"پایدارسازی دیواره گود با نیلینگ و شاتکریت متناسب با زمین.",
   desc:"تقویت و پایدارسازی خاک محل پروژه و دیواره‌های گود، متناسب با شرایط زمین و روش اجرایی انتخاب‌شده در بررسی فنی.",
   img:"assets/images/about-engineering.webp", alt:"بررسی نقشه‌های اجرایی برای انتخاب روش پایدارسازی خاک",
   steps:["بررسی نوع خاک و شرایط زمین","طرح پایدارسازی متناسب با گود و سازه‌های اطراف","اجرای نیلینگ و شاتکریت دیواره‌ها","کنترل و پایش حین اجرا","تحویل دیواره پایدار برای ادامه عملیات"]},
  {title:"مقاوم‌سازی اسکلت", short:"افزایش پایداری اسکلت‌های فلزی و بتنی موجود.",
   desc:"افزایش ظرفیت و پایداری اسکلت‌های فلزی و بتنی موجود با روش متناسب با وضعیت سازه و هدف پروژه.",
   img:"assets/images/rebar.webp", alt:"آرماتوربندی اسکلت بتنی در حال اجرا",
   steps:["ارزیابی وضعیت فعلی اسکلت","انتخاب روش مقاوم‌سازی بر اساس سازه","آماده‌سازی و اجرای تقویت","کنترل کیفیت در هر مرحله","تحویل بخش مقاوم‌سازی‌شده"]},
  {title:"اجرای اسکلت فلزی و بتنی", short:"اجرای اسکلت طبق نقشه، با کنترل کیفیت مرحله‌ای.",
   desc:"اجرای اسکلت ساختمان‌های فلزی و بتنی طبق نقشه‌های اجرایی، با کنترل کیفیت در هر مرحله از فونداسیون تا سقف.",
   img:"assets/images/hero-construction.webp", alt:"کارگاه ساختمانی در حال اجرای عملیات سازه",
   steps:["بررسی نقشه‌های اجرایی و شرایط گود","اجرای فونداسیون و آماده‌سازی","نصب و اجرای اسکلت فلزی یا بتنی","کنترل کیفیت و ابعاد در هر طبقه","تحویل اسکلت برای مراحل بعدی ساخت"]},
  {title:"برش بتن و عملیات تخصصی", short:"برش بتن با سیم‌برش و وال‌ساو، تمیز و کنترل‌شده.",
   desc:"برش بتن با سیم‌برش و وال‌ساو و عملیات تخصصی کنترل‌شده در سازه‌های موجود، بدون آسیب اضافی به بخش‌های باقی‌مانده.",
   img:"assets/images/service-wire-saw.webp", alt:"دستگاه سیم‌برش الماسه برای برش بتن",
   steps:["مشخص‌کردن خط برش و شرایط سازه","انتخاب دستگاه مناسب، سیم‌برش یا وال‌ساو","برش کنترل‌شده با مهار گردوغبار","جداسازی و خروج قطعات بریده‌شده","پاک‌سازی محل برش"]}
];

/* ---------- کارت‌های خدمات نامتقارن ---------- */
var listEl = document.getElementById("service-list");
var dialog = document.getElementById("svc");
var svcImg = document.getElementById("svc-img");
var svcTitle = document.getElementById("svc-title");
var svcDesc = document.getElementById("svc-desc");
var svcSteps = document.getElementById("svc-steps");
var currentService = -1;
var lastCard = null;

SERVICES.forEach(function(s, i){
  var card = document.createElement("button");
  card.type = "button";
  card.className = "service-card";
  card.setAttribute("aria-haspopup", "dialog");
  card.innerHTML = '<span class="sc-img"><img src="'+s.img+'" alt="'+s.alt+'" loading="lazy"></span><span class="sc-body"><span class="sc-title" role="heading" aria-level="3">'+s.title+'</span><p>'+s.short+'</p><span class="sc-open">مشاهده جزئیات و درخواست ←</span></span>';
  card.addEventListener("click", function(){ openService(i, card); });
  listEl.appendChild(card);
});

function fillDialog(i){
  var s = SERVICES[i];
  currentService = i;
  svcImg.src = s.img; svcImg.alt = s.alt;
  svcTitle.textContent = s.title;
  svcDesc.textContent = s.desc;
  svcSteps.innerHTML = "";
  s.steps.forEach(function(st){
    var li = document.createElement("li"); li.textContent = st; svcSteps.appendChild(li);
  });
  var op = document.querySelector('input[name="operation"][value="'+s.title+'"]');
  if (op) op.checked = true;
}
function openService(i, card){
  lastCard = card;
  var open = function(){ fillDialog(i); if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open",""); };
  /* morph: ابتدا View Transition مرورگر (کد پایه کاربر)، در غیر این صورت Flip از GSAP */
  if (!reduced && document.startViewTransition) {
    card.style.viewTransitionName = "svc";
    var t = document.startViewTransition(function(){
      card.style.viewTransitionName = "";
      dialog.style.viewTransitionName = "svc";
      open();
    });
    if (t && t.finished) t.finished.finally(function(){ dialog.style.viewTransitionName = ""; }).catch(function(){});
    return;
  }
  if (!reduced && hasGsap && window.Flip) {
    var state = Flip.getState(card);
    open();
    Flip.from(state, {duration:.55, ease:"power3.inOut", absolute:true, nested:true});
    return;
  }
  open();
}
document.getElementById("svc-close").addEventListener("click", function(){ dialog.close(); });
dialog.addEventListener("close", function(){
  dialog.style.viewTransitionName = "";
  if (lastCard) lastCard.focus();
});
dialog.addEventListener("click", function(e){ if (e.target === dialog) dialog.close(); });
document.getElementById("svc-cta").addEventListener("click", function(){
  dialog.close();
  goToStep(3);
  document.getElementById("pricing").scrollIntoView({behavior: reduced ? "auto" : "smooth"});
});

/* نقاط لمسی ساختمان تعاملی -> همان پنجره جزئیات خدمت */
document.querySelectorAll(".hotspot").forEach(function(hs){
  hs.addEventListener("click", function(){
    var i = parseInt(hs.getAttribute("data-service"), 10);
    var card = listEl.children[i];
    openService(i, card || hs);
  });
});

/* ---------- داستان اسکرولی چهارصحنه‌ای (کد پایه کاربر، تطبیق‌یافته) ---------- */
var story = document.getElementById("story");
var simgs = Array.prototype.slice.call(story.querySelectorAll(".story-img"));
var caps = Array.prototype.slice.call(story.querySelectorAll(".story-cap"));
var dots = Array.prototype.slice.call(document.querySelectorAll(".story-dots button"));
var storyBar = document.getElementById("story-bar");
var clamp01 = function(v){ return Math.min(1, Math.max(0, v)); };
var activeIdx = -1;

function renderStory(){
  var r = story.getBoundingClientRect();
  var total = Math.max(1, r.height - window.innerHeight);
  var p = clamp01(-r.top / total) * (simgs.length - 1);
  simgs.forEach(function(el, i){
    if (i) el.style.clipPath = "inset(" + ((1 - clamp01(p - i + 1)) * 100) + "% 0 0 0)";
  });
  storyBar.style.width = (clamp01(-r.top / total) * 100) + "%";
  var idx = Math.min(simgs.length - 1, Math.max(0, Math.round(p)));
  if (idx !== activeIdx) {
    activeIdx = idx;
    caps.forEach(function(c, i){ c.classList.toggle("is-active", i === idx); });
    dots.forEach(function(d, i){ d.classList.toggle("is-active", i === idx); });
  }
}
var ticking = false;
function onScroll(){
  if (ticking) return; ticking = true;
  requestAnimationFrame(function(){ renderStory(); ticking = false; });
}
window.addEventListener("scroll", onScroll, {passive:true});
window.addEventListener("resize", onScroll);
dots.forEach(function(d){
  d.addEventListener("click", function(){
    var i = parseInt(d.getAttribute("data-goto"), 10);
    var total = story.offsetHeight - window.innerHeight;
    var y = story.offsetTop + (total * (i / (simgs.length - 1))) + 2;
    window.scrollTo({top:y, behavior: reduced ? "auto" : "smooth"});
  });
});
renderStory();

/* ---------- اسلایدر قبل/بعد ---------- */
var baWrap = document.getElementById("ba-wrap");
var baBefore = document.getElementById("ba-before");
var baRange = document.getElementById("ba-range");
var baHandle = document.getElementById("ba-handle");
function setBA(v){
  v = Math.max(2, Math.min(98, v));
  baBefore.style.clipPath = "inset(0 0 0 " + v + "%)";
  baHandle.style.left = v + "%";
  baRange.value = v;
}
baRange.addEventListener("input", function(){ setBA(parseFloat(this.value)); });
var baDrag = false;
function baFromEvent(e){
  var r = baWrap.getBoundingClientRect();
  var x = (e.touches ? e.touches[0].clientX : e.clientX);
  setBA((x - r.left) / r.width * 100);
}
baWrap.addEventListener("pointerdown", function(e){ baDrag = true; baFromEvent(e); });
window.addEventListener("pointermove", function(e){ if (baDrag) baFromEvent(e); });
window.addEventListener("pointerup", function(){ baDrag = false; });
setBA(50);

/* ---------- ظهور هنگام اسکرول (GSAP، بدون پارالاکس) ---------- */
if (hasGsap && !reduced && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  if (window.Flip) gsap.registerPlugin(Flip);
  gsap.utils.toArray(".reveal").forEach(function(el){
    gsap.to(el, {opacity:1, y:0, duration:.85, ease:"power3.out",
      scrollTrigger:{trigger:el, start:"top 90%", once:true}});
  });
  gsap.from(".service-card", {opacity:0, y:34, duration:.6, stagger:.09, ease:"power3.out",
    scrollTrigger:{trigger:"#service-list", start:"top 88%", once:true}});
  gsap.from(".steps-list li", {opacity:0, y:24, duration:.5, stagger:.09, ease:"power3.out",
    scrollTrigger:{trigger:".steps-list", start:"top 88%", once:true}});
  if (finePointer) {
    document.addEventListener("pointermove", function(e){
      var card = e.target.closest && e.target.closest(".service-card");
      document.querySelectorAll(".service-card.tilting").forEach(function(c){ if (c !== card) { c.classList.remove("tilting"); gsap.set(c,{rotateX:0,rotateY:0}); }});
      if (!card) return;
      card.classList.add("tilting");
      var r = card.getBoundingClientRect();
      var rx = ((e.clientY - r.top)/r.height - .5) * -5;
      var ry = ((e.clientX - r.left)/r.width - .5) * 5;
      gsap.to(card, {rotateX:rx, rotateY:ry, transformPerspective:900, duration:.5, ease:"power2.out"});
    });
  }
}

/* ---------- فرم مرحله‌ای قیمت‌دهی با خلاصه درخواست ---------- */
var form = document.getElementById("quote-form");
var panes = Array.prototype.slice.call(document.querySelectorAll(".step-pane"));
var totalSteps = panes.length;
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
  step = Math.max(1, Math.min(totalSteps, n));
  panes.forEach(function(p){ p.hidden = parseInt(p.getAttribute("data-step"),10) !== step; });
  bar.style.width = (step/totalSteps*100) + "%";
  countEl.textContent = "مرحله " + step + " از " + totalSteps + ": " + panes[step-1].getAttribute("data-label");
  prevBtn.hidden = step === 1;
  nextBtn.hidden = step === totalSteps;
  submitBtn.hidden = step !== totalSteps;
  errorEl.hidden = true;
  if (step === totalSteps) refreshSummary();
}
nextBtn.addEventListener("click", function(){
  var err = validateStep(step);
  if (err) { errorEl.textContent = err; errorEl.hidden = false; return; }
  goToStep(step+1);
});
prevBtn.addEventListener("click", function(){ goToStep(step-1); });

function buildSummaryText(){
  var lines = ["درخواست قیمت پروژه — حنیف عمران ایرانیان",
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
document.getElementById("wa-send").addEventListener("click", function(){
  window.open("https://wa.me/989120929324?text=" + encodeURIComponent(buildSummaryText()), "_blank", "noopener");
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

/* ---------- فرم تماس ---------- */
document.getElementById("contact-form-el").addEventListener("submit", function(e){
  e.preventDefault();
  var f = e.target;
  var text = "پیام از سایت حنیف عمران ایرانیان\nنام: " + f.cname.value.trim() + "\nراه ارتباطی: " + f.cway.value.trim() +
    (f.csubject.value.trim() ? "\nموضوع: " + f.csubject.value.trim() : "") + "\nپیام: " + f.cmessage.value.trim();
  document.getElementById("contact-status").textContent = "واتساپ باز می‌شود؛ ارسال نهایی را آنجا بزنید.";
  window.open("https://wa.me/989120929324?text=" + encodeURIComponent(text), "_blank", "noopener");
});

/* ---------- آلبوم عکس‌ها: فیلتر دسته‌ها و نمایش بزرگ ---------- */
(function(){
  var filters = Array.prototype.slice.call(document.querySelectorAll(".album-filter"));
  var items = Array.prototype.slice.call(document.querySelectorAll(".photo-album figure"));
  var emptyMsg = document.getElementById("album-empty");
  filters.forEach(function(btn){
    btn.addEventListener("click", function(){
      var cat = btn.getAttribute("data-filter");
      filters.forEach(function(b){ b.classList.toggle("is-active", b === btn); b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      var visible = 0;
      items.forEach(function(fig){
        var show = cat === "all" || fig.getAttribute("data-category") === cat;
        fig.classList.toggle("is-hidden", !show);
        if (show) visible++;
      });
      if (emptyMsg) emptyMsg.hidden = visible !== 0;
    });
  });
  var view = document.getElementById("album-view");
  if (!view) return;
  var viewImg = document.getElementById("album-view-img");
  var viewTitle = document.getElementById("album-view-title");
  var viewDesc = document.getElementById("album-view-desc");
  var lastOpen = null;
  document.querySelectorAll(".album-open").forEach(function(btn){
    btn.addEventListener("click", function(){
      var img = btn.querySelector("img");
      if (!img) return;
      lastOpen = btn;
      viewImg.src = img.currentSrc || img.src;
      viewImg.alt = img.alt;
      viewTitle.textContent = btn.getAttribute("data-title") || "";
      viewDesc.textContent = btn.getAttribute("data-desc") || "";
      if (typeof view.showModal === "function") view.showModal(); else view.setAttribute("open", "");
    });
  });
  document.getElementById("album-view-close").addEventListener("click", function(){ view.close(); });
  view.addEventListener("click", function(e){ if (e.target === view) view.close(); });
  view.addEventListener("close", function(){ if (lastOpen) lastOpen.focus(); });
})();
})();
