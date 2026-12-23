const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"];

export function initGuideForm(navigate: (url: string) => void): void {
  document.querySelectorAll<HTMLFormElement>("[data-guide-form]").forEach((form) => {
    const submit = form.querySelector<HTMLButtonElement>("[data-guide-submit]")!;
    const fields = [...form.querySelectorAll<HTMLInputElement>("input[required]")];

    const showErrors = (names: string[]) => {
      form.querySelectorAll<HTMLElement>("[data-guide-error]").forEach((element) => {
        element.hidden = !names.includes(element.dataset.guideError!);
      });
      fields.forEach((field) => field.setAttribute("aria-invalid", String(names.includes(field.name))));
      fields.find(({ name }) => names.includes(name))?.focus();
    };

    const send = async () => {
      if (submit.disabled) return;
      const invalid = fields.filter((field) => !field.value.trim() || !field.checkValidity()).map(({ name }) => name);
      showErrors(invalid);
      if (invalid.length) return;

      submit.disabled = true;
      const body = new FormData(form);
      const params = new URLSearchParams(window.location.search);
      UTM_KEYS.forEach((key) => body.set(key, params.get(key) ?? ""));
      try {
        const response = await fetch(form.action, { method: "POST", body });
        if (response.ok) return navigate(form.dataset.success!);
        const { errores } = await response.json();
        showErrors(errores ? Object.keys(errores) : ["envio"]);
      } catch {
        showErrors(["envio"]);
      } finally {
        submit.disabled = false;
      }
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      void send();
    });
  });
}
