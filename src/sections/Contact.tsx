import { restaurant } from "../data/restaurant.config"
import { Container } from "../components/ui/Container"
import { TextReveal } from "../animations/TextReveal"
import { FadeIn } from "../animations/FadeIn"

export function Contact() {
  const c = restaurant.contact

  return (
    <section id="contacto" className="relative bg-warm-white py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <FadeIn>
              <p className="eyebrow text-stone-dark">Contacto</p>
            </FadeIn>
            <div className="mt-6">
              <TextReveal as="h2" className="display-md text-ink" delay={0.1}>
                {"Estamos en\nel corazón\nde la ciudad."}
              </TextReveal>
            </div>
            <FadeIn delay={0.3} className="mt-8 space-y-4">
              <p className="text-base font-light leading-relaxed text-ink/80">
                {c.address}, {c.postalCode} {c.city}, {c.country}
              </p>
              <p className="text-base font-light text-ink/80">{c.phone}</p>
              <p className="text-base font-light text-ink/80">{c.email}</p>
            </FadeIn>

            <FadeIn delay={0.4} className="mt-10">
              <p className="text-xs font-light italic text-stone-dark">
                Pulsa el botón del mapa para abrir la ubicación en Google Maps.
              </p>
            </FadeIn>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[4/3] w-full overflow-hidden border border-ink/10 bg-ivory">
                <iframe
                  title="Mapa MAISON ÉLÉA"
                  src={`https://maps.google.com/maps?width=100%25&height=600&hl=es&q=${encodeURIComponent(c.mapQuery)}&ie=UTF8&t=&z=15&iwloc=B&output=embed`}
                  className="h-full w-full"
                  loading="eager"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

            <div className="mt-6">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.mapQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="eyebrow inline-flex items-center gap-2 border border-ink/30 px-5 py-3 text-ink transition-all duration-500 hover:border-ink hover:bg-ink hover:text-warm-white"
              >
                Cómo llegar
              </a>
            </div>

            <FadeIn delay={0.4} className="mt-10">
              <div className="border-t border-ink/15">
                {restaurant.hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex items-center justify-between border-b border-ink/10 py-3"
                  >
                    <span className="eyebrow text-stone-dark">{h.day}</span>
                    <span className="text-sm font-light text-ink/80">{h.time}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Contact