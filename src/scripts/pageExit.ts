import type { TransitionBeforePreparationEvent } from "astro:transitions/client";

async function playExit(): Promise<void> {
  document.documentElement.dataset.leaving = "";
  const animations = document.querySelector("main")?.getAnimations() ?? [];
  await Promise.allSettled(animations.map(({ finished }) => finished));
}

export function initPageExit(): void {
  let latestNavigation: Event | undefined;

  document.addEventListener("astro:before-preparation", (event) => {
    const navigation = event as TransitionBeforePreparationEvent;
    const load = navigation.loader;
    latestNavigation = navigation;

    navigation.loader = async () => {
      await Promise.all([load(), playExit()]);
      // Si no llega a haber cambio de página (descarga, ancla a media carga), nadie más quita la marca
      const cancelled = navigation.defaultPrevented || navigation.signal.aborted;
      if (cancelled && latestNavigation === navigation) delete document.documentElement.dataset.leaving;
    };
  });
}
