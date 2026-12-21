import { createFileRoute, Link } from "@tanstack/react-router";
import { buttonClass } from "@/components/common/Button";
import { ComingSoon, PageIntro } from "@/components/common/PageIntro";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/shipping-returns")({
  head: () => ({ meta: pageMeta("Shipping and Returns", "Delivery and returns information.") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro eyebrow="Customer service" title="Shipping and returns">
        How your order reaches you, and what happens if it isn't right.
      </PageIntro>
      <ComingSoon
        title="Policy to be published"
        action={
          <>
            <Link to="/shop" className={buttonClass("solid")}>
              Explore the collection
            </Link>
            <Link to="/" className={buttonClass("outline")}>
              Back to home
            </Link>
          </>
        }
      >
        Our delivery and returns terms are being finalised and will be published on this page before orders open.
      </ComingSoon>
    </>
  );
}
