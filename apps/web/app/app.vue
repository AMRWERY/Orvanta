<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts" setup>
const head = useLocaleHead({ dir: true, seo: true });

useHead({
  htmlAttrs: {
    lang: () => head.value.htmlAttrs?.lang,
    dir: () => head.value.htmlAttrs?.dir,
  },
  // canonical + hreflang alternates (og/twitter meta are owned by usePageSeo)
  link: () => head.value.link ?? [],
});
</script>
