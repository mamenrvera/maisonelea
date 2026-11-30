import { motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "../../hooks/useReducedMotion"

interface PreloaderProps {
  onDone?: () => void
  brand?: string
  tagline?: string
}

export function Preloader({
  onDone,
  brand = "MAISON ÉLÉA",
  tagline = "Cocina de autor",
}: PreloaderProps) {
  const [visible, setVisible] = useState(true)
  const [exiting, setExiting] = useState(false)
  const reduced = useReducedMotion()
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone

  useEffect(() => {
    const exitDelay = reduced ? 300 : 2200
    const removeDelay = exitDelay + (reduced ? 100 : 700)
    const t1 = setTimeout(() => setExiting(true), exitDelay)
    const t2 = setTimeout(() => {
      setVisible(false)
      onDoneRef.current?.()
    }, removeDelay)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [reduced])

  if (!visible) return null

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-warm-white"
      initial={{ opacity: 1, y: 0 }}
      animate={exiting ? { opacity: 0, y: "-6%" } : { opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0.2 : 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Top rule */}
      <motion.div
        className="absolute top-10 left-10 right-10 h-px bg-warm-white/20"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: reduced ? 0 : 1.2, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
      />

      <div className="overflow-hidden">
        <motion.h1
          className="font-serif text-[clamp(2.5rem,8vw,7rem)] font-light tracking-[0.08em] text-warm-white"
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {brand}
        </motion.h1>
      </div>

      <motion.p
        className="mt-6 eyebrow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 1.1 }}
        style={{ color: "#C9C4BA" }}
      >
        {tagline}
      </motion.p>

      {/* Bottom rule */}
      <motion.div
        className="absolute bottom-10 left-10 right-10 h-px bg-warm-white/20"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: reduced ? 0 : 1.2, delay: reduced ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "right" }}
      />
    </motion.div>
  )
}

export default Preloader