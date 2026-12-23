const ratio = (position: number, start: number, size: number): string =>
  Math.min(1, Math.max(-1, ((position - start) / size) * 2 - 1)).toFixed(3);

export function initTilt(): void {
  document.querySelectorAll<HTMLElement>("[data-tilt-area]").forEach((area) => {
    area.addEventListener("pointermove", ({ clientX, clientY, pointerType }) => {
      if (pointerType === "touch") return;
      const { left, top, width, height } = area.getBoundingClientRect();
      area.style.setProperty("--tilt-x", ratio(clientX, left, width));
      area.style.setProperty("--tilt-y", ratio(clientY, top, height));
    });
    area.addEventListener("pointerleave", () => {
      area.style.removeProperty("--tilt-x");
      area.style.removeProperty("--tilt-y");
    });
  });
}
