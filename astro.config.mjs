import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import icon from "astro-icon";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField } from "astro/config";
import path from "node:path";

export default defineConfig({
  site: "https://www.nimbel.net",
  // CSS dentro del HTML: evita la petición que bloquea el renderizado
  build: { inlineStylesheets: "always" },
  // Estático: con output "server" las imágenes van por /_image y dan 404 en Vercel
  // Sin Vercel Web Analytics: la analítica es Umami (decisiones.md, 2026-11-15)
  adapter: vercel(),
  env: {
    schema: {
      CALENDLY_API_TOKEN: envField.string({ context: "server", access: "secret" }),
      CALENDLY_EVENT_TYPE_URI: envField.string({ context: "server", access: "secret" }),
    },
  },
  integrations: [
    // privacidad y los formularios de consultoría IA son noindex: fuera del sitemap
    sitemap({
      filter: (page) =>
        !page.includes("/privacidad") &&
        !page.includes("/consultoria-ia/formulario") &&
        !page.includes("/consultoria-ia/preparacion"),
    }),
    react(),
    // Iconos del design system: Material Symbols (Iconify) + SVG locales de src/assets/icons
    icon({ iconDir: "src/assets/icons" }),
  ],
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve("./src"),
      },
    },
  },
});
