export default defineNuxtConfig({
  extends: ["@orvanta/config", "@orvanta/ui"],
  devtools: { enabled: true },
  // No folder prefix: components/layouts/app-sidebar.vue -> <AppSidebar />
  components: [{ path: "~/components", pathPrefix: false }],
  runtimeConfig: {
    public: {
      apiBase: "http://localhost:4000/api/v1",
      siteUrl: "http://localhost:3000", // override with NUXT_PUBLIC_SITE_URL
    },
  },
});
