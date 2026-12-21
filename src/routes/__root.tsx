import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { buttonClass } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { QuickView } from "@/components/product/QuickView";
import { CartProvider } from "@/context/CartContext";
import { UIProvider } from "@/context/UIContext";
import { WishlistProvider } from "@/context/WishlistContext";

function NotFoundComponent() {
  return (
    <Container className="flex min-h-[70svh] flex-col items-start justify-center py-24">
      <p className="eyebrow text-oxblood">Error 404</p>
      <h1 className="mt-4 font-display text-6xl font-medium uppercase sm:text-7xl">Page not found</h1>
      <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link to="/" className={buttonClass("solid")}>
          Back to home
        </Link>
        <Link to="/shop" className={buttonClass("outline")}>
          Explore the collection
        </Link>
      </div>
    </Container>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Premium Menswear — Understated. Never Unnoticed." },
      { name: "description", content: "Timeless essentials with distinctive character. A wardrobe that speaks without saying a word." },
      { property: "og:title", content: "Premium Menswear — Understated. Never Unnoticed." },
      { property: "og:description", content: "Timeless essentials with distinctive character. A wardrobe that speaks without saying a word." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  // The homepage campaign image runs under the header; other pages start below it.
  const isHome = useRouterState({ select: (st) => st.location.pathname === "/" });

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <UIProvider>
        <CartProvider>
          <WishlistProvider>
            <SmoothScroll />
            <CustomCursor />
            <a
              href="#main"
              className="eyebrow sr-only z-50 bg-background px-4 py-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
            >
              Skip to content
            </a>
            <Header />
            <main id="main" className={isHome ? undefined : "pt-[var(--header-h)]"}>
              <Outlet />
            </main>
            <Footer />
            <CartDrawer />
            <QuickView />
            <SearchOverlay />
            <MobileMenu />
          </WishlistProvider>
        </CartProvider>
      </UIProvider>
    </QueryClientProvider>
  );
}
