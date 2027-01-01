import PhotoSwipeLightbox from "./vendor/photoswipe/photoswipe-lightbox.esm.min.js";

const gallery = document.querySelector(".photo-album");
if (gallery) {
  const lightbox = new PhotoSwipeLightbox({
    pswpModule: () => import("./vendor/photoswipe/photoswipe.esm.min.js"),
    bgOpacity: 0.94,
    loop: true,
    wheelToZoom: true,
    showHideAnimationType: "fade",
    closeTitle: "بستن نمایش عکس",
    zoomTitle: "بزرگ‌نمایی عکس",
    arrowPrevTitle: "عکس قبلی",
    arrowNextTitle: "عکس بعدی",
    errorMsg: "بارگذاری عکس ممکن نشد",
    padding: { top: 24, bottom: 92, left: 16, right: 16 }
  });

  lightbox.on("uiRegister", () => {
    lightbox.pswp.ui.registerElement({
      name: "hanif-caption",
      order: 9,
      isButton: false,
      appendTo: "root",
      html: "",
      onInit: (element, pswp) => {
        element.className = "pswp__hanif-caption";
        element.dir = "rtl";
        const title = document.createElement("strong");
        const description = document.createElement("p");
        element.append(title, description);

        const updateCaption = () => {
          const data = pswp.currSlide?.data;
          title.textContent = data?.title || "";
          description.textContent = data?.description || "";
          element.hidden = !title.textContent && !description.textContent;
        };
        pswp.on("change", updateCaption);
        updateCaption();
      }
    });
  });

  lightbox.init();

  const readImageSize = (img) => new Promise((resolve) => {
    if (img.complete && img.naturalWidth > 0) {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      return;
    }
    const probe = new Image();
    probe.onload = () => resolve({ width: probe.naturalWidth, height: probe.naturalHeight });
    probe.onerror = () => resolve(null);
    probe.src = img.currentSrc || img.src;
  });

  gallery.addEventListener("click", async (event) => {
    const trigger = event.target.closest("button.album-open");
    if (!trigger || !gallery.contains(trigger)) return;
    event.preventDefault();

    const visibleTriggers = Array.from(
      gallery.querySelectorAll("figure:not(.is-hidden) button.album-open")
    );
    const entries = await Promise.all(visibleTriggers.map(async (button) => {
      const img = button.querySelector("img");
      if (!img) return null;
      const size = await readImageSize(img);
      if (!size) return null;
      return {
        trigger: button,
        item: {
          src: img.currentSrc || img.src,
          msrc: img.currentSrc || img.src,
          width: size.width,
          height: size.height,
          alt: img.alt,
          title: button.dataset.title || "",
          description: button.dataset.desc || ""
        }
      };
    }));

    const validEntries = entries.filter(Boolean);
    const index = validEntries.findIndex((entry) => entry.trigger === trigger);
    if (index < 0) return;
    lightbox.loadAndOpen(index, validEntries.map((entry) => entry.item));
  });
}
