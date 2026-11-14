"use client";

import Image from "next/image";
import * as React from "react";
import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { HeroProps } from "@/types/heroslide";

export default function Hero({ slides }: HeroProps) {
  const defaultSlides = [
    {
      src: "https://res.cloudinary.com/dog10sq8m/image/upload/v1760897169/Main_pic_1_upb4x4.jpg",
      alt: "Slide 1",
    },
    {
      src: "https://res.cloudinary.com/dog10sq8m/image/upload/v1760897169/main_pic_2_fqgg6n.jpg",
      alt: "Slide 2",
    },
    {
      src: "https://res.cloudinary.com/dog10sq8m/image/upload/v1760897169/main_pic_3_omlnwo.jpg",
      alt: "Slide 3",
    },
    {
      src: "https://res.cloudinary.com/dog10sq8m/image/upload/v1760897169/main_pic_4_lqtkml.jpg",
      alt: "Slide 4",
    },
    {
      src: "https://res.cloudinary.com/dog10sq8m/image/upload/v1760897169/main_pic_5_pb3guk.jpg",
      alt: "Slide 5",
    },
  ];

  const items = slides && slides.length ? slides : defaultSlides;
  const plugin = React.useMemo(
    () => Autoplay({ delay: 3500, stopOnInteraction: false }),
    []
  );

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
      <div className="rounded-2xl bg-white dark:bg-gray-800 shadow-sm">
        <Carousel
          className="w-full"
          plugins={[plugin]}
          onMouseEnter={() => plugin.stop()}
          onMouseLeave={() => plugin.reset()}
        >
          <CarouselContent className="rounded-2xl">
            {items.map((s, i) => (
              <CarouselItem key={i}>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={s.src}
                    alt={s.alt ?? `Slide ${i + 1}`}
                    fill
                    className="object-cover"
                    priority={i === 0}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
