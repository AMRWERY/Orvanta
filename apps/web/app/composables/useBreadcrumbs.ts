import type { BreadcrumbItem } from "~~/types/layout";

/** Breadcrumb trail shown in the topbar. Pages call `setBreadcrumbs([...])`; it resets on every navigation. */
export const useBreadcrumbs = () => {
  const breadcrumbs = useState<BreadcrumbItem[]>("breadcrumbs", () => []);

  const setBreadcrumbs = (items: BreadcrumbItem[]) => {
    breadcrumbs.value = items;
  };

  return { breadcrumbs, setBreadcrumbs };
};
