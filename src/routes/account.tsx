import { createFileRoute, Link } from "@tanstack/react-router";
import { buttonClass } from "@/components/common/Button";
import { ComingSoon, PageIntro } from "@/components/common/PageIntro";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: pageMeta("Account", "Your account, orders and saved details.") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro eyebrow="Account" title="Your account">
        Sign-in and order history will live here.
      </PageIntro>
      <ComingSoon
        title="Accounts are not open yet"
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
        For now, your bag and wishlist are saved on this device, so they will be here when you return.
      </ComingSoon>
    </>
  );
}
