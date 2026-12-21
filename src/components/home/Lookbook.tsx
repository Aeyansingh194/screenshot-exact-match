import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Keyboard, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import colonnade from "@/assets/editorial-colonnade.jpg.asset.json";
import detail from "@/assets/editorial-detail.jpg.asset.json";
import { collections } from "@/data/collections";

const arrow =
  "flex size-11 items-center justify-center border border-ivory/30 transition-colors duration-500 hover:border-ivory hover:bg-ivory hover:text-obsidian";

const LOOKS = [
  { src: colonnade.url, alt: "A man in an overcoat walking through a sunlit stone colonnade" },
  ...collections.filter((c) => c.slug !== "jackets").map((c) => ({ src: c.image, alt: c.imageAlt })),
  { src: detail.url, alt: "Close view of a hand resting on the lapel of a tailored jacket" },
];

/** Draggable campaign lookbook. It moves only when the visitor moves it. */
export function Lookbook() {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);

  return (
    <div data-cursor="DRAG" className="lookbook">
      <Swiper
        modules={[A11y, Keyboard, Pagination]}
        keyboard={{ enabled: true, onlyInViewport: true }}
        pagination={{ type: "fraction" }}
        onSwiper={setSwiper}
        spaceBetween={16}
        slidesPerView={1.2}
        breakpoints={{ 640: { slidesPerView: 2.2, spaceBetween: 24 }, 1024: { slidesPerView: 3.2, spaceBetween: 32 } }}
        grabCursor
        aria-label="Campaign lookbook"
      >
        {LOOKS.map((look, i) => (
          <SwiperSlide key={look.src}>
            <figure>
              <div className="aspect-[3/4] overflow-hidden bg-espresso">
                <img src={look.src} alt={look.alt} width={1104} height={1472} loading="lazy" className="size-full object-cover" />
              </div>
              <figcaption className="eyebrow mt-3 text-[0.5625rem] text-ivory/50">Look 0{i + 1}</figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="mt-8 flex justify-end gap-2" data-cursor-native>
        <button type="button" aria-label="Previous look" onClick={() => swiper?.slidePrev()} className={arrow}>
          <ArrowLeft className="size-4" strokeWidth={1.25} />
        </button>
        <button type="button" aria-label="Next look" onClick={() => swiper?.slideNext()} className={arrow}>
          <ArrowRight className="size-4" strokeWidth={1.25} />
        </button>
      </div>
    </div>
  );
}
