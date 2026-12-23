(() => {
  document.querySelectorAll("[data-article-gallery]").forEach((gallery) => {
    const slides = Array.from(gallery.querySelectorAll("[data-gallery-slide]"));
    const controls = gallery.querySelector(".article-gallery-controls");
    const status = gallery.querySelector("[data-gallery-status]");
    const previous = gallery.querySelector("[data-gallery-previous]");
    const next = gallery.querySelector("[data-gallery-next]");
    const dialog = gallery.querySelector("[data-gallery-dialog]");
    const stage = gallery.querySelector("[data-gallery-stage]");
    const dialogImage = gallery.querySelector("[data-gallery-dialog-image]");
    const dialogStatus = gallery.querySelector("[data-gallery-dialog-status]");
    const close = gallery.querySelector("[data-gallery-close]");
    const zoom = gallery.querySelector("[data-gallery-zoom]");
    const dialogPrevious = gallery.querySelector("[data-gallery-dialog-previous]");
    const dialogNext = gallery.querySelector("[data-gallery-dialog-next]");

    if (!slides.length || !dialog || !stage || !dialogImage || !close || !zoom) return;

    const word = status?.dataset.slideWord || (document.documentElement.lang.toLowerCase().startsWith("pl") ? "Zdjęcie" : "Image");
    let activeIndex = 0;
    let opener = null;

    const setStatus = () => {
      const text = `${word} ${activeIndex + 1} / ${slides.length}`;
      if (status) status.textContent = text;
      if (dialogStatus) dialogStatus.textContent = text;
    };

    const resetZoom = () => {
      stage.removeAttribute("data-zoomed");
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
      dialogImage.style.removeProperty("width");
      dialogImage.style.removeProperty("height");
      dialogImage.style.removeProperty("max-width");
      dialogImage.style.removeProperty("max-height");
      zoom.setAttribute("aria-pressed", "false");
      zoom.setAttribute("aria-label", zoom.dataset.zoomInLabel || "Zoom in");
      zoom.setAttribute("title", zoom.dataset.zoomInLabel || "Zoom in");
      zoom.textContent = "+";
    };

    const updateDialogImage = () => {
      const trigger = slides[activeIndex].querySelector("[data-gallery-open]");
      const image = trigger?.querySelector("img");
      if (!image) return;
      dialogImage.src = image.currentSrc || image.src;
      dialogImage.alt = image.alt;
      resetZoom();
      setStatus();
    };

    const showSlide = (index) => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === activeIndex;
        slide.hidden = !active;
        if (active) slide.setAttribute("data-active", "true");
        else slide.removeAttribute("data-active");
      });
      setStatus();
      if (dialog.open) updateDialogImage();
    };

    const openImage = (index, trigger) => {
      showSlide(index);
      opener = trigger;
      updateDialogImage();

      if (typeof dialog.showModal === "function") {
        dialog.showModal();
        close.focus();
      } else {
        window.open(dialogImage.src, "_blank", "noopener,noreferrer");
      }
    };

    const closeDialog = () => {
      if (dialog.open) dialog.close();
    };

    slides.forEach((slide, index) => {
      slide.querySelector("[data-gallery-open]")?.addEventListener("click", (event) => {
        openImage(index, event.currentTarget);
      });
    });

    if (slides.length > 1) {
      if (controls && previous && next) {
        previous.addEventListener("click", () => showSlide(activeIndex - 1));
        next.addEventListener("click", () => showSlide(activeIndex + 1));
        controls.hidden = false;
      }
      dialogPrevious?.addEventListener("click", () => showSlide(activeIndex - 1));
      dialogNext?.addEventListener("click", () => showSlide(activeIndex + 1));
    }

    close.addEventListener("click", closeDialog);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog();
    });
    dialog.addEventListener("close", () => {
      resetZoom();
      opener?.focus();
      opener = null;
    });

    zoom.addEventListener("click", () => {
      if (stage.dataset.zoomed === "true") {
        resetZoom();
        return;
      }

      const naturalWidth = dialogImage.naturalWidth;
      const naturalHeight = dialogImage.naturalHeight;
      const availableWidth = stage.clientWidth;
      const availableHeight = stage.clientHeight;
      if (!naturalWidth || !naturalHeight || !availableWidth || !availableHeight) return;

      const fitScale = Math.min(1, availableWidth / naturalWidth, availableHeight / naturalHeight);
      dialogImage.style.width = `${Math.round(naturalWidth * fitScale * 2)}px`;
      dialogImage.style.height = `${Math.round(naturalHeight * fitScale * 2)}px`;
      dialogImage.style.maxWidth = "none";
      dialogImage.style.maxHeight = "none";
      stage.setAttribute("data-zoomed", "true");
      zoom.setAttribute("aria-pressed", "true");
      zoom.setAttribute("aria-label", zoom.dataset.zoomOutLabel || "Fit image to screen");
      zoom.setAttribute("title", zoom.dataset.zoomOutLabel || "Fit image to screen");
      zoom.textContent = "−";
      stage.scrollLeft = Math.max(0, (stage.scrollWidth - stage.clientWidth) / 2);
      stage.scrollTop = Math.max(0, (stage.scrollHeight - stage.clientHeight) / 2);
    });

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" && slides.length > 1) {
        event.preventDefault();
        showSlide(activeIndex - 1);
      } else if (event.key === "ArrowRight" && slides.length > 1) {
        event.preventDefault();
        showSlide(activeIndex + 1);
      }
    });

    showSlide(0);
  });
})();
