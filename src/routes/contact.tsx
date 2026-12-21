import { createFileRoute, Link } from "@tanstack/react-router";
import { buttonClass } from "@/components/common/Button";
import { ComingSoon, PageIntro } from "@/components/common/PageIntro";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: pageMeta("Contact", "Get in touch with us.") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro eyebrow="Contact" title="Get in touch">
        Questions about a piece, a size or an order.
      </PageIntro>
      <ComingSoon
        title="Contact details to follow"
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
        Our contact details are being finalised and will be published on this page.
      </ComingSoon>
    </>
  );
}
