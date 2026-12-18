import { defineRule, configure } from "vee-validate";
import * as rules from "@vee-validate/rules";
import { localize, setLocale } from "@vee-validate/i18n";
import en from "@vee-validate/i18n/dist/locale/en.json";
import ar from "@vee-validate/i18n/dist/locale/ar.json";

export default defineNuxtPlugin((nuxtApp) => {
  // Register every rule from @vee-validate/rules globally (skip non-rule exports).
  Object.entries(rules).forEach(([name, rule]) => {
    if (typeof rule === "function" && name !== "default") defineRule(name, rule as never);
  });

  configure({
    generateMessage: localize({ en, ar }),
    validateOnInput: true,
  });

  const i18n = nuxtApp.$i18n as { locale: { value: string } };
  setLocale(i18n.locale.value);
  watch(() => i18n.locale.value, (l) => setLocale(l));
});
