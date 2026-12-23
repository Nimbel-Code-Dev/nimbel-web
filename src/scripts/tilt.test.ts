import { beforeEach, describe, expect, it } from "vitest";
import { initTilt } from "./tilt";

const area = () => document.querySelector<HTMLElement>("[data-tilt-area]")!;
const tilt = () => ["--tilt-x", "--tilt-y"].map((name) => area().style.getPropertyValue(name));
const move = (clientX: number, clientY: number, pointerType = "mouse") =>
  area().dispatchEvent(Object.assign(new MouseEvent("pointermove", { clientX, clientY }), { pointerType }));

beforeEach(() => {
  document.body.innerHTML = `<div data-tilt-area><div class="tilt"></div></div>`;
  area().getBoundingClientRect = () => new DOMRect(100, 50, 400, 200);
  initTilt();
});

describe("tilt", () => {
  it("goes from -1 to 1 across the area, with 0 in the center", () => {
    move(100, 50);
    expect(tilt().map(Number)).toEqual([-1, -1]);
    move(300, 150);
    expect(tilt().map(Number)).toEqual([0, 0]);
    move(500, 250);
    expect(tilt().map(Number)).toEqual([1, 1]);
  });

  it("goes back to rest when the pointer leaves", () => {
    move(500, 250);
    area().dispatchEvent(new MouseEvent("pointerleave"));
    expect(tilt()).toEqual(["", ""]);
  });

  it("ignores touch", () => {
    move(500, 250, "touch");
    expect(tilt()).toEqual(["", ""]);
  });
});
