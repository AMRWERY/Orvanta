<template>
  <nav
    v-if="items.length"
    :aria-label="ariaLabel ?? t('layout.breadcrumb')"
    class="min-w-0"
  >
    <ol class="flex items-center gap-2 text-body">
      <li
        v-for="(item, i) in items"
        :key="`${i}-${item.label}`"
        class="flex min-w-0 items-center gap-2"
      >
        <span v-if="i > 0" class="text-fg-muted" aria-hidden="true">
          {{ separator }}
        </span>
        <!-- Override how a crumb renders: <VBreadcrumb #item="{ item, index, last }"> -->
        <slot
          name="item"
          :item="item"
          :index="i"
          :last="i === items.length - 1"
        >
          <nuxt-link-locale
            v-if="item.to && i < items.length - 1"
            :to="item.to"
            class="transition-hover flex min-w-0 items-center gap-1.5 text-fg-secondary hover:text-fg"
          >
            <Icon v-if="item.icon" :name="item.icon" class="size-4 shrink-0" />
            <span class="truncate">{{ item.label }}</span>
          </nuxt-link-locale>
          <span
            v-else
            class="flex min-w-0 items-center gap-1.5"
            :class="
              i === items.length - 1
                ? 'font-medium text-fg'
                : 'text-fg-secondary'
            "
            :aria-current="i === items.length - 1 ? 'page' : undefined"
          >
            <Icon v-if="item.icon" :name="item.icon" class="size-4 shrink-0" />
            <span class="truncate">{{ item.label }}</span>
          </span>
        </slot>
      </li>
    </ol>
  </nav>
</template>

<script lang="ts" setup>
import type { VBreadcrumbProps } from "~/types/VBreadcrumb";

const { t } = useI18n();

withDefaults(defineProps<VBreadcrumbProps>(), {
  separator: "/",
});
</script>
