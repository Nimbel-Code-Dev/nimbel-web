const ANIMATED_SELECTOR = ".fade-in, .fade-in-left, .fade-in-right, .fade-in-up";

async function reveal(element: Element): Promise<void> {
  if (element instanceof HTMLImageElement) await element.decode().catch(() => {});
  element.classList.add("is-in-view");
}

export function initAnimateOnView(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        void reveal(target);
        observer.unobserve(target);
      });
    },
    { rootMargin: "0px 0px -10% 0px" },
  );

  document.querySelectorAll(ANIMATED_SELECTOR).forEach((element) => observer.observe(element));
}
