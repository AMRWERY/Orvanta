<template>
  <VButton
    variant="outline"
    size="none"
    class="w-full justify-between gap-3 px-2.5 py-2 text-start"
    :class="collapsed ? 'lg:justify-center lg:px-0' : ''"
    :aria-label="t('layout.switchOrganization')"
    :title="org.name"
  >
    <span class="flex min-w-0 items-center gap-2.5">
      <VAvatar :initials="org.initials" shape="square" tone="solid" size="sm" />
      <span class="min-w-0" :class="collapsed ? 'lg:hidden' : ''">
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
      class="size-4 shrink-0 text-fg-muted"
      :class="collapsed ? 'lg:hidden' : ''"
    />
  </VButton>
</template>

<script lang="ts" setup>
import type { OrgSwitcherProps } from "~~/types/layout";

const { t } = useI18n();

defineProps<OrgSwitcherProps>();
</script>
