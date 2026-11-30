import { restaurant } from "../data/restaurant.config"
import { Container } from "../components/ui/Container"
import { TextReveal } from "../animations/TextReveal"
import { FadeIn } from "../animations/FadeIn"
import { ImageReveal } from "../animations/ImageReveal"

export function Specialties() {
  const s = restaurant.specialties

  return (
    <section id="especialidades" className="relative bg-warm-white py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <FadeIn>
              <p className="eyebrow text-stone-dark">{s.eyebrow}</p>
            </FadeIn>
            <div className="mt-6">
              <TextReveal as="h2" className="display-md text-ink" delay={0.1}>
                {s.title}
              </TextReveal>
            </div>
            <FadeIn delay={0.3}>
              <p className="mt-6 max-w-md text-base font-light leading-relaxed text-ink/80">
                {s.subtitle}
              </p>
            </FadeIn>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {s.items.map((item, i) => (
            <FadeIn key={item.name} delay={0.1 + i * 0.12}>
              <article className="group">
                <ImageReveal
                  src={item.image}
                  alt={item.imageAlt}
                  direction="up"
                  className="aspect-[3/4] w-full"
                  imgClassName="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="mt-6">
                  <h3 className="font-serif text-2xl font-light text-ink transition-colors duration-300 group-hover:text-espresso">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-ink/70">
                    {item.description}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Specialties