const ANIMATED_SELECTOR = ".fade-in-left, .fade-in-right, .fade-in-up";

export function initAnimateOnView(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add("is-in-view");
        observer.unobserve(target);
      });
    },
    { rootMargin: "0px 0px -10% 0px" },
  );

  document.querySelectorAll(ANIMATED_SELECTOR).forEach((element) => observer.observe(element));
}
