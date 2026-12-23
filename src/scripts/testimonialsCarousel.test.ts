import { beforeEach, describe, expect, it, vi } from "vitest";
import { initTestimonialsCarousel } from "./testimonialsCarousel";

const ids = ["a", "b", "c"];

const activeSlide = () => document.querySelector("[data-testimonial-slide][data-active]")?.id;
const click = (selector: string) => document.querySelector<HTMLButtonElement>(selector)!.click();

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", class { observe() {} });
  window.location.hash = "";
  document.body.innerHTML = `
    <div data-testimonials-carousel>
      ${ids.map((id, i) => `<div data-testimonial-photo ${i === 0 ? "data-active" : ""}><div data-testimonial-progress></div></div>`).join("")}
      ${ids.map((id, i) => `<figure id="${id}" data-testimonial-slide ${i === 0 ? "data-active" : ""}></figure>`).join("")}
      ${ids.map(() => `<button data-testimonial-thumb></button>`).join("")}
      <span data-testimonial-current>1</span>
      <button data-testimonial-previous></button>
      <button data-testimonial-next></button>
    </div>`;
});

describe("initTestimonialsCarousel", () => {
  it("moves forward and wraps around at both ends", () => {
    initTestimonialsCarousel();
    click("[data-testimonial-previous]");
    expect(activeSlide()).toBe("c");
    click("[data-testimonial-next]");
    expect(activeSlide()).toBe("a");
  });

  it("syncs photo, thumbnail and counter with the selected case", () => {
    initTestimonialsCarousel();
    const thumbs = document.querySelectorAll<HTMLButtonElement>("[data-testimonial-thumb]");
    thumbs[1].click();
    expect(activeSlide()).toBe("b");
    expect(document.querySelectorAll("[data-testimonial-photo]")[1].hasAttribute("data-active")).toBe(true);
    expect([...thumbs].map((thumb) => thumb.getAttribute("aria-current"))).toEqual(["false", "true", "false"]);
    expect(document.querySelector("[data-testimonial-current]")?.textContent).toBe("2");
  });

  it("advances when the progress bar fills, ignoring other animations", () => {
    initTestimonialsCarousel();
    const root = document.querySelector("[data-testimonials-carousel]")!;
    root.dispatchEvent(new Event("animationend", { bubbles: true }));
    expect(activeSlide()).toBe("a");
    document
      .querySelector("[data-testimonial-progress]")!
      .dispatchEvent(new Event("animationend", { bubbles: true }));
    expect(activeSlide()).toBe("b");
  });

  it("opens the case named in the URL hash", () => {
    window.location.hash = "#c";
    initTestimonialsCarousel();
    expect(activeSlide()).toBe("c");
  });
});
