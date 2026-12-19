<template>
  <header
    class="sticky top-0 z-20 flex h-topbar items-center gap-3 border-b border-border bg-surface px-4 backdrop-blur-xl sm:px-6"
  >
    <VButton
      variant="ghost"
      size="icon"
      class="lg:hidden"
      :aria-label="t('layout.openMenu')"
      @click="emit('openMenu')"
    >
      <Icon name="lucide:menu" class="size-5" />
    </VButton>
    <VButton
      variant="ghost"
      size="icon"
      class="max-lg:hidden"
      :aria-label="t('layout.toggleSidebar')"
      @click="emit('toggleSidebar')"
    >
      <Icon name="lucide:panel-left" class="size-5 rtl:-scale-x-100" />
    </VButton>

    <VBreadcrumb :items="breadcrumbs" />

    <div class="ms-auto flex items-center gap-3">
      <VThemeToggle />

      <VLocaleToggle />

      <!-- <VAvatar :initials="user.initials" :title="t('layout.account')" /> -->
    </div>
  </header>
</template>

<script lang="ts" setup>
import type { AppTopbarProps } from "~~/types/layout";

const { t } = useI18n();
const { breadcrumbs } = useBreadcrumbs();

defineProps<AppTopbarProps>();

const emit = defineEmits(["openMenu", "toggleSidebar"]);
</script>
