import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { useRef } from "react"
import { restaurant } from "../data/restaurant.config"
import { Button } from "../components/ui/Button"
import { useReducedMotion } from "../hooks/useReducedMotion"

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "18%"])
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  const titleLines = restaurant.hero.title.split("\n")

  return (
    <section
      ref={ref}
      id="top"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink"
    >
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <img
          src={restaurant.hero.image}
          alt={restaurant.hero.imageAlt}
          className="h-full w-full object-cover"
          style={{ filter: "brightness(0.72) saturate(1.05)" }}
          fetchPriority="high"
        />
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/10 to-ink/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/50 via-transparent to-transparent" />

      {/* Grain */}
      <div className="grain absolute inset-0" />

      {/* Content */}
      <motion.div
        className="relative z-10 flex h-full flex-col justify-between px-5 pb-10 pt-28 sm:px-8 lg:px-12 xl:px-16"
        style={{ opacity }}
      >
        <div className="flex items-start justify-between">
          <motion.span
            className="eyebrow"
            style={{ color: "#C9C4BA" }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 2.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {restaurant.hero.eyebrow}
          </motion.span>

          <motion.span
            className="hidden text-right text-xs tracking-[0.28em] uppercase text-stone-light md:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduced ? 0 : 1, delay: reduced ? 0 : 2.8 }}
          >
            Madrid · España
          </motion.span>
        </div>

        <div className="max-w-[1480px] mx-auto w-full">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-serif font-light leading-[0.9] tracking-[-0.02em] text-warm-white text-[clamp(4rem,13vw,11rem)]">
                {titleLines.map((line, i) => (
                  <span key={i} className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{
                        duration: reduced ? 0 : 1.2,
                        delay: reduced ? 0 : 2.7 + i * 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </div>

            <motion.div
              className="lg:col-span-4 lg:pb-6"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 1, delay: reduced ? 0 : 3.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="max-w-md text-base font-light leading-relaxed text-warm-white/80 sm:text-lg">
                {restaurant.hero.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  as="a"
                  href={restaurant.hero.primaryCta.href}
                  variant="primary"
                  size="md"
                  className="bg-warm-white text-ink border-warm-white hover:bg-transparent hover:text-warm-white"
                >
                  {restaurant.hero.primaryCta.label}
                </Button>
                <Button
                  as="a"
                  href={restaurant.hero.secondaryCta.href}
                  variant="outline"
                  size="md"
                  className="border-warm-white/40 text-warm-white hover:border-warm-white hover:bg-warm-white hover:text-ink"
                >
                  {restaurant.hero.secondaryCta.label}
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="flex items-center gap-3 self-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 3.4 }}
        >
          <span className="eyebrow" style={{ color: "#C9C4BA" }}>Descubrir</span>
          <motion.span
            animate={reduced ? {} : { y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} strokeWidth={1.2} className="text-stone-light" />
          </motion.span>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero