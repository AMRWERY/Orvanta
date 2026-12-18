<script lang="ts" setup>
const { t } = useI18n();
usePageSeo(() => ({ title: t("nav.dashboard"), description: t("app.tagline") }));
</script>

<template>
  <section>
    <h1 class="text-page-title font-bold">{{ t("app.name") }}</h1>
    <p class="mt-1 text-body text-fg-secondary">{{ t("app.tagline") }}</p>
    <div class="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div v-for="k in 4" :key="k" class="transition-card rounded-lg border border-border bg-surface p-4 shadow-sm hover:shadow-md">
        <p class="text-label text-fg-secondary">KPI {{ k }}</p>
        <p class="tabular mt-1 text-section font-bold">{{ (k * 12345.67).toLocaleString($i18n.locale === 'ar' ? 'ar-EG' : 'en-US') }}</p>
      </div>
    </div>
  </section>
</template>
