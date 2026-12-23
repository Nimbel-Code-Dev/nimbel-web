import { beforeEach, describe, expect, it } from "vitest";
import { FACTOR_WEIGHTS, estimatePrice, formatPrice, initPriceEstimator, type Factor } from "./priceEstimator";

const factors = Object.keys(FACTOR_WEIGHTS) as Factor[];
const levels = (top: Factor[]) =>
  Object.fromEntries(factors.map((factor) => [factor, top.includes(factor) ? 100 : 0])) as Record<Factor, number>;
const normalize = (text: string) => text.replace(/\s/g, " ");

describe("estimatePrice", () => {
  it("starts at the MVP price", () => {
    expect(estimatePrice(levels([])).price).toBe(5000);
  });

  it("reaches the maximum with any four factors at the top, but not with two", () => {
    factors.forEach((a, i) =>
      factors.slice(i + 1).forEach((b) => {
        expect(estimatePrice(levels([a, b])).price).toBeLessThan(30000);
        expect(estimatePrice(levels(factors.filter((factor) => factor !== a && factor !== b))).price).toBe(30000);
      }),
    );
  });
});

describe("formatPrice", () => {
  it("formats each language and uses the label at the maximum", () => {
    expect(normalize(formatPrice(5000, "es", "Desde 30.000 €"))).toBe("5.000 €");
    expect(formatPrice(18000, "en", "From €30,000")).toBe("€18,000");
    expect(formatPrice(30000, "es", "Desde 30.000 €")).toBe("Desde 30.000 €");
  });
});

describe("initPriceEstimator", () => {
  beforeEach(() => {
    document.documentElement.lang = "es";
    document.body.innerHTML = `
      <div data-price-estimator>
        ${factors.map((factor) => `<div><input type="range" value="0" data-price-factor="${factor}"></div>`).join("")}
        ${"<span data-price-segment></span>".repeat(14)}
        <output data-price-output data-max-label="Desde 30.000 €"></output>
      </div>`;
    initPriceEstimator();
  });

  it("updates the fader, the meter and the price when a fader moves", () => {
    const output = document.querySelector("output")!;
    const lit = () => document.querySelectorAll("[data-lit]").length;
    expect(normalize(output.value)).toBe("5.000 €");
    expect(lit()).toBe(1);

    document.querySelectorAll("input").forEach((input) => {
      input.value = "100";
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    expect(output.value).toBe("Desde 30.000 €");
    expect(lit()).toBe(14);
    expect(document.querySelector("input")!.parentElement!.style.getPropertyValue("--level")).toBe("100%");
  });
});
