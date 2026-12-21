import { createFileRoute, Link } from "@tanstack/react-router";
import { buttonClass } from "@/components/common/Button";
import { ComingSoon, PageIntro } from "@/components/common/PageIntro";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: pageMeta("Terms", "Terms of use for this website.") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro eyebrow="Legal" title="Terms">
        The terms that apply when you use this website.
      </PageIntro>
      <ComingSoon
        title="Terms to be published"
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
        Our terms are being finalised and will be published on this page.
      </ComingSoon>
    </>
  );
}
