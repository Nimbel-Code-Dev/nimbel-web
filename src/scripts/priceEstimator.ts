export const FACTOR_WEIGHTS = {
  screens: 1.2,
  users: 0.8,
  integrations: 1.1,
  payments: 0.9,
  sensitiveData: 1,
  platforms: 1,
};

export type Factor = keyof typeof FACTOR_WEIGHTS;

const MIN_PRICE = 5000;
const MAX_PRICE = 30000;
const PRICE_STEP = 500;
const WEIGHT_FOR_MAX_PRICE = 3.3;

export function estimatePrice(levels: Record<Factor, number>): { price: number; ratio: number } {
  const weight = (Object.keys(FACTOR_WEIGHTS) as Factor[]).reduce(
    (total, factor) => total + (FACTOR_WEIGHTS[factor] * levels[factor]) / 100,
    0,
  );
  const ratio = Math.min(1, weight / WEIGHT_FOR_MAX_PRICE);
  const price = Math.round((MIN_PRICE + (MAX_PRICE - MIN_PRICE) * ratio) / PRICE_STEP) * PRICE_STEP;
  return { price, ratio };
}

export function formatPrice(price: number, locale: string, maxLabel: string): string {
  if (price >= MAX_PRICE) return maxLabel;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
    useGrouping: "always",
  }).format(price);
}

export const litSegments = (ratio: number, total: number): number => Math.max(1, Math.round(ratio * total));

export function initPriceEstimator(): void {
  document.querySelectorAll<HTMLElement>("[data-price-estimator]").forEach((estimator) => {
    const inputs = [...estimator.querySelectorAll<HTMLInputElement>("[data-price-factor]")];
    const segments = [...estimator.querySelectorAll<HTMLElement>("[data-price-segment]")];
    const output = estimator.querySelector<HTMLOutputElement>("[data-price-output]")!;

    const update = () => {
      const levels = Object.fromEntries(
        inputs.map(({ dataset, valueAsNumber }) => [dataset.priceFactor, valueAsNumber]),
      ) as Record<Factor, number>;
      const { price, ratio } = estimatePrice(levels);

      inputs.forEach((input) => input.parentElement!.style.setProperty("--level", `${input.value}%`));
      const lit = litSegments(ratio, segments.length);
      segments.forEach((segment, i) => segment.toggleAttribute("data-lit", i < lit));
      output.value = formatPrice(price, document.documentElement.lang, output.dataset.maxLabel!);
    };

    estimator.addEventListener("input", update);
    update();
  });
}
