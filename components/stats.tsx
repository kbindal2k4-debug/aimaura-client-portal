"use client"

import { useEffect, useRef, useState } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const stats = [
  { value: 799, suffix: "+", label: "Projects Delivered", description: "Campaigns executed across every niche" },
  { value: 12500, prefix: "$", suffix: "+", label: "Revenue Generated", description: "For our clients in trackable revenue" },
  { value: 156, suffix: "K", label: "Views Gained", description: "Total impressions across all campaigns" },
  { value: 150, suffix: "%", label: "Avg. ROI", description: "Return on investment for our clients" },
]

function useCountUp(target: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    let startTime: number | null = null
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [target, duration, start])

  return count
}

function StatCard({ stat, index }: { stat: typeof stats[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const count = useCountUp(stat.value, 2000, visible)

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-xl border border-border bg-card/50 p-6 sm:p-8 backdrop-blur-sm transition-all duration-500 hover:border-primary/30 hover:bg-card/80"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.12}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.12}s`,
      }}
    >
      <div className="absolute inset-0 bg-primary/[0.02] opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="relative">
        <div className="text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
          <span className="font-mono">
            {stat.prefix}
            {count.toLocaleString()}
            {stat.suffix}
          </span>
        </div>
        <div className="mt-2 text-sm font-semibold uppercase tracking-wider text-primary">
          {stat.label}
        </div>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          {stat.description}
        </p>
      </div>
    </div>
  )
}

export function Stats() {
  const [sectionRef, sectionVisible] = useScrollAnimation({ threshold: 0.1 })

  return (
    <section id="stats" ref={sectionRef} className="relative py-24 sm:py-32">
      <div
        className="mx-auto max-w-7xl px-4 sm:px-6"
        style={{
          opacity: sectionVisible ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
