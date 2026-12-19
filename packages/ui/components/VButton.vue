<template>
  <nuxt-link-locale
    v-if="to"
    :to="to"
    :class="classes"
    :aria-label="ariaLabel"
    :aria-disabled="disabled || undefined"
  >
    <slot />
  </nuxt-link-locale>
  <button
    v-else
    :type="type"
    :class="classes"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    :aria-label="ariaLabel"
  >
    <Icon
      v-if="loading"
      name="lucide:loader-circle"
      class="size-4 animate-spin"
    />
    <slot />
  </button>
</template>

<script lang="ts" setup>
import type { VButtonProps } from "~/types/VButton";

const props = withDefaults(defineProps<VButtonProps>(), {
  variant: "primary",
  size: "md",
  type: "button",
});

const variants = {
  primary: "bg-primary text-primary-fg hover:opacity-90",
  secondary: "bg-selected text-primary hover:opacity-80",
  outline: "border border-border bg-surface text-fg hover:bg-hover",
  ghost: "text-fg-secondary hover:bg-hover hover:text-fg",
  bare: "text-fg-secondary hover:text-fg",
  danger: "bg-danger text-white hover:opacity-90",
};

const sizes = {
  sm: "h-8 px-3 text-label",
  md: "h-9 px-4 text-body",
  lg: "h-11 px-6 text-body",
  icon: "size-9 justify-center",
  "icon-sm": "size-[1.875rem] justify-center",
  none: "",
};

const classes = computed(() => [
  "transition-hover inline-flex cursor-pointer items-center gap-2 rounded-md font-medium select-none",
  "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
  variants[props.variant],
  sizes[props.size],
]);
</script>