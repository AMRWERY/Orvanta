import type { ThemeMode } from "~/types/theme";

export const THEME_KEY = "orvanta_theme";

/** Light / Dark / System theme, persisted per browser. Switching reveals the new theme as a circle expanding from the screen centre. */
export const useTheme = () => {
  const mode = useState<ThemeMode>("theme-mode", () => "system");
  const prefersDark = usePreferredDark();
  const isDark = computed(() => mode.value === "dark" || (mode.value === "system" && prefersDark.value));
  const paint = () => document.documentElement.classList.toggle("dark", isDark.value);

  const setMode = async (m: ThemeMode) => {
    if (m === mode.value) return;
    // The new theme expands as a circle from the centre of the screen
    const origin = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    await withViewTransition(() => {
      mode.value = m;
      localStorage.setItem(THEME_KEY, m);
      paint();
    }, { kind: "theme", origin });
  };

  if (import.meta.client) {
    // Read the saved mode only after hydration: changing it during setup makes the
    // client render differ from the server HTML (hydration mismatch). The inline head
    // script already painted the right class before first paint, so there is no flash.
    const loaded = useState("theme-loaded", () => false);
    if (!loaded.value) {
      loaded.value = true;
      onNuxtReady(() => {
        const saved = localStorage.getItem(THEME_KEY) as ThemeMode | null;
        if (saved) mode.value = saved;
        paint();
      });
    }
    // OS preference changes while on "system" (no animation needed)
    watch(prefersDark, paint);
  }
  return { mode, isDark, setMode };
}
