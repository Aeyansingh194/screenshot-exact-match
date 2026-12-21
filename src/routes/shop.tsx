import { createFileRoute } from "@tanstack/react-router";
import { ShopView } from "@/components/shop/ShopView";
import { parseShopSearch, patchSearch, type ShopSearchPatch } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/shop")({
  validateSearch: (raw: Record<string, unknown>) => parseShopSearch(raw),
  head: () => ({
    meta: pageMeta("The Collection", "Considered essentials for a wardrobe without compromise."),
  }),
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const onChange = (patch: ShopSearchPatch) =>
    void navigate({ to: ".", search: (prev) => patchSearch(prev, patch), replace: true, resetScroll: false });

  return (
    <ShopView
      mode="shop"
      search={search}
      onChange={onChange}
      eyebrow="Shop"
      title="The Collection"
      intro="Considered essentials for a wardrobe without compromise."
    />
  );
}
