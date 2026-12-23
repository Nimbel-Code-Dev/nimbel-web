import { beforeEach, describe, expect, it, vi } from "vitest";
import { initBooking } from "./booking";

const slots = ["04", "05", "06", "07", "08", "11"].flatMap((day) => [
  `2027-01-${day}T11:00:00Z`,
  `2027-01-${day}T12:00:00Z`,
]);
const get = <T extends HTMLElement>(name: string) => document.querySelector<T>(`[data-booking-${name}]`)!;
const options = (name: string) => [...get(name).querySelectorAll("button")];
const view = () =>
  [...document.querySelectorAll<HTMLElement>("[data-booking-view]")].find(({ hidden }) => !hidden)?.dataset.bookingView;
const visibleMessage = () =>
  [...document.querySelectorAll<HTMLElement>("[data-booking-message]")].find(({ hidden }) => !hidden)?.dataset
    .bookingMessage;

let postStatus: number;
let slotsStatus: number;
let available: string[];
const fetchMock = vi.fn(async (_url: string, init?: RequestInit) =>
  init?.method === "POST"
    ? new Response("{}", { status: postStatus })
    : Response.json({ slots: available }, { status: slotsStatus }),
);

const start = async () => {
  initBooking();
  await vi.waitFor(() => expect(document.querySelector("[data-booking]")!.hasAttribute("aria-busy")).toBe(false));
};

const submitBooking = () => {
  options("times")[1].click();
  get("continue").click();
  get("form").querySelector<HTMLInputElement>("[name=name]")!.value = "Ana";
  get("form").querySelector<HTMLInputElement>("[name=email]")!.value = "ana@example.com";
  get("form").dispatchEvent(new Event("submit", { cancelable: true }));
};

beforeEach(() => {
  postStatus = 201;
  slotsStatus = 200;
  available = slots;
  fetchMock.mockClear();
  vi.stubGlobal("fetch", fetchMock);
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(private callback: (entries: { isIntersecting: boolean }[]) => void) {}
      observe() {
        queueMicrotask(() => this.callback([{ isIntersecting: true }]));
      }
      disconnect() {}
    },
  );
  window.umami = { track: vi.fn() };
  window.history.replaceState(null, "", "/?utm_source=linkedin");
  document.body.innerHTML = `
    <div data-booking data-locale="es" aria-busy="true">
      <div data-booking-view="pick">
        <div data-booking-pickers>
          <button data-booking-previous></button><button data-booking-next></button>
          <div data-booking-days></div><div data-booking-times></div>
        </div>
        <button data-booking-continue disabled></button>
      </div>
      <form data-booking-view="details" data-booking-form hidden>
        <p data-booking-summary></p><button type="button" data-booking-back></button>
        <input name="name"><input name="email"><input name="website"><button data-booking-submit></button>
      </form>
      <div data-booking-view="done" hidden><p data-booking-done-title tabindex="-1"></p><span data-booking-email></span></div>
      ${["empty", "error", "taken"].map((id) => `<p data-booking-message="${id}" hidden></p>`).join("")}
      <a data-booking-fallback hidden></a>
      <template data-booking-day-template><button><span data-weekday></span><span data-date></span></button></template>
      <template data-booking-time-template><button></button></template>
    </div>`;
});

describe("initBooking", () => {
  it("shows five days per page and the times of the first one", async () => {
    await start();
    expect(options("days")).toHaveLength(5);
    expect(options("times")).toHaveLength(2);
    get("next").click();
    expect(options("days")).toHaveLength(1);
    expect(get<HTMLButtonElement>("next").disabled).toBe(true);
  });

  it("books the selected slot with the UTM of the page and tracks it", async () => {
    await start();
    expect(get<HTMLButtonElement>("continue").disabled).toBe(true);
    submitBooking();
    await vi.waitFor(() => expect(view()).toBe("done"));
    const body = JSON.parse(String(fetchMock.mock.calls.at(-1)![1]!.body));
    expect(body).toMatchObject({ start: slots[1], name: "Ana", email: "ana@example.com", utm: { utm_source: "linkedin" } });
    expect(window.umami!.track).toHaveBeenCalledWith("reserva");
  });

  it("goes back to the picker without the slot when it has been taken", async () => {
    postStatus = 409;
    await start();
    submitBooking();
    await vi.waitFor(() => expect(view()).toBe("pick"));
    expect(visibleMessage()).toBe("taken");
    expect(options("times")).toHaveLength(1);
    expect(get<HTMLButtonElement>("continue").disabled).toBe(true);
  });

  it("keeps the form and offers Calendly when the booking fails", async () => {
    postStatus = 502;
    await start();
    submitBooking();
    await vi.waitFor(() => expect(visibleMessage()).toBe("error"));
    expect(view()).toBe("details");
    expect(get("fallback").hidden).toBe(false);
  });

  it("offers Calendly when the slots cannot be loaded or there are none", async () => {
    slotsStatus = 502;
    await start();
    expect(visibleMessage()).toBe("error");
    expect(get("pickers").hidden).toBe(true);
    expect(get("fallback").hidden).toBe(false);
  });
});
