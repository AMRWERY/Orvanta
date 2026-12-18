// Global title template: "<page title> · Orvanta" (or just "Orvanta" when a page sets no title).
export default defineNuxtPlugin((nuxtApp) => {
  const i18n = nuxtApp.$i18n as { t: (key: string) => string };
  useHead({
    titleTemplate: (title) => (title ? `${title} · ${i18n.t("app.name")}` : i18n.t("app.name")),
  });
});
