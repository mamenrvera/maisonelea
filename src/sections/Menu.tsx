import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { menu } from "../data/menu"
import { restaurant } from "../data/restaurant.config"
import { Container } from "../components/ui/Container"
import { TextReveal } from "../animations/TextReveal"
import { FadeIn } from "../animations/FadeIn"
import { useReducedMotion } from "../hooks/useReducedMotion"

export function Menu() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const parallax = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-4%", "4%"])

  return (
    <section
      ref={ref}
      id="carta"
      className="relative bg-ivory py-24 sm:py-32 lg:py-40"
    >
      <Container>
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <FadeIn>
              <p className="eyebrow text-stone-dark">La carta</p>
            </FadeIn>
            <div className="mt-6">
              <TextReveal as="h2" className="display-lg text-ink" delay={0.1}>
                {"Una carta que\ncambia con\nla estación."}
              </TextReveal>
            </div>
          </div>
          <div className="flex flex-col justify-end lg:col-span-7 lg:pl-8">
            <FadeIn delay={0.3}>
              <p className="max-w-xl text-base font-light leading-relaxed text-ink/80 sm:text-lg">
                Cocinamos con lo que la tierra ofrece en cada momento del año. Platos que evolucionan,
                recetas que se afinan y una obsesión silenciosa por el detalle. Consulta la carta completa
                en sala o solicita la versión del día a nuestro equipo.
              </p>
            </FadeIn>
            <FadeIn delay={0.4} className="mt-8">
              <div className="flex items-center gap-6">
                <div className="h-px w-12 bg-ink/30" />
                <p className="eyebrow text-stone-dark">Menú degustación disponible · consultar</p>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Categories */}
        <div className="mt-20 lg:mt-28">
          {menu.map((category, ci) => (
            <div
              key={category.id}
              className="grid grid-cols-1 gap-8 border-t border-ink/15 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20"
            >
              {/* Category title sticky */}
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <FadeIn delay={ci * 0.05}>
                    <span className="eyebrow text-stone-dark">0{ci + 1}</span>
                  </FadeIn>
                  <FadeIn delay={0.1 + ci * 0.05}>
                    <h3 className="mt-4 font-serif text-4xl font-light tracking-tight text-ink sm:text-5xl">
                      {category.title}
                    </h3>
                  </FadeIn>
                  {category.subtitle && (
                    <FadeIn delay={0.2 + ci * 0.05}>
                      <p className="mt-3 text-sm font-light italic text-stone-dark">
                        {category.subtitle}
                      </p>
                    </FadeIn>
                  )}
                </div>
              </div>

              {/* Items */}
              <div className="lg:col-span-8">
                <ul className="divide-y divide-ink/10">
                  {category.items.map((item, ii) => (
                    <FadeIn key={item.name} delay={0.15 + ii * 0.06} as="li">
                      <div className="group grid grid-cols-1 gap-2 py-6 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
                        <div>
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <h4 className="font-serif text-2xl font-normal text-ink transition-colors duration-300 group-hover:text-espresso">
                              {item.name}
                            </h4>
                            {item.tags && item.tags.length > 0 && (
                              <span className="eyebrow text-stone-dark">
                                {item.tags.join(" · ")}
                              </span>
                            )}
                          </div>
                          <p className="mt-2 max-w-xl text-sm font-light leading-relaxed text-ink/70">
                            {item.description}
                          </p>
                        </div>
                        <div className="sm:text-right">
                          <span className="font-serif text-xl text-ink">{item.price}</span>
                        </div>
                      </div>
                    </FadeIn>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <FadeIn className="mt-12 border-t border-ink/15 pt-8">
          <p className="text-xs font-light text-stone-dark">
            Carta de demostración. Precios y platos sujetos a disponibilidad y temporada. {restaurant.footer.note}
          </p>
        </FadeIn>
      </Container>

      {/* Parallax decorative */}
      <motion.div
        className="pointer-events-none absolute right-10 top-20 hidden h-24 w-24 border border-ink/10 lg:block"
        style={{ y: parallax }}
        aria-hidden
      />
    </section>
  )
}

export default Menu