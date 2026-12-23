const DAYS_PER_PAGE = 5;
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

type View = "pick" | "details" | "done";
type Message = "empty" | "error" | "taken";

declare global {
  interface Window {
    umami?: { track: (event: string) => void };
  }
}

export function initBooking(): void {
  document.querySelectorAll<HTMLElement>("[data-booking]").forEach((root) => {
    const find = <T extends HTMLElement>(name: string) => root.querySelector<T>(`[data-booking-${name}]`)!;
    const locale = root.dataset.locale;
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Madrid";
    const format = (options: Intl.DateTimeFormatOptions) =>
      new Intl.DateTimeFormat(locale, { timeZone: timezone, ...options });
    const weekday = format({ weekday: "short" });
    const date = format({ day: "numeric", month: "short" });
    const fullDate = format({ weekday: "long", day: "numeric", month: "long" });
    const time = format({ hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

    const daysBox = find("days");
    const timesBox = find("times");
    const previous = find<HTMLButtonElement>("previous");
    const next = find<HTMLButtonElement>("next");
    const continueButton = find<HTMLButtonElement>("continue");
    const submit = find<HTMLButtonElement>("submit");
    const form = find<HTMLFormElement>("form");

    let days: [string, string[]][] = [];
    let page = 0;
    let selectedDay: string | undefined;
    let selectedSlot: string | undefined;

    const showView = (view: View) =>
      root.querySelectorAll<HTMLElement>("[data-booking-view]").forEach((element) => {
        element.hidden = element.dataset.bookingView !== view;
      });

    const showMessage = (message?: Message) => {
      root.querySelectorAll<HTMLElement>("[data-booking-message]").forEach((element) => {
        element.hidden = element.dataset.bookingMessage !== message;
      });
      find("fallback").hidden = !message || message === "taken";
    };

    const createOption = (template: string, selected: boolean, onSelect: () => void) => {
      const button = find<HTMLTemplateElement>(template).content.firstElementChild!.cloneNode(true) as HTMLButtonElement;
      button.setAttribute("aria-pressed", String(selected));
      button.addEventListener("click", () => {
        button.parentElement!
          .querySelectorAll("button")
          .forEach((option) => option.setAttribute("aria-pressed", String(option === button)));
        onSelect();
      });
      return button;
    };

    const selectSlot = (slot?: string) => {
      selectedSlot = slot;
      continueButton.disabled = !slot;
    };

    const renderTimes = () => {
      const slots = days.find(([day]) => day === selectedDay)?.[1] ?? [];
      timesBox.replaceChildren(
        ...slots.map((slot) => {
          const button = createOption("time-template", slot === selectedSlot, () => selectSlot(slot));
          button.textContent = time.format(new Date(slot));
          return button;
        }),
      );
    };

    const selectDay = (day?: string) => {
      selectedDay = day;
      selectSlot();
      renderTimes();
    };

    const renderDays = () => {
      const start = page * DAYS_PER_PAGE;
      daysBox.replaceChildren(
        ...days.slice(start, start + DAYS_PER_PAGE).map(([day, [slot]]) => {
          const value = new Date(slot);
          const button = createOption("day-template", day === selectedDay, () => selectDay(day));
          button.querySelector("[data-weekday]")!.textContent = weekday.format(value);
          button.querySelector("[data-date]")!.textContent = date.format(value);
          button.setAttribute("aria-label", fullDate.format(value));
          return button;
        }),
      );
      previous.disabled = page === 0;
      next.disabled = start + DAYS_PER_PAGE >= days.length;
    };

    const goToPage = (target: number) => {
      page = target;
      selectDay(days[page * DAYS_PER_PAGE]?.[0]);
      renderDays();
    };

    const setSlots = (slots: string[]) => {
      const groups = new Map<string, string[]>();
      slots.forEach((slot) => {
        const day = fullDate.format(new Date(slot));
        groups.set(day, [...(groups.get(day) ?? []), slot]);
      });
      days = [...groups];
      find("pickers").hidden = !days.length;
      if (!days.length) showMessage("empty");
    };

    const load = async () => {
      try {
        const response = await fetch("/api/booking/slots");
        if (!response.ok) throw new Error(String(response.status));
        setSlots((await response.json()).slots);
        goToPage(0);
      } catch {
        find("pickers").hidden = true;
        showMessage("error");
      }
      root.removeAttribute("aria-busy");
    };

    const dropTakenSlot = () => {
      const day = selectedDay;
      showMessage("taken");
      setSlots(days.flatMap(([, slots]) => slots).filter((slot) => slot !== selectedSlot));
      const index = days.findIndex(([name]) => name === day);
      goToPage(Math.max(0, Math.floor(index / DAYS_PER_PAGE)));
      if (index !== -1) selectDay(day);
      renderDays();
      showView("pick");
    };

    const book = async () => {
      const start = selectedSlot;
      if (!start || submit.disabled) return;
      showMessage();
      submit.disabled = true;
      const params = new URLSearchParams(window.location.search);
      const { name, email, website } = Object.fromEntries(new FormData(form));
      try {
        const response = await fetch("/api/booking", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            start,
            name,
            email,
            website,
            timezone,
            utm: Object.fromEntries(UTM_KEYS.map((key) => [key, params.get(key)])),
          }),
        });
        if (response.status === 409) return dropTakenSlot();
        if (!response.ok) throw new Error(String(response.status));
        find("email").textContent = String(email);
        showView("done");
        find("done-title").focus();
        window.umami?.track("reserva");
      } catch {
        showMessage("error");
      } finally {
        submit.disabled = false;
      }
    };

    root.querySelectorAll("[data-booking-timezone]").forEach((element) => {
      element.textContent = timezone.replaceAll("_", " ");
    });
    previous.addEventListener("click", () => goToPage(page - 1));
    next.addEventListener("click", () => goToPage(page + 1));
    continueButton.addEventListener("click", () => {
      if (!selectedSlot) return;
      const value = new Date(selectedSlot);
      root.querySelectorAll("[data-booking-summary]").forEach((element) => {
        element.textContent = `${fullDate.format(value)}, ${time.format(value)}`;
      });
      showMessage();
      showView("details");
      form.querySelector<HTMLInputElement>("[name=name]")!.focus();
    });
    find("back").addEventListener("click", () => {
      showMessage();
      showView("pick");
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      void book();
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void load();
      },
      { rootMargin: "800px" },
    );
    observer.observe(root);
  });
}
