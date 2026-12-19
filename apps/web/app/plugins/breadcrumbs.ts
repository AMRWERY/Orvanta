export default defineNuxtPlugin(() => {
  const { setBreadcrumbs } = useBreadcrumbs();

  // Page setup runs after the navigation resolves, so a page's own setBreadcrumbs() wins over this reset.
  useRouter().beforeEach(() => {
    setBreadcrumbs([]);
  });
});
