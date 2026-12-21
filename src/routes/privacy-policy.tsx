import { createFileRoute, Link } from "@tanstack/react-router";
import { buttonClass } from "@/components/common/Button";
import { ComingSoon, PageIntro } from "@/components/common/PageIntro";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({ meta: pageMeta("Privacy Policy", "How your information is handled.") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro eyebrow="Legal" title="Privacy policy">
        How your information is handled.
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
        Our privacy policy is being finalised and will be published on this page.
      </ComingSoon>
    </>
  );
}
