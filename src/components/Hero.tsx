"use client"

import Image from "next/image"
import Autoplay from "embla-carousel-autoplay"
import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { HeroProps } from "@/types/heroslide"

export default function Hero({
  slides = [
    { src: "/Main pic 1.jpg", alt: "Slide 1" },
    { src: "/Main pic 2.jpg", alt: "Slide 2" },
    { src: "/Main pic 3.jpg", alt: "Slide 3" },
    { src: "/Main pic 4.jpg", alt: "Slide 4" },
    { src: "/Main pic 5.jpg", alt: "Slide 5" },
  ],
}: HeroProps) {
  const plugin = React.useRef(Autoplay({ delay: 3500, stopOnInteraction: false }))

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
      <div className="rounded-2xl bg-white shadow-sm">
        <Carousel
          className="w-full"
          plugins={[plugin.current]}
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent className="rounded-2xl">
            {slides.map((s, i) => (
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
  )
}
