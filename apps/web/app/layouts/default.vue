<template>
  <div class="min-h-screen">
    <!-- Sidebar: 260px expanded / 76px collapsed; hidden on mobile -->
    <aside
      class="transition-sidebar fixed inset-y-0 start-0 z-30 hidden border-e border-border bg-sidebar backdrop-blur-xl lg:block"
      :class="collapsed ? 'w-sidebar-collapsed' : 'w-sidebar'"
    >
      <div class="flex h-topbar items-center gap-3 px-5">
        <VLogo :wordmark="!collapsed" />
      </div>
      <nav class="space-y-1 px-3 py-2">
        <nuxt-link-locale
          v-for="m in modules"
          :key="m"
          to="/"
          class="transition-hover flex items-center gap-3 rounded-md px-3 py-2 text-body text-fg-secondary hover:bg-hover hover:text-fg"
        >
          <Icon name="lucide:layout-grid" class="size-5 shrink-0" />
          <span v-if="!collapsed">{{ t(`nav.${m}`) }}</span>
        </nuxt-link-locale>
      </nav>
    </aside>

    <div
      class="transition-sidebar"
      :class="collapsed ? 'lg:ps-sidebar-collapsed' : 'lg:ps-sidebar'"
    >
      <header
        class="sticky top-0 z-20 flex h-topbar items-center gap-3 border-b border-border bg-surface px-6 backdrop-blur-xl"
      >
        <VButton
          variant="ghost"
          size="icon"
          class="hidden lg:inline-flex"
          aria-label="Toggle sidebar"
          @click="collapsed = !collapsed"
        >
          <Icon name="lucide:panel-left" class="size-5 rtl:-scale-x-100" />
        </VButton>
        <div class="relative max-w-md flex-1">
          <Icon
            name="lucide:search"
            class="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-fg-muted"
          />
          <input
            type="search"
            :placeholder="t('common.search')"
            :aria-label="t('common.search')"
            class="w-full rounded-md border border-border bg-background py-2 ps-9 pe-3 text-body"
          />
        </div>
        <div class="ms-auto flex items-center gap-3">
          <VThemeToggle />

          <VLocaleToggle />
        </div>
      </header>
      <main class="mx-auto max-w-content p-6 lg:p-8"><slot /></main>
    </div>
  </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();

const collapsed = useLocalStorage("orvanta_sidebar_collapsed", false);

const modules = [
  "dashboard",
  "crm",
  "sales",
  "procurement",
  "inventory",
  "finance",
  "hr",
  "settings",
];
</script>