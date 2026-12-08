import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import path from "node:path";

export default defineConfig({
  site: "https://www.nimbel.net",
  // CSS dentro del HTML: evita la petición que bloquea el renderizado
  build: { inlineStylesheets: "always" },
  // Estático: con output "server" las imágenes van por /_image y dan 404 en Vercel
  // Sin Vercel Web Analytics: la analítica es Umami (decisiones.md, 2026-11-15)
  adapter: vercel(),
  // Dominios desde los que se aceptan envíos de formularios (/api/guia-precios).
  // Sin esto, la función de Vercel se ve como https://localhost y rechaza el envío.
  security: {
    allowedDomains: [
      { hostname: "www.nimbel.net", protocol: "https" },
      { hostname: "**.vercel.app", protocol: "https" },
    ],
  },
  integrations: [
    // privacidad y las páginas de gracias son noindex: no deben aparecer en el sitemap
    sitemap({ filter: (page) => !page.includes("/privacidad") && !page.includes("/gracias") }),
    react(),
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
