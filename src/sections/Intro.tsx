import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { restaurant } from "../data/restaurant.config"
import { Container } from "../components/ui/Container"
import { TextReveal } from "../animations/TextReveal"
import { ImageReveal } from "../animations/ImageReveal"
import { FadeIn } from "../animations/FadeIn"
import { useReducedMotion } from "../hooks/useReducedMotion"

export function Intro() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const parallax = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-6%", "6%"])

  const intro = restaurant.intro

  return (
    <section
      ref={ref}
      id="intro"
      className="relative bg-warm-white py-24 sm:py-32 lg:py-40"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image block */}
          <div className="lg:col-span-7">
            <div className="relative">
              <ImageReveal
                src={intro.image}
                alt={intro.imageAlt}
                direction="up"
                className="aspect-[4/5] w-full sm:aspect-[5/6] lg:aspect-[4/5]"
                imgClassName="h-full w-full object-cover"
              />
              {/* Floating caption */}
              <FadeIn delay={0.4} className="absolute -bottom-6 right-4 sm:right-8 lg:-right-10">
                <div className="bg-warm-white/90 backdrop-blur-sm px-5 py-4 border border-ink/10">
                  <p className="eyebrow text-stone-dark">{intro.caption}</p>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* Text block */}
          <div className="flex flex-col justify-center lg:col-span-5 lg:pl-4">
            <FadeIn>
              <p className="eyebrow text-stone-dark">{intro.eyebrow}</p>
            </FadeIn>

            <div className="mt-6">
              <TextReveal
                as="h2"
                className="display-md text-ink"
                delay={0.1}
              >
                {intro.title}
              </TextReveal>
            </div>

            <div className="mt-8 space-y-5">
              {intro.body.map((p, i) => (
                <FadeIn key={i} delay={0.2 + i * 0.1}>
                  <p className="text-base font-light leading-relaxed text-ink/80 sm:text-lg">
                    {p}
                  </p>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.5} className="mt-10">
              <div className="flex items-center gap-6">
                <div className="h-px w-12 bg-ink/30" />
                <p className="eyebrow text-stone-dark">MAISON ÉLÉA · desde 2019</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </Container>

      {/* Parallax decorative element */}
      <motion.div
        className="pointer-events-none absolute -left-20 top-1/3 hidden h-40 w-40 border border-ink/10 lg:block"
        style={{ y: parallax }}
        aria-hidden
      />
    </section>
  )
}

export default Intro