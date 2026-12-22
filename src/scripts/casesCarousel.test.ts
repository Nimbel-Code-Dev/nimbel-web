import { beforeEach, describe, expect, it, vi } from "vitest";
import { initCasesCarousel } from "./casesCarousel";

const ids = ["a", "b", "c"];

const activeSlide = () => document.querySelector("[data-case-slide][data-active]")?.id;
const click = (selector: string) => document.querySelector<HTMLButtonElement>(selector)!.click();

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", class { observe() {} });
  window.location.hash = "";
  document.body.innerHTML = `
    <div data-cases-carousel>
      ${ids.map((id, i) => `<div data-case-photo ${i === 0 ? "data-active" : ""}><div data-case-progress></div></div>`).join("")}
      ${ids.map((id, i) => `<figure id="${id}" data-case-slide ${i === 0 ? "data-active" : ""}></figure>`).join("")}
      ${ids.map(() => `<button data-case-thumb></button>`).join("")}
      <span data-case-current>1</span>
      <button data-case-previous></button>
      <button data-case-next></button>
    </div>`;
});

describe("initCasesCarousel", () => {
  it("moves forward and wraps around at both ends", () => {
    initCasesCarousel();
    click("[data-case-previous]");
    expect(activeSlide()).toBe("c");
    click("[data-case-next]");
    expect(activeSlide()).toBe("a");
  });

  it("syncs photo, thumbnail and counter with the selected case", () => {
    initCasesCarousel();
    const thumbs = document.querySelectorAll<HTMLButtonElement>("[data-case-thumb]");
    thumbs[1].click();
    expect(activeSlide()).toBe("b");
    expect(document.querySelectorAll("[data-case-photo]")[1].hasAttribute("data-active")).toBe(true);
    expect([...thumbs].map((thumb) => thumb.getAttribute("aria-current"))).toEqual(["false", "true", "false"]);
    expect(document.querySelector("[data-case-current]")?.textContent).toBe("2");
  });

  it("advances when the progress bar fills, ignoring other animations", () => {
    initCasesCarousel();
    const root = document.querySelector("[data-cases-carousel]")!;
    root.dispatchEvent(new Event("animationend", { bubbles: true }));
    expect(activeSlide()).toBe("a");
    document
      .querySelector("[data-case-progress]")!
      .dispatchEvent(new Event("animationend", { bubbles: true }));
    expect(activeSlide()).toBe("b");
  });

  it("opens the case named in the URL hash", () => {
    window.location.hash = "#c";
    initCasesCarousel();
    expect(activeSlide()).toBe("c");
  });
});
