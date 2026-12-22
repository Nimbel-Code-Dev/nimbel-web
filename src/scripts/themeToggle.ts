export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

export function getCurrentTheme(root: HTMLElement = document.documentElement): Theme {
  if (root.classList.contains("dark")) return "dark";
  if (root.classList.contains("light")) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function applyTheme(theme: Theme, root: HTMLElement = document.documentElement): void {
  root.classList.remove("light", "dark");
  root.classList.add(theme);
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}

export function initThemeToggle(): void {
  const toggles = document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]");

  const sync = () => {
    const isDark = getCurrentTheme() === "dark";
    toggles.forEach((toggle) => toggle.setAttribute("aria-checked", String(isDark)));
  };

  toggles.forEach((toggle) =>
    toggle.addEventListener("click", () => {
      applyTheme(getCurrentTheme() === "dark" ? "light" : "dark");
      sync();
    }),
  );

  sync();
}
