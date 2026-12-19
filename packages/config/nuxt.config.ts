import tailwindcss from "@tailwindcss/vite";
import { config as loadEnv } from "dotenv";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Load the monorepo-root .env (apps/web -> ../../.env resolved from this package)
const here = dirname(fileURLToPath(import.meta.url));
loadEnv({ path: join(here, "../../.env"), quiet: true });

/**
 * Shared Nuxt layer for Orvanta. Apps consume it with:
 *   export default defineNuxtConfig({ extends: ["@orvanta/config"] })
 */
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  modules: [
    "@pinia/nuxt",
    "@vueuse/nuxt",
    "@nuxtjs/i18n",
    "@vee-validate/nuxt",
    "@nuxt/icon",
    "@nuxt/fonts",
  ],

  css: [join(here, "app/assets/css/tailwind.css")],
  vite: { plugins: [tailwindcss()] },

  // Google fonts are downloaded at build time and self-hosted by @nuxt/fonts.
  fonts: {
    families: [
      { name: "Inter", provider: "google", weights: [400, 500, 600, 700] },
      {
        name: "IBM Plex Sans Arabic",
        provider: "google",
        weights: [400, 500, 600, 700],
      },
    ],
  },

  i18n: {
    // "prefix" => the locale is always visible in the URL: /en/... and /ar/...
    // Absolute origin for SEO tags (canonical / hreflang). Set NUXT_PUBLIC_SITE_URL in production.
    baseUrl: process.env.NUXT_PUBLIC_SITE_URL || "http://localhost:3000",
    strategy: "prefix",
    // Absolute base for canonical / hreflang links
    baseUrl: process.env.NUXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    defaultLocale: "en",
    locales: [
      {
        code: "en",
        language: "en-US",
        name: "English",
        dir: "ltr",
        files: ["en.json"],
      },
      {
        code: "ar",
        language: "ar-EG",
        name: "العربية",
        dir: "rtl",
        files: ["ar.json"],
      },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "orvanta_locale",
      redirectOn: "root",
      fallbackLocale: "en",
    },
  },

  veeValidate: { autoImports: true },

  icon: { serverBundle: "remote" },
  app: {
    head: {
      link: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
      meta: [{ name: "theme-color", content: "#6366F1" }],
    },
  },
});
