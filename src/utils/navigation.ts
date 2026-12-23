import type { Locale } from "@/i18n/utils";

export type NavLinkId = "appDevelopment" | "projectRescue" | "pricing" | "cases" | "about" | "blog";

// null = la página aún no existe en ese idioma: se pinta como enlace vacío
export type LocalizedHref = Record<Locale, string | null>;

export interface NavLinkConfig {
  id: NavLinkId;
  href: LocalizedHref;
}

// Orden del menú principal; los textos viven en i18n (sección navbar, misma clave que id)
export const navLinks: readonly NavLinkConfig[] = [
  { id: "appDevelopment", href: { es: "/desarrollo-de-apps/", en: null } },
  { id: "projectRescue", href: { es: "/rescate-de-proyectos/", en: null } },
  { id: "pricing", href: { es: "/cuanto-cuesta-crear-una-app/", en: null } },
  { id: "cases", href: { es: null, en: null } },
  { id: "about", href: { es: "/sobre-nimbel-code/", en: "/en/about-nimbel-code/" } },
  { id: "blog", href: { es: "/blog/", en: null } },
];

export const homeHref: LocalizedHref = { es: "/", en: "/en/" };

export const ctaHref: LocalizedHref = { es: "/#booking", en: "/en/#booking" };
