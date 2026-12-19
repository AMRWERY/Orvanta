<template>
  <span
    class="inline-flex items-center gap-2.5"
    role="img"
    :aria-label="t('app.name')"
  >
    <img
      src="/svg/orvanta-logo-animated.svg"
      alt=""
      :width="size"
      class="h-auto max-w-full"
      style="aspect-ratio: 520 / 140"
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
