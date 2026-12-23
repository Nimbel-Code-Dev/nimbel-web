import { beforeEach, describe, expect, it, vi } from "vitest";
import { initGuideForm } from "./guideForm";

const navigate = vi.fn();
const fetchMock = vi.fn<(url: string, init: RequestInit) => Promise<Response>>();
const input = (name: string) => document.querySelector<HTMLInputElement>(`[name=${name}]`)!;
const submitButton = () => document.querySelector<HTMLButtonElement>("[data-guide-submit]")!;
const visibleErrors = () =>
  [...document.querySelectorAll<HTMLElement>("[data-guide-error]")]
    .filter(({ hidden }) => !hidden)
    .map(({ dataset }) => dataset.guideError);

const submit = (linkedin = "https://www.linkedin.com/in/ana") => {
  input("nombre").value = "Ana";
  input("correo").value = "ana@example.com";
  input("linkedin").value = linkedin;
  document.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
};

beforeEach(() => {
  navigate.mockClear();
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  window.history.replaceState(null, "", "/?utm_source=linkedin");
  document.body.innerHTML = `
    <form data-guide-form data-success="/gracias/" action="/api/guia-precios">
      <input name="nombre" required><p data-guide-error="nombre" hidden></p>
      <input name="correo" type="email" required><p data-guide-error="correo" hidden></p>
      <input name="linkedin" pattern=".*linkedin\\.com/.*" required><p data-guide-error="linkedin" hidden></p>
      <input name="web"><button data-guide-submit></button>
      <p data-guide-error="envio" hidden></p>
    </form>`;
  initGuideForm(navigate);
});

describe("initGuideForm", () => {
  it("sends the form with the UTM of the page and opens the thank you page", async () => {
    fetchMock.mockResolvedValue(Response.json({ ok: true }));
    submit();
    await vi.waitFor(() => expect(navigate).toHaveBeenCalledWith("/gracias/"));
    const body = fetchMock.mock.calls[0][1].body as FormData;
    expect(Object.fromEntries(body)).toMatchObject({
      nombre: "Ana",
      correo: "ana@example.com",
      linkedin: "https://www.linkedin.com/in/ana",
      utm_source: "linkedin",
      utm_medium: "",
    });
  });

  it("marks the invalid field without calling the server", () => {
    submit("ana");
    expect(visibleErrors()).toEqual(["linkedin"]);
    expect(input("linkedin").getAttribute("aria-invalid")).toBe("true");
    expect(document.activeElement).toBe(input("linkedin"));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("shows the field errors that the server returns", async () => {
    fetchMock.mockResolvedValue(Response.json({ ok: false, errores: { correo: "x" } }, { status: 400 }));
    submit();
    await vi.waitFor(() => expect(visibleErrors()).toEqual(["correo"]));
    expect(submitButton().disabled).toBe(false);
  });

  it("keeps the form and shows the error when it cannot be sent", async () => {
    fetchMock.mockResolvedValue(Response.json({ ok: false }, { status: 502 }));
    submit();
    await vi.waitFor(() => expect(visibleErrors()).toEqual(["envio"]));
    expect(navigate).not.toHaveBeenCalled();
    expect(submitButton().disabled).toBe(false);
  });
});
