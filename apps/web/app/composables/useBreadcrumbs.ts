import type { VBreadcrumbItem } from "@orvanta/ui/types/VBreadcrumb";

/** Breadcrumb trail shown in the topbar. Pages call `setBreadcrumbs([...])`; it resets on every navigation. */
export const useBreadcrumbs = () => {
  const breadcrumbs = useState<VBreadcrumbItem[]>("breadcrumbs", () => []);

  const setBreadcrumbs = (items: VBreadcrumbItem[]) => {
    breadcrumbs.value = items;
  };

  return { breadcrumbs, setBreadcrumbs };
};
