(() => {
  const mount = document.querySelector('#interactive-enhancements-mount');
  if (!mount) return;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const fa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
  const fmt = n => fa(new Intl.NumberFormat('en-US').format(n));
  fetch('interactive-enhancements.html?v=20261211-3', { cache: 'no-store' })
    .then(r => { if (!r.ok) throw new Error('enhancements unavailable'); return r.text(); })
    .then(html => { mount.innerHTML = html; init(); })
    .catch(() => { mount.innerHTML = '<p class="ix-load-error">بخش‌های تعاملی تکمیلی در حال آماده‌سازی هستند.</p>'; });

  function init() {
    const $ = (s, root = mount) => root.querySelector(s);
    const $$ = (s, root = mount) => [...root.querySelectorAll(s)];
    const toast = (message, target) => { if (!target) return; target.textContent = message; window.setTimeout(() => { target.textContent = ''; }, 2600); };

    const estimator = $('#estimator-form');
    const estimateResult = $('#estimator-result');
    const estimateMap = {
      excavation: ['گودبرداری', '۲ تا ۶ هفته', 'بازدید و بررسی خاک'],
      stabilization: ['تحکیم خاک', '۳ تا ۸ هفته', 'گزارش خاک و نقشه سازه'],
      frame: ['اجرای اسکلت', '۶ تا ۱۴ هفته', 'نقشه‌های اجرایی و برنامه تجهیز'],
      cutting: ['برش بتن', '۱ تا ۳ هفته', 'تصویر محل و ابعاد بازشو']
    };
    estimator?.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(estimator); const item = estimateMap[data.get('operation')] || estimateMap.excavation;
      const size = Number(data.get('size') || 0); const city = data.get('city') || 'شهر پروژه';
      const level = size > 1000 ? 'بررسی کامل' : size > 300 ? 'بررسی متوسط' : 'بررسی اولیه';
      estimateResult.innerHTML = `<span class="ix-result-mark">۰۱</span><span class="section-kicker">INITIAL RANGE / ${city}</span><h3>${item[0]}</h3><p>برای ${city}، این عملیات با توجه به حجم، دسترسی و شرایط واقعی کارگاه باید بررسی شود.</p><div class="ix-result-metrics"><div><b>${item[1]}</b><span>زمان تقریبی</span></div><div><b>${level}</b><span>سطح بررسی</span></div></div><p><strong>مدارک پیشنهادی:</strong> ${item[2]}</p><a href="#contact" class="arrow-link">درخواست بررسی تخصصی <span>↗</span></a>`;
      localStorage.setItem('hanif-estimate', JSON.stringify(Object.fromEntries(data.entries())));
    });

    const operations = {
      soil: ['SOIL / GROUNDWORK', 'گودبرداری و آماده‌سازی زمین', 'تعیین عمق، دسترسی کارگاه و شرایط خاک، نقطه شروع تصمیم اجرایی است.'],
      foundation: ['FOUNDATION / STABILITY', 'تحکیم خاک و فونداسیون', 'پایداری محدوده و انتقال بار باید با روش اجرا و نقشه‌های معتبر هماهنگ شود.'],
      frame: ['FRAME / STRUCTURE', 'اجرای اسکلت فلزی و بتنی', 'توالی نصب، کنترل اتصالات و هماهنگی تیم اجرا، کیفیت اسکلت را تعیین می‌کند.'],
      cutting: ['OPENING / SPECIAL WORK', 'برش بتن و ایجاد بازشو', 'روش برش، عمق، دسترسی و کنترل گردوغبار باید پیش از اجرا مشخص شود.']
    };
    $$('[data-operation-hotspot]').forEach(button => button.addEventListener('click', () => {
      const item = operations[button.dataset.operationHotspot]; const detail = $('#operation-detail');
      detail.innerHTML = `<span class="section-kicker">${item[0]}</span><h3>${item[1]}</h3><p>${item[2]}</p><ul><li>روش مناسب اجرا</li><li>تجهیزات موردنیاز</li><li>مدارک لازم برای بررسی</li></ul>`;
    }));

    const ba = $('#ba-range'); const baWrap = $('.ix-ba-after-wrap'); const baValue = $('#ba-value');
    ba?.addEventListener('input', () => { baWrap.style.width = `${ba.value}%`; baValue.textContent = `${fa(ba.value)}٪`; });

    const steps = [
      ['INPUT', 'دریافت اطلاعات پروژه', 'تصاویر، نقشه‌ها، موقعیت، حجم عملیات و زمان‌بندی اولیه جمع‌آوری می‌شود.', 'پرونده اولیه پروژه برای بررسی تیم فنی'],
      ['REVIEW', 'بررسی فنی', 'محدودیت‌ها، روش اجرا، منابع و الزامات ایمنی با اطلاعات پروژه تطبیق داده می‌شود.', 'فهرست پرسش‌ها و فرضیات فنی'],
      ['PROPOSAL', 'پیشنهاد اجرایی', 'محدوده خدمات، روش اجرا، منابع و برنامه اولیه برای گفت‌وگو آماده می‌شود.', 'پیشنهاد اجرایی قابل بررسی'],
      ['DELIVERY', 'تجهیز و اجرا', 'هماهنگی کارگاه، تجهیز منابع و اجرای کنترل‌شده عملیات انجام می‌شود.', 'گزارش پیشرفت و کنترل کیفیت'],
      ['HANDOVER', 'کنترل و تحویل', 'نتیجه اجرا، مدارک و موارد بازبینی با کارفرما مرور می‌شود.', 'پرونده تحویل و جمع‌بندی پروژه']
    ];
    $$('[data-step]').forEach(button => button.addEventListener('click', () => {
      $$('[data-step]').forEach(b => b.classList.toggle('active', b === button));
      const [kicker, title, desc, output] = steps[Number(button.dataset.step)];
      $('#process-detail').innerHTML = `<span class="section-kicker">STEP ${fa(Number(button.dataset.step) + 1)} / ${kicker}</span><h3>${title}</h3><p>${desc}</p><div class="ix-deliverable"><b>خروجی</b><span>${output}</span></div>`;
    }));

    const cityContent = {
      'تهران': 'هماهنگی اولیه برای پروژه‌های شهری، دسترسی کارگاه و عملیات سازه‌ای.',
      'اصفهان': 'بررسی عملیات اسکلت، برش بتن و آماده‌سازی زمین با توجه به شرایط محل.',
      'شیراز': 'جمع‌آوری اطلاعات پروژه، تصاویر و موقعیت برای بررسی تیم اجرایی.',
      'مشهد': 'ارزیابی محدوده خدمات و نیاز به بازدید پس از دریافت اطلاعات اولیه.',
      'تبریز': 'بررسی شرایط فصلی، دسترسی و روش مناسب عملیات عمرانی.'
    };
    $$('[data-city]').forEach(button => button.addEventListener('click', () => {
      const city = button.dataset.city; $('#city-detail').innerHTML = `<span class="section-kicker">${city} / ALL IRAN</span><h3>بررسی پروژه در ${city}</h3><p>${cityContent[city]}</p><a class="arrow-link" href="#contact">شروع بررسی پروژه <span>↗</span></a>`;
    }));

    const equipment = {
      excavator: { title:'بیل مکانیکی', desc:'برای شروع عملیات خاکی و آماده‌سازی محدوده', icon:'▰', transform:'translateX(0) rotate(0deg)', motion:'translateX(42px)' },
      saw: { title:'دستگاه برش بتن', desc:'برای برش دقیق و ایجاد بازشو با کنترل مسیر اجرا', icon:'◉', transform:'translateX(0) rotate(-8deg)', motion:'translateX(-38px)' },
      frame: { title:'تجهیز اجرای اسکلت', desc:'برای هماهنگی نصب، آرماتوربندی و توالی عملیات', icon:'▣', transform:'translateX(0) rotate(8deg)', motion:'translateY(-28px)' }
    };
    const select = $('#equipment-select'); const machine = $('#equipment-machine'); const simStage = $('#sim-stage'); const runButton = $('#run-simulator'); const status = $('#equipment-status'); const state = $('#equipment-state');
    const setEquipment = (key, announce = true) => {
      const item = equipment[key] || equipment.excavator; if (!select || !machine) return item;
      machine.getAnimations?.().forEach(animation => animation.cancel());
      machine.className = `ix-machine ${key}`; machine.textContent = item.icon; machine.style.transform = item.transform;
      $('#equipment-output').innerHTML = `<b>${item.title}</b><span>${item.desc}</span>`;
      if (announce && status) status.textContent = `${item.title} انتخاب شد.`;
      if (state) state.textContent = 'آماده اجرا';
      return item;
    };
    select?.addEventListener('change', () => setEquipment(select.value));
    runButton?.addEventListener('click', () => {
      const key = select?.value || 'excavator'; const item = setEquipment(key, false); if (!machine) return;
      machine.getAnimations?.().forEach(animation => animation.cancel());
      if (reduced) { if (status) status.textContent = `${item.title} آماده نمایش است.`; if (state) state.textContent = 'نمایش سریع'; return; }
      runButton.disabled = true; simStage?.classList.add('is-running'); if (state) state.textContent = 'در حال اجرا…'; if (status) status.textContent = `شبیه‌سازی ${item.title} در حال اجراست.`;
      const animation = machine.animate([{transform:item.transform}, {transform:`${item.transform} ${item.motion}`, offset:.5}, {transform:item.transform}], {duration:1300, easing:'cubic-bezier(.2,.9,.2,1)'});
      animation.finished.catch(() => {}).finally(() => { runButton.disabled = false; simStage?.classList.remove('is-running'); if (state) state.textContent = 'اجرا کامل شد'; if (status) status.textContent = `${item.title} آماده اجرای دوباره است.`; });
    });
    setEquipment(select?.value || 'excavator', false);

    const layerContent = {
      roof: ['LAYER 01', 'سقف و جزئیات نهایی', 'کنترل توالی اجرا، اتصالات و آماده‌سازی برای مراحل تکمیلی.'],
      frame: ['LAYER 02', 'اسکلت و اتصالات', 'اجرای دقیق اسکلت، کنترل هندسه و هماهنگی بین تیم‌ها.'],
      foundation: ['LAYER 03', 'فونداسیون', 'انتقال بار و هماهنگی عملیات خاکی با نقشه‌ها و شرایط واقعی زمین.'],
      soil: ['LAYER 04', 'زمین و دسترسی کارگاه', 'گودبرداری، تحکیم و مسیر ورود تجهیزات، قبل از شروع سازه تعریف می‌شوند.']
    };
    $$('[data-layer]').forEach(button => button.addEventListener('click', () => { $$('[data-layer]').forEach(b => b.classList.toggle('active', b === button)); const i = layerContent[button.dataset.layer]; $('#layer-detail').innerHTML = `<span class="section-kicker">${i[0]}</span><h3>${i[1]}</h3><p>${i[2]}</p>`; }));

    const safety = { access:['ACCESS / مسیر دسترسی','مسیر عبور ماشین‌آلات و محدوده ورود و خروج باید قبل از تجهیز کارگاه مشخص و کنترل شود.'], edge:['EDGE / لبه کارگاه','محدوده‌های باز و لبه‌ها باید علامت‌گذاری، محصور و از مسیر تردد جدا شوند.'], ppe:['PPE / تجهیزات حفاظت فردی','کلاه، کفش، جلیقه و تجهیزات حفاظت متناسب با نوع عملیات باید پیش از شروع استفاده شوند.'] };
    $$('[data-safety]').forEach(button => button.addEventListener('click', () => { const i = safety[button.dataset.safety]; $('#safety-detail').innerHTML = `<span class="section-kicker">${i[0]}</span><h3>نکته ایمنی</h3><p>${i[1]}</p>`; }));
    $$('[data-dashboard]').forEach(button => button.addEventListener('click', () => { const messages={report:'گزارش روزانه نمونه آماده نمایش است.',photos:'گالری تصاویر روزانه در نسخه متصل به پروژه باز می‌شود.',docs:'مدارک پروژه در نسخه واقعی با دسترسی مشتری نمایش داده می‌شوند.'}; toast(messages[button.dataset.dashboard], $('.ix-demo-badge')); }));

    $('#copy-share')?.addEventListener('click', async () => { const input = $('#share-url'); try { await navigator.clipboard.writeText(input.value); toast('لینک کپی شد.', $('#share-status')); } catch { input.select(); document.execCommand('copy'); toast('لینک کپی شد.', $('#share-status')); } });

    const projectForm = document.querySelector('#project-form');
    if (projectForm) {
      const draftKey = 'hanif-project-draft';
      const saved = JSON.parse(localStorage.getItem(draftKey) || '{}');
      Object.entries(saved).forEach(([key, value]) => { const field = projectForm.elements[key]; if (field && typeof value === 'string') field.value = value; });
      projectForm.addEventListener('input', () => { const data = {}; [...projectForm.elements].forEach(field => { if (field.name && field.type !== 'file') data[field.name] = field.value; }); localStorage.setItem(draftKey, JSON.stringify(data)); });
    }
    const wizardForm = $('#project-wizard-form');
    if (wizardForm) {
      let wizardStep = 0; const wizardSteps = $$('.ix-wizard-step', wizardForm); const wizardDots = $$('.ix-wizard-progress span', wizardForm); const prev = $('#wizard-prev'); const next = $('#wizard-next');
      const renderWizard = () => { wizardSteps.forEach((step, i) => step.classList.toggle('active', i === wizardStep)); wizardDots.forEach((dot, i) => dot.classList.toggle('active', i <= wizardStep)); prev.disabled = wizardStep === 0; next.innerHTML = wizardStep === wizardSteps.length - 1 ? 'ثبت پیش‌نویس <span>↗</span>' : 'مرحله بعد <span>↗</span>'; };
      prev.addEventListener('click', () => { wizardStep = Math.max(0, wizardStep - 1); renderWizard(); });
      next.addEventListener('click', () => { if (wizardStep < wizardSteps.length - 1) { wizardStep += 1; renderWizard(); } else { localStorage.setItem('hanif-wizard-draft', JSON.stringify(Object.fromEntries(new FormData(wizardForm).entries()))); $('#wizard-status').textContent = 'پیش‌نویس درخواست در همین مرورگر ذخیره شد؛ پس از تأیید شماره شرکت، ارسال واقعی فعال می‌شود.'; } });
      renderWizard();
    }
    const photoInput = $('#site-photo');
    photoInput?.addEventListener('change', () => { const file = photoInput.files?.[0]; const result = $('#image-check-result'); if (!file) return; const category = file.name.toLowerCase().includes('rebar') ? 'آرماتوربندی / اسکلت' : file.name.toLowerCase().includes('cut') ? 'برش بتن / عملیات تخصصی' : 'نیازمند بررسی اولیه'; const preview = URL.createObjectURL(file); result.innerHTML = `<img src="${preview}" alt="پیش‌نمایش تصویر انتخاب‌شده"><b>دسته‌بندی اولیه: ${category}</b><span>این فقط یک پیشنهاد سمت مرورگر است؛ تصویر را همراه با شهر، نوع عملیات و توضیح کوتاه برای بررسی مهندسی ارسال کنید.</span>`; });
    if (!reduced) mount.querySelectorAll('.ix-card').forEach((el, i) => { el.animate([{opacity:0, transform:'translateY(18px)'},{opacity:1, transform:'translateY(0)'}], {duration:500, delay:Math.min(i*25,300), fill:'both', easing:'cubic-bezier(.2,.8,.2,1)'}); });
  }
})();
