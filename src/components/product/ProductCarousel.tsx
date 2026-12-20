import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { ProductCard } from "@/components/shop/ProductCard";
import type { Product } from "@/data/products";

const arrow =
  "flex size-11 items-center justify-center border border-foreground/30 transition-colors duration-500 hover:border-foreground hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-30";

/** Draggable row of product cards with its own previous and next buttons. */
export function ProductCarousel({ products, label }: { products: Product[]; label: string }) {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const sync = (s: SwiperInstance) => setEdges({ start: s.isBeginning, end: s.isEnd });

  return (
    <div data-cursor="DRAG">
      <Swiper
        modules={[A11y, Keyboard]}
        keyboard={{ enabled: true, onlyInViewport: true }}
        onSwiper={(s) => {
          setSwiper(s);
          sync(s);
        }}
        onSlideChange={sync}
        onReachEnd={sync}
        onFromEdge={sync}
        onResize={sync}
        spaceBetween={16}
        slidesPerView={1.35}
        breakpoints={{
          480: { slidesPerView: 2.2, spaceBetween: 16 },
          768: { slidesPerView: 3.2, spaceBetween: 24 },
          1280: { slidesPerView: 4, spaceBetween: 32 },
        }}
        grabCursor
        aria-label={label}
      >
        {products.map((p) => (
          <SwiperSlide key={p.id}>
            <ProductCard product={p} />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="mt-10 flex items-center justify-end gap-2" data-cursor-native>
        <button
          type="button"
          aria-label="Previous products"
          disabled={edges.start}
          onClick={() => swiper?.slidePrev()}
          className={arrow}
        >
          <ArrowLeft className="size-4" strokeWidth={1.25} />
        </button>
        <button
          type="button"
          aria-label="Next products"
          disabled={edges.end}
          onClick={() => swiper?.slideNext()}
          className={arrow}
        >
          <ArrowRight className="size-4" strokeWidth={1.25} />
        </button>
      </div>
    </div>
  );
}
