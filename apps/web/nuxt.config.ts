export default defineNuxtConfig({
  extends: ["@orvanta/config", "@orvanta/ui"],
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      apiBase: "http://localhost:4000/api/v1",
      siteUrl: "http://localhost:3000", // override with NUXT_PUBLIC_SITE_URL
    },
  },
});
