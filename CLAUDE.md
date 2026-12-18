# Orvanta - rules to always follow

1. **Links:** never use `<NuxtLink>` / `<nuxt-link>`. Always use `<nuxt-link-locale>` (`<nuxt-link-locale>`), so every
   internal link keeps the `/en` or `/ar` locale prefix. Pass unprefixed paths: `<nuxt-link-locale to="/sales">`.
   To link to the same page in another locale use `:locale="code"`.
2. **Script tags:** every Vue component's script block is exactly `<script lang="ts" setup>` (attribute order: `lang`, then `setup`).
3. **Shared components:** any component used across the system lives in `packages/ui/components/` and its filename starts with
   the `V` prefix (`VButton.vue`, `VThemeToggle.vue`, `VLocaleToggle.vue`). Use `VButton` for every button instead of raw `<button>`/`<a>` styling.
   App-specific components stay in the app.
4. **Types:** every `type`/`interface` lives in a `types/` folder (`packages/ui/types/`, `packages/config/types/`, `apps/web/types/`), never inline in
   components/composables. Import with `import type`.
5. **App-specific (non-shared) components:** filenames are kebab-case, e.g. `test-component.vue`, `invoice-line-table.vue`
   (never PascalCase/camelCase files, never the `V` prefix). In templates they are used as `<TestComponent />` (nested folders prefix the name).
   Pages, layouts and `app.vue` follow the same kebab-case file naming.

6. **Buttons:** every button shows `cursor-pointer` (built into `VButton`; a global base rule also covers any raw `<button>`).
7. **SEO:** every page (`pages/**`) calls `usePageSeo(() => ({ title, description?, image?, index? }))` - the shared wrapper around
   `useSeoMeta` in `packages/config/app/composables/usePageSeo.ts` (title, description, Open Graph, Twitter, robots, locale alternates).
   Never call `useHead({ title })` or raw `useSeoMeta` in a page. Titles/descriptions come from i18n keys (no hard-coded strings) and the title
   excludes the site name (template adds "· Orvanta"). Pages are `noindex` by default (private ERP); pass `index: true` only for public pages.
   Canonical/hreflang come from `useLocaleHead` in `app.vue`. Option types live in `packages/config/types/seo.ts`.
8. **Arrow functions only:** never write `function foo() {}` declarations or `export function`. Use `const foo = () => {}` /
   `export const useFoo = () => {}` (and `async () =>` where needed), for composables, utils, handlers, callbacks and component script code.
   Exception: none - if `this` or hoisting seems needed, restructure instead.
9. **Imports use the `~` alias, never `../`:** in `apps/web` `~` is `app/`; inside `packages/ui` and `packages/config` `~` is the package root
   (set in each package's `tsconfig.json`), e.g. `import type { VButtonProps } from "~/types/button"`. Cross-package: `@orvanta/config/types/theme`.
   In shared packages `~` is for type imports only (erased at build). For runtime values rely on Nuxt auto-imports (composables/utils/components).

10. **Styles:** all transition/animation styles go in `packages/config/app/assets/css/transitions.css`; all theme styles (tokens, light/dark values) in `theme.css`.
    Never put them in components (`<style>`) or `tailwind.css`. Both are `@import`ed by `tailwind.css`. Tailwind `@source` paths are relative (it does not resolve `~`).

Context: docs live in `docs/` (blueprint/, design/, branding/, prompts/). Run with `pnpm dev:web` / `pnpm build` from the repo root.
Design tokens only (no raw hex/palette colours in components); logical CSS properties (`ms-`, `ps-`, `start-`) for RTL.
