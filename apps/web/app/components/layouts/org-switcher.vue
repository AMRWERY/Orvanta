<template>
  <VButton
    variant="outline"
    size="none"
    class="w-full justify-between gap-3 px-2.5 py-2 text-start"
    :class="collapsed ? 'lg:justify-center lg:gap-0 lg:px-0' : ''"
    :aria-label="t('layout.switchOrganization')"
    :title="org.name"
  >
    <span class="transition-sidebar flex min-w-0 items-center gap-2.5" :class="collapsed ? 'lg:gap-0' : ''">
      <VAvatar :initials="org.initials" shape="square" tone="solid" size="sm" />
      <span class="sidebar-fade min-w-0" :class="collapsed ? 'lg:sidebar-hide' : ''">
        <span class="block truncate text-body leading-tight font-semibold text-fg">
          {{ org.name }}
        </span>
        <span class="block truncate text-caption text-fg-muted">
          {{ t("layout.orgMeta", { plan: org.plan, branches: org.branches }) }}
        </span>
      </span>
    </span>
    <Icon
      name="lucide:chevrons-up-down"
      class="sidebar-fade size-4 shrink-0 text-fg-muted"
      :class="collapsed ? 'lg:sidebar-hide' : ''"
    />
  </VButton>
</template>

<script lang="ts" setup>
import type { OrgSwitcherProps } from "~~/types/layout";

const { t } = useI18n();

defineProps<OrgSwitcherProps>();
</script>
