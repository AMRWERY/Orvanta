<template>
  <span
    class="inline-flex items-center gap-2.5"
    role="img"
    :aria-label="t('app.name')"
  >
    <!-- Light mode: dark wordmark. Dark mode: light wordmark. -->
    <img
      src="/svg/orvanta-logo-animated-light.svg"
      alt=""
      :width="size"
      class="h-auto max-w-full dark:hidden"
      style="aspect-ratio: 620 / 160"
    />
    <img
      src="/svg/orvanta-logo-animated.svg"
      alt=""
      :width="size"
      class="hidden h-auto max-w-full dark:block"
      style="aspect-ratio: 620 / 160"
    />
  </span>
</template>

<script lang="ts" setup>
// Mark never mirrors in RTL (docs/design/RTL_LTR_GUIDELINES.md).
const { t } = useI18n();

withDefaults(defineProps<{ size?: number }>(), {
  size: 220,
});
</script>
