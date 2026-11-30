import { motion, useInView } from "framer-motion"
import type { ReactNode } from "react"
import { useRef } from "react"
import { useReducedMotion } from "../hooks/useReducedMotion"

interface FadeInProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  y?: number
  once?: boolean
  as?: "div" | "section" | "article" | "p" | "span" | "li"
}

export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.9,
  y = 24,
  once = true,
  as = "div",
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once, margin: "-8% 0px" })
  const reduced = useReducedMotion()

  const MotionTag = motion[as] as typeof motion.div

  return (
    <MotionTag
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : reduced ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: reduced ? 0 : duration, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}

export default FadeIn