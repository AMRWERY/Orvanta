<template>
  <div
    role="group"
    :aria-label="t('common.theme')"
    class="relative inline-flex h-9 items-center rounded-full border border-border bg-surface p-0.5"
  >
    <!-- Sliding thumb: positioned with logical inset so it also slides correctly in RTL -->
    <span
      aria-hidden="true"
      class="pointer-events-none absolute top-0.5 size-[1.875rem] rounded-full bg-elevated shadow-sm ring-1 ring-border transition-[inset-inline-start] duration-250 ease-standard"
      :style="{
        insetInlineStart: `calc(0.125rem + ${activeIndex} * 1.875rem)`,
      }"
    />
    <VButton
      v-for="o in options"
      :key="o.mode"
      variant="bare"
      size="icon-sm"
      class="relative rounded-full"
      :class="mode === o.mode ? 'text-primary' : ''"
      :aria-pressed="mode === o.mode"
      :aria-label="t('theme.' + o.mode)"
      :title="t('theme.' + o.mode)"
      @click="setMode(o.mode)"
    >
      <Icon
        :name="o.icon"
        class="size-4 transition-transform duration-250"
        :class="mode === o.mode ? 'scale-110' : ''"
      />
    </VButton>
  </div>
</template>

<script lang="ts" setup>
import type { ThemeOption } from "~/types/VThemeToggle";

const { t } = useI18n();
const { mode, setMode } = useTheme();

// Light / Dark / System. The new theme expands as a circle from the screen centre.
const options: ThemeOption[] = [
  { mode: "dark", icon: "lucide:moon" },
  { mode: "light", icon: "lucide:sun" },
  { mode: "system", icon: "lucide:monitor" },
];

const activeIndex = computed(() =>
  Math.max(
    0,
    options.findIndex((o) => o.mode === mode.value),
  ),
);
</script>