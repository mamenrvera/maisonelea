import { motion, useInView } from "framer-motion"
import type { ReactNode } from "react"
import { useRef } from "react"
import { useReducedMotion } from "../hooks/useReducedMotion"

interface TextRevealProps {
  children: ReactNode
  className?: string
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div"
  delay?: number
  stagger?: number
  once?: boolean
}

/**
 * Reveals text by sliding lines up from a masked container.
 * Pass children as a string (lines separated by \n) or ReactNode.
 */
export function TextReveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
  stagger = 0.08,
  once = true,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once, margin: "-10% 0px" })
  const reduced = useReducedMotion()

  // If children is a string, split into lines by \n
  const lines =
    typeof children === "string" ? children.split("\n") : [children]

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduced ? 0 : stagger,
        delayChildren: reduced ? 0 : delay,
      },
    },
  }

  const line = {
    hidden: { y: "110%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    },
  }

  const MotionTag = motion[Tag] as typeof motion.div

  return (
    <MotionTag
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={container}
      style={{ overflow: "hidden" }}
    >
      {lines.map((ln, i) => (
        <span
          key={i}
          className="block overflow-hidden"
          style={{ lineHeight: "inherit" }}
        >
          <motion.span className="block" variants={line}>
            {ln === "" ? "\u00A0" : ln}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}

export default TextReveal