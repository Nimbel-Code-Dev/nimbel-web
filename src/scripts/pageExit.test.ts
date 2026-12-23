import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { initPageExit } from "./pageExit";

const isLeaving = () => "leaving" in document.documentElement.dataset;

let finishExit: () => void;

function startNavigation(load: () => Promise<void> = async () => {}) {
  const controller = new AbortController();
  const event = Object.assign(new Event("astro:before-preparation", { cancelable: true }), {
    loader: load,
    signal: controller.signal,
  });
  document.dispatchEvent(event);
  return { event, controller, done: event.loader() };
}

beforeAll(initPageExit);

beforeEach(() => {
  delete document.documentElement.dataset.leaving;
  document.body.innerHTML = "<main></main>";
  const finished = new Promise<void>((resolve) => (finishExit = resolve));
  document.querySelector("main")!.getAnimations = () => [{ finished } as unknown as Animation];
});

describe("initPageExit", () => {
  it("waits for the exit animation even when the page is already loaded", async () => {
    let swapped = false;
    const { done } = startNavigation();
    void done.then(() => (swapped = true));
    await new Promise((resolve) => setTimeout(resolve));
    expect(isLeaving()).toBe(true);
    expect(swapped).toBe(false);
    finishExit();
    await done;
    expect(swapped).toBe(true);
    expect(isLeaving()).toBe(true);
  });

  it("shows the page again when the navigation is cancelled", async () => {
    const { event, done } = startNavigation();
    event.preventDefault();
    finishExit();
    await done;
    expect(isLeaving()).toBe(false);
  });

  it("keeps the exit when a newer navigation replaces the previous one", async () => {
    const first = startNavigation();
    first.controller.abort();
    const second = startNavigation();
    finishExit();
    await Promise.all([first.done, second.done]);
    expect(isLeaving()).toBe(true);
  });
});
