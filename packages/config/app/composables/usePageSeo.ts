import type { PageSeoOptions } from "~/types/seo";

/**
 * Single entry point for page SEO - every page MUST call it (see CLAUDE.md).
 * Wraps useSeoMeta: title, description, Open Graph, Twitter card, robots, locale alternates.
 * Canonical + hreflang links come from useLocaleHead in app.vue.
 *
 *   usePageSeo(() => ({ title: t("nav.sales"), description: t("sales.seo") }));
 */
export const usePageSeo = (options: MaybeRefOrGetter<PageSeoOptions>) => {
  const { t, locale, locales } = useI18n();
  const route = useRoute();
  const siteUrl = (useRuntimeConfig().public.siteUrl as string | undefined)?.replace(/\/$/, "") ?? "";

  const o = computed(() => toValue(options));
  const description = computed(() => o.value.description ?? t("seo.defaultDescription"));
  const abs = (path: string) => (/^https?:\/\//.test(path) ? path : `${siteUrl}${path}`);
  const lang = (code: string) => (locales.value.find((l) => l.code === code)?.language ?? code).replace("-", "_");

  useSeoMeta({
    title: () => o.value.title,
    description: () => description.value,
    robots: () => (o.value.index ? "index, follow" : "noindex, nofollow"),

    ogTitle: () => o.value.title,
    ogDescription: () => description.value,
    ogType: () => o.value.type ?? "website",
    ogSiteName: () => t("app.name"),
    ogUrl: () => abs(route.path),
    ogImage: () => (o.value.image ? abs(o.value.image) : undefined),
    ogLocale: () => lang(locale.value),
    ogLocaleAlternate: () => locales.value.filter((l) => l.code !== locale.value).map((l) => lang(l.code)),

    twitterCard: () => (o.value.image ? "summary_large_image" : "summary"),
    twitterTitle: () => o.value.title,
    twitterDescription: () => description.value,
    twitterImage: () => (o.value.image ? abs(o.value.image) : undefined),
  });
};
