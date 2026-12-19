<template>
  <div class="min-h-screen">
    <!-- Mobile drawer backdrop -->
    <div
      v-if="mobileOpen"
      class="fixed inset-0 z-30 bg-fg/40 lg:hidden"
      aria-hidden="true"
      @click="mobileOpen = false"
    />

    <app-sidebar
      :org="org"
      :collapsed="collapsed"
      :open="mobileOpen"
      @close="mobileOpen = false"
    />

    <div
      class="transition-sidebar"
      :class="collapsed ? 'lg:ps-sidebar-collapsed' : 'lg:ps-sidebar'"
    >
      <app-topbar
        :user="user"
        @open-menu="mobileOpen = true"
        @toggle-sidebar="collapsed = !collapsed"
      />
      <main class="mx-auto max-w-content p-4 sm:p-6 lg:p-8"><slot /></main>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { OrgSummary, UserSummary } from "~~/types/layout";

const collapsed = useLocalStorage("orvanta_sidebar_collapsed", false);
const mobileOpen = ref(false);

// Close the mobile drawer after every navigation.
watch(
  () => useRoute().fullPath,
  () => {
    mobileOpen.value = false;
  },
);

// Placeholder tenant/user until auth + tenant data exist.
const org: OrgSummary = {
  name: "Al-Futtaim Trading",
  initials: "AF",
  plan: "Enterprise",
  branches: 4,
};

const user: UserSummary = { initials: "TM" };
</script>
