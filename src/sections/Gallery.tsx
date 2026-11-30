import { restaurant } from "../data/restaurant.config"
import { Container } from "../components/ui/Container"
import { TextReveal } from "../animations/TextReveal"
import { FadeIn } from "../animations/FadeIn"
import { ImageReveal } from "../animations/ImageReveal"

export function Gallery() {
  const g = restaurant.gallery

  const spanClass = (span?: string) => {
    switch (span) {
      case "wide":
        return "md:col-span-2"
      case "tall":
        return "md:row-span-2"
      default:
        return ""
    }
  }

  return (
    <section id="galeria" className="relative bg-ivory py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <FadeIn>
              <p className="eyebrow text-stone-dark">{g.eyebrow}</p>
            </FadeIn>
            <div className="mt-6">
              <TextReveal as="h2" className="display-md text-ink" delay={0.1}>
                {g.title}
              </TextReveal>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:auto-rows-[260px]">
          {g.images.map((img, i) => (
            <FadeIn key={img.src} delay={0.05 + i * 0.06} className={spanClass(img.span)}>
              <ImageReveal
                src={img.src}
                alt={img.alt}
                direction="up"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Gallery