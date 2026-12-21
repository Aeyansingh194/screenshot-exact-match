import { createFileRoute } from "@tanstack/react-router";
import { ShopView } from "@/components/shop/ShopView";
import { parseShopSearch, patchSearch, type ShopSearchPatch } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/search")({
  validateSearch: (raw: Record<string, unknown>) => parseShopSearch(raw),
  head: () => ({
    meta: [...pageMeta("Search", "Search the collection by name, category or detail."), { name: "robots", content: "noindex" }],
  }),
  component: SearchPage,
});

function SearchPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const onChange = (patch: ShopSearchPatch) =>
    void navigate({ to: ".", search: (prev) => patchSearch(prev, patch), replace: true, resetScroll: false });

  return (
    <ShopView
      mode="search"
      search={search}
      onChange={onChange}
      eyebrow="Search"
      title={search.q ? `“${search.q}”` : "Search"}
      intro={search.q ? "Results from across the collection." : "Search the collection by name, category or detail."}
      current="Search"
    />
  );
}
