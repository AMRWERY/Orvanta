<template>
  <span
    aria-hidden="true"
    class="inline-flex shrink-0 items-center justify-center font-semibold select-none"
    :class="[sizes[size], shapes[shape], tones[tone]]"
  >
    {{ initials }}
  </span>
</template>

<script lang="ts" setup>
import type { VAvatarProps } from "~/types/VAvatar";

withDefaults(defineProps<VAvatarProps>(), {
  size: "md",
  shape: "circle",
  tone: "soft",
});

const sizes = {
  sm: "size-6 text-caption",
  md: "size-8 text-label",
};

const shapes = {
  circle: "rounded-full",
  square: "rounded-md",
};

const tones = {
  solid: "bg-primary text-primary-fg",
  soft: "bg-selected text-primary",
};
</script>
