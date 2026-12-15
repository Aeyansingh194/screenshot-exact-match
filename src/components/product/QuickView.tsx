import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { ProductImage } from "./ProductImage";
import { ProductPurchase } from "./ProductPurchase";
import { useUI } from "@/context/UIContext";
import { categoryName } from "@/data/collections";
import { getProductBySlug } from "@/data/products";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { formatPrice } from "@/lib/format";

export function QuickView() {
  const { quickView, setQuickView, setCartOpen } = useUI();
  const product = quickView ? getProductBySlug(quickView) : undefined;
  const open = Boolean(product);
  useScrollLock(open);

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && setQuickView(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-obsidian/55 duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          data-lenis-prevent
          className="fixed inset-x-0 bottom-0 z-50 max-h-[92svh] overflow-y-auto overscroll-contain bg-background duration-500 outline-hidden data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-6 md:inset-auto md:top-1/2 md:left-1/2 md:w-[min(92vw,56rem)] md:-translate-x-1/2 md:-translate-y-1/2"
        >
          {product ? (
            <div className="grid md:grid-cols-2">
              <ProductImage product={product} className="aspect-[4/5] md:aspect-auto md:h-full md:min-h-[34rem]" />
              <div className="flex flex-col p-6 sm:p-10">
                <p className="eyebrow text-muted-foreground">{categoryName(product.category)}</p>
                <Dialog.Title className="mt-3 font-display text-3xl leading-tight font-medium sm:text-4xl">
                  {product.name}
                </Dialog.Title>
                <p className="mt-3 text-base">{formatPrice(product.price)}</p>
                <Dialog.Description className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </Dialog.Description>
                <div className="mt-8">
                  <ProductPurchase
                    key={product.id}
                    product={product}
                    onAdded={() => {
                      setQuickView(null);
                      setCartOpen(true);
                    }}
                  />
                </div>
                <Link
                  to="/product/$slug"
                  params={{ slug: product.slug }}
                  className="eyebrow link-draw mt-8 self-start text-foreground"
                >
                  View full details
                </Link>
              </div>
            </div>
          ) : null}
          <Dialog.Close
            aria-label="Close quick view"
            className="absolute top-2 right-2 flex size-11 items-center justify-center bg-background/80 transition-transform duration-500 hover:rotate-90"
          >
            <X className="size-5" strokeWidth={1.25} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
