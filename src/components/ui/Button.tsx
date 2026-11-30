import { motion } from "framer-motion"
import type { ButtonHTMLAttributes, ReactNode } from "react"
import { cn } from "../../lib/cn"

type Variant = "primary" | "ghost" | "outline"
type Size = "sm" | "md" | "lg"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  children: ReactNode
  as?: "button" | "a"
  href?: string
}

const base =
  "group relative inline-flex items-center justify-center gap-3 font-sans tracking-[0.22em] uppercase text-xs font-medium transition-colors duration-500 focus-visible:outline-none"

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-warm-white hover:bg-espresso border border-ink hover:border-espresso",
  ghost:
    "bg-transparent text-ink hover:text-espresso border border-transparent",
  outline:
    "bg-transparent text-ink border border-ink/30 hover:border-ink hover:bg-ink hover:text-warm-white",
}

const sizes: Record<Size, string> = {
  sm: "px-5 py-3",
  md: "px-7 py-4",
  lg: "px-9 py-5",
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  as = "button",
  href,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="relative z-10 inline-block h-px w-6 bg-current transition-all duration-500 group-hover:w-10"
      />
    </>
  )

  if (as === "a" && href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      className={classes}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      {...(rest as Record<string, unknown>)}
    >
      {content}
    </motion.button>
  )
}

export default Button