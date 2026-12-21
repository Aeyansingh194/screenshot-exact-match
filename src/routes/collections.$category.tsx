import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { buttonClass } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { EmptyState } from "@/components/common/EmptyState";
import { ShopView } from "@/components/shop/ShopView";
import { getCollection } from "@/data/collections";
import { parseShopSearch, patchSearch, type ShopSearchPatch } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

function Missing({ title }: { title: string }) {
  return (
    <Container className="py-24">
      <EmptyState
        title={title}
        action={
          <Link to="/shop" className={buttonClass("outline")}>
            View the full collection
          </Link>
        }
      >
        The collection you are looking for is not available.
      </EmptyState>
    </Container>
  );
}

export const Route = createFileRoute("/collections/$category")({
  validateSearch: (raw: Record<string, unknown>) => parseShopSearch(raw),
  loader: ({ params }) => {
    const collection = getCollection(params.category);
    if (!collection) throw notFound();
    return { name: collection.name, intro: collection.intro };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? pageMeta(loaderData.name, loaderData.intro)
      : [{ title: "Collection not found" }, { name: "robots", content: "noindex" }],
  }),
  component: CollectionPage,
  notFoundComponent: () => <Missing title="Collection not found" />,
  errorComponent: () => <Missing title="This page didn't load" />,
});

function CollectionPage() {
  const { category } = Route.useParams();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const collection = getCollection(category);
  if (!collection) return <Missing title="Collection not found" />;

  const onChange = (patch: ShopSearchPatch) =>
    void navigate({ to: ".", search: (prev) => patchSearch(prev, patch), replace: true, resetScroll: false });

  return (
    <ShopView
      key={collection.slug}
      mode="collection"
      fixedCategory={collection.slug}
      search={search}
      onChange={onChange}
      eyebrow="Collection"
      title={collection.name}
      intro={collection.intro}
      current={collection.name}
    />
  );
}
