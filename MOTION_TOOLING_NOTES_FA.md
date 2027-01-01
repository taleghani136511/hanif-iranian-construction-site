# یادداشت انتخاب ابزار حرکت و UI

## نتیجه انتخاب

برای سایت استاتیک فارسی و راست‌چین حنیف عمران ایرانیان، HTML/CSS/Vanilla JavaScript معماری اصلی باقی می‌ماند. Anime.js به‌صورت محلی اضافه شده و فقط برای revealهای کنترل‌شدهٔ هیرو، ورود بخش‌ها و stagger کارت‌ها استفاده می‌شود. Motion.dev نیز با HTML ساده سازگار است، اما استفاده هم‌زمان دو کتابخانهٔ انیمیشن ضروری نیست.

Kokonut UI و Bklit UI مستقیماً به این سایت اضافه نشدند، چون مجموعه‌های React/Tailwind و shadcn-oriented هستند و با معماری استاتیک فعلی هم‌خوانی ندارند. Manus ابزار ساخت و انتشار است، نه کتابخانهٔ UI صفحه.

انیمیشن‌ها با opacity و transform انجام می‌شوند و در `prefers-reduced-motion` غیرفعال می‌مانند. بدون JavaScript نیز محتوای صفحه قابل استفاده است.

## منابع رسمی بررسی‌شده

- Anime.js: https://animejs.com/
- Motion.dev: https://motion.dev/
- Kokonut UI: https://kokonutui.com/
- Bklit UI: https://bklit.com/
- Manus: https://manus.im/

## فایل اجرایی محلی

- `assets/js/anime.min.js` — Anime.js v5.0.1، مجوز MIT
- `motion.css` — لایهٔ سبک حرکت و reduced-motion
- `script.js` — راه‌اندازی IntersectionObserver و Anime.js
