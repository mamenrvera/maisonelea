import { motion, useInView } from "framer-motion"
import type { ImgHTMLAttributes } from "react"
import { useRef } from "react"
import { useReducedMotion } from "../hooks/useReducedMotion"

interface ImageRevealProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string
  alt: string
  delay?: number
  once?: boolean
  direction?: "up" | "left" | "right"
  className?: string
  imgClassName?: string
}

export function ImageReveal({
  src,
  alt,
  delay = 0,
  once = true,
  direction = "up",
  className,
  imgClassName,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once, margin: "-8% 0px" })
  const reduced = useReducedMotion()

  const clipFrom =
    direction === "up"
      ? "inset(100% 0% 0% 0%)"
      : direction === "left"
      ? "inset(0% 100% 0% 0%)"
      : "inset(0% 0% 0% 100%)"

  const clipTo = "inset(0% 0% 0% 0%)"

  return (
    <div ref={ref} className={className} style={{ overflow: "hidden" }}>
      <motion.div
        initial={reduced ? { clipPath: clipTo } : { clipPath: clipFrom, scale: 1.12 }}
        animate={
          inView
            ? { clipPath: clipTo, scale: 1 }
            : reduced
            ? { clipPath: clipTo }
            : { clipPath: clipFrom, scale: 1.12 }
        }
        transition={{
          duration: reduced ? 0 : 1.3,
          delay: reduced ? 0 : delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ width: "100%", height: "100%" }}
      >
        <motion.img
          src={src}
          alt={alt}
          className={imgClassName}
          initial={reduced ? {} : { scale: 1.12 }}
          animate={inView ? { scale: 1 } : reduced ? {} : { scale: 1.12 }}
          transition={{
            duration: reduced ? 0 : 1.6,
            delay: reduced ? 0 : delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          loading="lazy"
        />
      </motion.div>
    </div>
  )
}

export default ImageReveal