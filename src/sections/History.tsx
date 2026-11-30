import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { restaurant } from "../data/restaurant.config"
import { Container } from "../components/ui/Container"
import { TextReveal } from "../animations/TextReveal"
import { FadeIn } from "../animations/FadeIn"
import { ImageReveal } from "../animations/ImageReveal"
import { useReducedMotion } from "../hooks/useReducedMotion"

export function History() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const parallax = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-4%", "4%"])

  const h = restaurant.history

  return (
    <section ref={ref} id="historia" className="relative bg-ivory py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ImageReveal
              src={h.image}
              alt={h.imageAlt}
              direction="up"
              className="aspect-[5/6] w-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center lg:col-span-6 lg:pl-6">
            <FadeIn>
              <p className="eyebrow text-stone-dark">{h.eyebrow}</p>
            </FadeIn>
            <div className="mt-6">
              <TextReveal as="h2" className="display-md text-ink" delay={0.1}>
                {h.title}
              </TextReveal>
            </div>
            <div className="mt-8 space-y-5">
              {h.body.map((b, i) => (
                <FadeIn key={i} delay={0.2 + i * 0.1}>
                  <p className="text-base font-light leading-relaxed text-ink/80 sm:text-lg">{b}</p>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.4} className="mt-10 flex items-center gap-8">
              <div>
                <p className="font-serif text-5xl font-light text-ink">{h.founded}</p>
                <p className="eyebrow mt-2 text-stone-dark">Fundación</p>
              </div>
              <div className="h-12 w-px bg-ink/20" />
              <div>
                <p className="font-serif text-xl font-light text-ink">{h.milestone}</p>
                <p className="eyebrow mt-2 text-stone-dark">Hoy</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </Container>

      <motion.div
        className="pointer-events-none absolute left-8 bottom-10 hidden h-20 w-20 border border-ink/10 lg:block"
        style={{ y: parallax }}
        aria-hidden
      />
    </section>
  )
}

export default History