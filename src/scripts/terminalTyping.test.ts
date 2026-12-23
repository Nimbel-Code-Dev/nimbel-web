import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { initTerminalTyping } from "./terminalTyping";

let enterView: () => void;

const cursor = () => document.querySelector("[data-terminal-cursor]")!;
const home = () => document.querySelector("[data-home]")!;
const rows = () => [...document.querySelectorAll("[data-terminal-line]")];
const texts = () => [...document.querySelectorAll("[data-terminal-text]")].map(({ textContent }) => textContent);
const reduceMotion = (matches: boolean) =>
  vi.spyOn(window, "matchMedia").mockReturnValue({ matches } as MediaQueryList);

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        enterView = () => callback([{ isIntersecting: true }]);
      }
      observe() {}
      disconnect() {}
    },
  );
  document.body.innerHTML = `
    <div data-terminal>
      <p>$ <span data-terminal-text>run</span></p>
      <p data-terminal-line><span data-terminal-text>first</span></p>
      <p data-terminal-line><span data-terminal-text>second</span></p>
      <span data-home><span data-terminal-cursor></span></span>
    </div>`;
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("terminalTyping", () => {
  it("waits with the output hidden and the cursor on the command until it is in view", async () => {
    initTerminalTyping();
    await vi.advanceTimersByTimeAsync(5000);
    expect(rows().every((row) => row.hasAttribute("data-pending"))).toBe(true);
    expect(cursor().previousSibling?.textContent).toBe("");
    expect(texts()).toEqual(["run", "first", "second"]);
  });

  it("types one character at a time and moves the cursor with it", async () => {
    initTerminalTyping();
    enterView();
    await vi.advanceTimersByTimeAsync(60);
    expect(cursor().previousSibling?.textContent).toBe("r");
    expect(cursor().nextSibling?.textContent).toBe("un");
  });

  it("ends with every line visible and the cursor back in its place", async () => {
    initTerminalTyping();
    enterView();
    await vi.advanceTimersByTimeAsync(5000);
    expect(rows().some((row) => row.hasAttribute("data-pending"))).toBe(false);
    expect(texts()).toEqual(["run", "first", "second"]);
    expect(cursor().parentElement).toBe(home());
    expect(cursor().hasAttribute("data-typing")).toBe(false);
  });

  it("leaves the terminal as it is with reduced motion", () => {
    reduceMotion(true);
    initTerminalTyping();
    expect(rows().some((row) => row.hasAttribute("data-pending"))).toBe(false);
    expect(cursor().parentElement).toBe(home());
  });
});
