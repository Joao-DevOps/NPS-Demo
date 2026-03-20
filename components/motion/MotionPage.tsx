"use client"

import React, { useEffect, useMemo } from "react"
import {
  motion,
  useReducedMotion,
  useMotionValue,
  animate,
  type Variants,
} from "framer-motion"

type MotionPageProps = {
  children: React.ReactNode
  className?: string
}

export function MotionPage({ children, className }: MotionPageProps) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}

export const MotionStagger: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const reduced = useReducedMotion()

  const variants: Variants = useMemo(
    () => ({
      hidden: { opacity: 1 },
      show: {
        opacity: 1,
        transition: reduced ? {} : { staggerChildren: 0.06, delayChildren: 0.02 },
      },
    }),
    [reduced]
  )

  return (
    <motion.div variants={variants} initial="hidden" animate="show">
      {children}
    </motion.div>
  )
}

export const MotionItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => {
  const reduced = useReducedMotion()

  const variants: Variants = useMemo(
    () => ({
      hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 },
      show: {
        opacity: 1,
        y: 0,
        transition: reduced ? {} : { duration: 0.25, ease: "easeOut" },
      },
    }),
    [reduced]
  )

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  )
}

export function AnimatedNumber({
  value,
  className,
  duration = 0.55,
  format,
}: {
  value: number
  className?: string
  duration?: number
  format?: (n: number) => string
}) {
  const reduced = useReducedMotion()
  const mv = useMotionValue(0)

  const [display, setDisplay] = React.useState(() => (format ? format(0) : "0"))

  useEffect(() => {
    if (reduced) {
      setDisplay(format ? format(value) : String(value))
      return
    }

    const controls = animate(mv, value, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        const rounded = Math.round(latest)
        setDisplay(format ? format(rounded) : String(rounded))
      },
    })

    return () => controls.stop()
  }, [value, duration, format, reduced, mv])

  return <span className={className}>{display}</span>
}

export function AnimatedBar({
  percent,
  className,
  duration = 0.45,
  delay = 0.02,
  style,
}: {
  percent: number
  className: string
  duration?: number
  delay?: number
  style?: React.CSSProperties
}) {
  const reduced = useReducedMotion()
  const p = Math.max(0, Math.min(100, percent))

  return (
    <motion.div
      className={className}
      style={style}
      initial={reduced ? { width: `${p}%` } : { width: "0%" }}
      animate={{ width: `${p}%` }}
      transition={reduced ? {} : { duration, delay, ease: "easeOut" }}
    />
  )
}
