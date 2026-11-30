import type { ReactNode } from "react"
import { cn } from "../../lib/cn"

interface ContainerProps {
  children: ReactNode
  className?: string
  as?: "div" | "section" | "article" | "header" | "footer" | "nav"
  size?: "default" | "narrow" | "wide"
}

const sizes = {
  narrow: "max-w-3xl",
  default: "max-w-[1480px]",
  wide: "max-w-[1680px]",
}

export function Container({
  children,
  className,
  as: Tag = "div",
  size = "default",
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-12 xl:px-16",
        sizes[size],
        className
      )}
    >
      {children}
    </Tag>
  )
}

export default Container