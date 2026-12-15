import { Heart } from "lucide-react";
import { useState } from "react";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/utils";

export function WishlistButton({
  productId,
  productName,
  className,
}: {
  productId: string;
  productName: string;
  className?: string;
}) {
  const { has, toggle } = useWishlist();
  const [pop, setPop] = useState(false);
  const saved = has(productId);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${productName} from wishlist` : `Add ${productName} to wishlist`}
      onClick={() => {
        toggle(productId);
        setPop(true);
      }}
      onAnimationEnd={() => setPop(false)}
      className={cn(
        "flex size-11 items-center justify-center text-foreground transition-colors duration-300 hover:text-oxblood",
        className,
      )}
    >
      <Heart
        className={cn("size-[1.125rem]", pop && "heart-pop", saved && "fill-oxblood text-oxblood")}
        strokeWidth={1.25}
      />
    </button>
  );
}
