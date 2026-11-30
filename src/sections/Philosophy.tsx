import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { restaurant } from "../data/restaurant.config"
import { Container } from "../components/ui/Container"
import { TextReveal } from "../animations/TextReveal"
import { FadeIn } from "../animations/FadeIn"
import { ImageReveal } from "../animations/ImageReveal"
import { useReducedMotion } from "../hooks/useReducedMotion"

export function Philosophy() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const parallax = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-5%", "5%"])

  const p = restaurant.philosophy

  return (
    <section ref={ref} id="filosofia" className="relative bg-warm-white py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <FadeIn>
              <p className="eyebrow text-stone-dark">{p.eyebrow}</p>
            </FadeIn>
            <div className="mt-6">
              <TextReveal as="h2" className="display-md text-ink" delay={0.1}>
                {p.title}
              </TextReveal>
            </div>
            <div className="mt-8 space-y-5">
              {p.body.map((b, i) => (
                <FadeIn key={i} delay={0.2 + i * 0.1}>
                  <p className="text-base font-light leading-relaxed text-ink/80 sm:text-lg">{b}</p>
                </FadeIn>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ImageReveal
              src={p.image}
              alt={p.imageAlt}
              direction="left"
              className="aspect-[4/3] w-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Pillars */}
        <div className="mt-20 grid grid-cols-1 gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {p.pillars.map((pillar, i) => (
            <FadeIn key={pillar.title} delay={0.1 + i * 0.08} className="bg-warm-white p-8 lg:p-10">
              <span className="eyebrow text-stone-dark">0{i + 1}</span>
              <h3 className="mt-4 font-serif text-2xl font-light text-ink">{pillar.title}</h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-ink/70">{pillar.text}</p>
            </FadeIn>
          ))}
        </div>
      </Container>

      <motion.div
        className="pointer-events-none absolute -right-16 top-1/4 hidden h-32 w-32 border border-ink/10 lg:block"
        style={{ y: parallax }}
        aria-hidden
      />
    </section>
  )
}

export default Philosophy