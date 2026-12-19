<template>
  <aside
    class="transition-sidebar fixed inset-y-0 start-0 z-40 flex w-sidebar flex-col border-e border-border bg-background lg:z-30 lg:translate-x-0 lg:rtl:translate-x-0 lg:bg-sidebar lg:backdrop-blur-xl"
    :class="[
      collapsed ? 'lg:w-sidebar-collapsed' : '',
      open ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full',
    ]"
  >
    <!-- Brand -->
    <div
      class="flex h-topbar shrink-0 items-center justify-between border-b border-border px-5"
      :class="collapsed ? 'lg:justify-center lg:px-0' : ''"
    >
      <VLogo class="sidebar-fade" :class="collapsed ? 'lg:sidebar-hide' : ''" />
      <img
        src="/favicon.ico"
        alt=""
        class="sidebar-fade sidebar-hide hidden size-8 lg:block"
        :class="collapsed ? 'lg:sidebar-show' : ''"
      />
      <VButton
        variant="ghost"
        size="icon"
        class="lg:hidden"
        :aria-label="t('layout.closeMenu')"
        @click="emit('close')"
      >
        <Icon name="lucide:x" class="size-5" />
      </VButton>
    </div>

    <!-- Organization -->
    <div class="shrink-0 overflow-hidden border-b border-border p-3">
      <org-switcher :org="org" :collapsed="collapsed" />
    </div>

    <!-- Navigation -->
    <nav
      :aria-label="t('layout.mainNavigation')"
      class="flex-1 overflow-y-auto px-3 py-3"
    >
      <div v-for="(group, gi) in navGroups" :key="group.key" class="mb-3">
        <p
          class="sidebar-fade px-2 pb-1.5 text-caption font-medium tracking-wider text-fg-muted uppercase"
          :class="collapsed ? 'lg:sidebar-hide' : ''"
        >
          {{ t(`nav.groups.${group.key}`) }}
        </p>
        <hr
          v-if="gi > 0"
          class="transition-sidebar mx-2 border-border"
          :class="collapsed ? 'mb-2 border-t opacity-100' : 'mb-0 border-t-0 opacity-0'"
        />
        <ul class="space-y-1">
          <li v-for="item in group.items" :key="item.key">
            <nuxt-link-locale
              :to="item.to"
              :title="collapsed ? t(`nav.${item.key}`) : undefined"
              :aria-current="isActive(item) ? 'page' : undefined"
              class="transition-hover relative flex items-center gap-3 rounded-md px-3 py-2 text-body font-medium"
              :class="[
                isActive(item)
                  ? 'bg-selected text-primary'
                  : 'text-fg-secondary hover:bg-hover hover:text-fg',
                collapsed ? 'lg:justify-center lg:gap-0 lg:px-0' : '',
              ]"
              @click="emit('close')"
            >
              <Icon :name="item.icon" class="size-5 shrink-0" />
              <span class="sidebar-fade flex-1" :class="collapsed ? 'lg:sidebar-hide' : ''">
                {{ t(`nav.${item.key}`) }}
              </span>
              <template v-if="item.badge">
                <span
                  class="sidebar-fade tabular inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-caption font-semibold text-primary-fg"
                  :class="collapsed ? 'lg:sidebar-hide lg:min-w-0 lg:px-0' : ''"
                  :aria-label="t('layout.pendingCount', { count: item.badge })"
                >
                  {{ item.badge }}
                </span>
                <!-- collapsed rail: just a dot -->
                <span
                  aria-hidden="true"
                  class="transition-sidebar absolute end-2 top-2 hidden size-2 rounded-full bg-primary lg:block"
                  :class="collapsed ? 'opacity-100' : 'opacity-0'"
                />
              </template>
            </nuxt-link-locale>
          </li>
        </ul>
      </div>
    </nav>

    <!-- Footer -->
    <div class="shrink-0 border-t border-border p-3">
      <VButton
        variant="ghost"
        size="none"
        class="w-full justify-start gap-3 px-3 py-2 font-medium hover:text-danger"
        :class="collapsed ? 'lg:justify-center lg:gap-0 lg:px-0' : ''"
        :title="collapsed ? t('layout.logout') : undefined"
        :aria-label="t('layout.logout')"
        @click="emit('logout')"
      >
        <Icon name="lucide:log-out" class="size-5 shrink-0 rtl:-scale-x-100" />
        <span class="sidebar-fade" :class="collapsed ? 'lg:sidebar-hide' : ''">{{ t("layout.logout") }}</span>
      </VButton>
    </div>
  </aside>
</template>

<script lang="ts" setup>
import type { AppSidebarProps, NavGroup, NavItem } from "~~/types/layout";

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const localePath = useLocalePath();

defineProps<AppSidebarProps>();
const emit = defineEmits(["close", "logout"]);

const navGroups: NavGroup[] = [
  {
    key: "overview",
    items: [
      { key: "dashboard", icon: "lucide:layout-dashboard", to: "/", exact: true },
      // badge = pending count; placeholder value until the approvals data exists
      { key: "pendingApprovals", icon: "lucide:circle-check", to: "", badge: 4 },
    ],
  },
  {
    key: "operations",
    items: [
      { key: "salesInvoices", icon: "lucide:receipt-text", to: "", badge: 4  },
      { key: "purchasing", icon: "lucide:shopping-cart", to: "" },
      { key: "inventory", icon: "lucide:archive", to: "" },
    ],
  },
  {
    key: "finance",
    items: [
      { key: "journalEntries", icon: "lucide:landmark", to: "" },
      { key: "financialReports", icon: "lucide:chart-column", to: "" },
    ],
  },
];

const isActive = (item: NavItem) => {
  // An empty `to` means the route is not set up yet: localePath("") would resolve to the current page.
  if (!item.to) return false;
  const path = localePath(item.to);
  // Never highlight a link whose page does not exist yet.
  if (!path || !router.resolve(path).matched.length) return false;
  return item.exact
    ? route.path === path
    : route.path === path || route.path.startsWith(`${path}/`);
};
</script>
