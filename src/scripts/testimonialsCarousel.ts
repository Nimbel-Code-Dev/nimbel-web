export function initTestimonialsCarousel(): void {
  document.querySelectorAll<HTMLElement>("[data-testimonials-carousel]").forEach((root) => {
    const slides = [...root.querySelectorAll<HTMLElement>("[data-testimonial-slide]")];
    const photos = [...root.querySelectorAll<HTMLElement>("[data-testimonial-photo]")];
    const thumbs = [...root.querySelectorAll<HTMLButtonElement>("[data-testimonial-thumb]")];
    const current = root.querySelector<HTMLElement>("[data-testimonial-current]");
    const live = root.querySelector<HTMLElement>("[data-testimonial-live]");
    let index = 0;

    const show = (next: number) => {
      index = (next + slides.length) % slides.length;
      [slides, photos].forEach((group) =>
        group.forEach((element, i) => element.toggleAttribute("data-active", i === index)),
      );
      thumbs.forEach((thumb, i) => thumb.setAttribute("aria-current", String(i === index)));
      if (current) current.textContent = String(index + 1);
    };

    const showByUser = (next: number) => {
      live?.setAttribute("aria-live", "polite");
      show(next);
    };

    const showFromHash = () => {
      const target = slides.findIndex(({ id }) => `#${id}` === window.location.hash);
      if (target !== -1) show(target);
    };

    thumbs.forEach((thumb, i) => thumb.addEventListener("click", () => showByUser(i)));
    root.querySelector("[data-testimonial-previous]")?.addEventListener("click", () => showByUser(index - 1));
    root.querySelector("[data-testimonial-next]")?.addEventListener("click", () => showByUser(index + 1));
    root.addEventListener("animationend", ({ target }) => {
      if (!(target as HTMLElement).matches("[data-testimonial-progress]")) return;
      live?.setAttribute("aria-live", "off");
      show(index + 1);
    });
    new IntersectionObserver(
      ([entry]) => root.toggleAttribute("data-in-view", entry.isIntersecting),
      { threshold: 0.3 },
    ).observe(root);
    window.addEventListener("hashchange", showFromHash);
    showFromHash();
  });
}
