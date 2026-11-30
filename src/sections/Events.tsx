import { restaurant } from "../data/restaurant.config"
import { Container } from "../components/ui/Container"
import { TextReveal } from "../animations/TextReveal"
import { FadeIn } from "../animations/FadeIn"
import { ImageReveal } from "../animations/ImageReveal"
import { Button } from "../components/ui/Button"

export function Events() {
  const e = restaurant.events

  return (
    <section id="eventos" className="relative bg-warm-white py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <FadeIn>
              <p className="eyebrow text-stone-dark">{e.eyebrow}</p>
            </FadeIn>
            <div className="mt-6">
              <TextReveal as="h2" className="display-md text-ink" delay={0.1}>
                {e.title}
              </TextReveal>
            </div>
            <FadeIn delay={0.3}>
              <p className="mt-6 max-w-md text-base font-light leading-relaxed text-ink/80">
                {e.subtitle}
              </p>
            </FadeIn>
          </div>
        </div>

        <div className="mt-16 space-y-16">
          {e.items.map((ev, i) => (
            <FadeIn key={ev.title} delay={0.1 + i * 0.1}>
              <article className="grid grid-cols-1 gap-8 border-t border-ink/15 pt-12 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <ImageReveal
                    src={ev.image}
                    alt={ev.imageAlt}
                    direction="up"
                    className="aspect-[4/3] w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center lg:col-span-7 lg:pl-4">
                  <span className="eyebrow text-stone-dark">{ev.tag}</span>
                  <h3 className="mt-4 font-serif text-3xl font-light text-ink sm:text-4xl">
                    {ev.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap items-center gap-6">
                    <p className="text-sm font-light text-ink/80">
                      <span className="eyebrow mr-2 text-stone-dark">Fecha</span>
                      {ev.date}
                    </p>
                    <p className="text-sm font-light text-ink/80">
                      <span className="eyebrow mr-2 text-stone-dark">Hora</span>
                      {ev.time}
                    </p>
                  </div>
                  <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-ink/70">
                    {ev.description}
                  </p>
                  <div className="mt-8">
                    <Button as="a" href="#reservas" variant="outline" size="sm">
                      Reservar plaza
                    </Button>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Events