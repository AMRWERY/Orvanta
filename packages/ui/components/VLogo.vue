<template>
  <span
    class="inline-flex items-center gap-2.5"
    role="img"
    :aria-label="t('app.name')"
  >
    <svg :width="size" :height="size" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient
          id="orvanta-g"
          x1="8"
          y1="8"
          x2="56"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#6366F1" />
          <stop offset="1" stop-color="#8B5CF6" />
        </linearGradient>
      </defs>
      <path
        d="M32 10a22 22 0 1 0 22 22"
        fill="none"
        stroke="url(#orvanta-g)"
        stroke-width="8"
        stroke-linecap="round"
      />
      <circle cx="50" cy="14" r="6" fill="#8B5CF6" />
      <circle cx="32" cy="32" r="5" fill="#6366F1" />
      <path
        d="M36 28l12-12"
        stroke="#8B5CF6"
        stroke-width="3"
        stroke-linecap="round"
      />
    </svg>
    <span
      v-if="wordmark"
      class="text-card-title font-bold tracking-tight text-fg"
      >{{ t("app.name") }}</span
    >
  </span>
</template>

<script lang="ts" setup>
// Mark never mirrors in RTL (docs/design/RTL_LTR_GUIDELINES.md). Wordmark follows text colour.
const { t } = useI18n();

withDefaults(defineProps<{ wordmark?: boolean; size?: number }>(), {
  wordmark: true,
  size: 32,
});
</script>