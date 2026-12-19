<template>
  <nav v-if="items.length" :aria-label="t('layout.breadcrumb')" class="min-w-0">
    <ol class="flex items-center gap-2 text-body">
      <li
        v-for="(item, i) in items"
        :key="i"
        class="flex min-w-0 items-center gap-2"
      >
        <span v-if="i > 0" class="text-fg-muted" aria-hidden="true">/</span>
        <nuxt-link-locale
          v-if="item.to && i < items.length - 1"
          :to="item.to"
          class="transition-hover truncate text-fg-secondary hover:text-fg"
        >
          {{ item.label }}
        </nuxt-link-locale>
        <span
          v-else
          class="truncate font-medium text-fg"
          :aria-current="i === items.length - 1 ? 'page' : undefined"
        >
          {{ item.label }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<script lang="ts" setup>
import type { BreadcrumbProps } from "~~/types/layout";

const { t } = useI18n();

defineProps<BreadcrumbProps>();
</script>
