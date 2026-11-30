import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { useEffect, useState } from "react"
import { restaurant } from "../../data/restaurant.config"
import { useReducedMotion } from "../../hooks/useReducedMotion"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: 0, opacity: 1 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div
          className={`transition-colors duration-500 ${
            scrolled ? "bg-warm-white/85 backdrop-blur-md border-b border-ink/10" : "bg-transparent"
          }`}
        >
          <div className="mx-auto flex max-w-[1480px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12 xl:px-16">
            <a href="#top" className="font-serif text-xl tracking-[0.18em] text-ink">
              {restaurant.shortName}
            </a>

            <nav className="hidden items-center gap-8 lg:flex">
              {restaurant.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="eyebrow text-stone-dark transition-colors duration-300 hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden lg:block">
              <a
                href="#reservas"
                className="eyebrow inline-flex items-center gap-2 border border-ink/30 px-5 py-2.5 text-ink transition-all duration-500 hover:border-ink hover:bg-ink hover:text-warm-white"
              >
                Reservar
              </a>
            </div>

            <button
              type="button"
              aria-label="Abrir menú"
              className="lg:hidden text-ink"
              onClick={() => setOpen(true)}
            >
              <Menu size={22} strokeWidth={1.2} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-[60] bg-ink text-warm-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.4 }}
          >
            <div className="flex items-center justify-between px-5 py-5">
              <span className="font-serif text-xl tracking-[0.18em]">{restaurant.shortName}</span>
              <button aria-label="Cerrar menú" onClick={() => setOpen(false)}>
                <X size={24} strokeWidth={1.2} />
              </button>
            </div>
            <nav className="mt-12 flex flex-col items-start gap-6 px-5">
              {restaurant.nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-4xl font-light tracking-tight text-warm-white"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduced ? 0 : 0.15 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <div className="absolute bottom-10 left-5 right-5">
              <a
                href="#reservas"
                onClick={() => setOpen(false)}
                className="eyebrow block border border-warm-white/30 px-5 py-4 text-center text-warm-white transition-all hover:bg-warm-white hover:text-ink"
              >
                Reservar mesa
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar