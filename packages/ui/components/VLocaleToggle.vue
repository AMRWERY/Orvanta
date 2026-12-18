<template>
  <VButton
    variant="outline"
    size="icon"
    class="relative overflow-hidden rounded-full"
    :aria-label="t('common.language')"
    :title="otherLocale === 'ar' ? 'العربية' : 'English'"
    :disabled="switching"
    @click="toggle"
  >
    <!-- glyph rolls up/out and the new one rolls in -->
    <Transition name="glyph" mode="out-in">
      <span
        :key="otherLocale"
        class="grid place-items-center text-label font-semibold"
        :class="{ 'font-arabic text-base': otherLocale === 'ar' }"
      >
        {{ otherLocale === "ar" ? "ع" : "EN" }}
      </span>
    </Transition>
  </VButton>
</template>

<script lang="ts" setup>
const { t, locale, locales, setLocale } = useI18n();

// One button showing only the language you will switch TO (en -> ع, ar -> EN)
const otherLocale = computed(() => (locale.value === "en" ? "ar" : "en"));
const switching = ref(false);

const toggle = async () => {
  if (switching.value) return;
  switching.value = true;
  const target = otherLocale.value;
  try {
    await withViewTransition(
      async () => {
        await setLocale(target); // navigates to the same page in the other locale
        await nextTick();
        // Rendering is paused while a view transition waits for this callback (no requestAnimationFrame here!),
        // so set lang/dir on <html> ourselves so the new snapshot is already RTL/LTR. useHead writes the same values later.
        const next = locales.value.find((l) => l.code === target);
        if (next) {
          document.documentElement.lang = next.language ?? target;
          document.documentElement.dir = next.dir ?? "ltr";
        }
      },
      {
        kind: "locale",
        to: target, // wipe sweeps in from the side the new language reads from
      },
    );
  } finally {
    switching.value = false;
  }
};
</script>
