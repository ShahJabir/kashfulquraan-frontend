import Image from "next/image"
import * as React from "react"

export default function Hero() {
  // const plugin = React.useRef(Autoplay({ delay: 3500, stopOnInteraction: false }))

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
      <div className="rounded-2xl bg-white shadow-sm">
        {/* <Carousel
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
        </Carousel> */}
        <Image
          src="/Main pic 2.jpg"
          alt="Hero Image"
          width={1920}  
          height={1080}
          className="rounded-2xl object-cover w-full h-auto"
          priority
        />
      </div>
    </section>
  )
}
