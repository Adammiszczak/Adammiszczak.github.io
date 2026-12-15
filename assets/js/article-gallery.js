(() => {
  const galleries = document.querySelectorAll("[data-article-gallery]");

  galleries.forEach((gallery) => {
    const slides = Array.from(gallery.querySelectorAll("[data-gallery-slide]"));
    const controls = gallery.querySelector(".article-gallery-controls");
    const status = gallery.querySelector("[data-gallery-status]");
    const previous = gallery.querySelector("[data-gallery-previous]");
    const next = gallery.querySelector("[data-gallery-next]");

    if (slides.length < 2 || !controls || !status || !previous || !next) return;

    const isPolish = document.documentElement.lang.toLowerCase().startsWith("pl");
    const word = isPolish ? "Zdjęcie" : "Photo";
    let activeIndex = 0;

    const showSlide = (index) => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === activeIndex;
        slide.hidden = !active;
        if (active) slide.setAttribute("data-active", "true");
        else slide.removeAttribute("data-active");
      });
      status.textContent = `${word} ${activeIndex + 1} / ${slides.length}`;
    };

    previous.addEventListener("click", () => showSlide(activeIndex - 1));
    next.addEventListener("click", () => showSlide(activeIndex + 1));
    controls.hidden = false;
    showSlide(0);
  });
})();
