"use client"

import { Search, PenTool, Users, Zap } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Thread Discovery",
    description:
      "Our engine scans thousands of subreddits in real-time to identify trending, high-traffic threads that perfectly align with your product niche.",
    detail: "47 avg. threads found per scan",
  },
  {
    icon: PenTool,
    number: "02",
    title: "Comment Crafting",
    description:
      "Each comment is uniquely written to match the thread's tone and context. No templates. No spam. Just natural, value-driven mentions.",
    detail: "Human-written, context-aware",
  },
  {
    icon: Users,
    number: "03",
    title: "Account Deployment",
    description:
      "We use aged Reddit accounts with high karma scores and established history. These aren't throwaway accounts, they're trusted voices.",
    detail: "High avg. karma accounts",
  },
  {
    icon: Zap,
    number: "04",
    title: "Traffic & Conversion",
    description:
      "Watch organic traffic flow to your product. We track impressions, clicks, and conversions so you see exactly what's working.",
    detail: "Real-time analytics dashboard",
  },
]

export function Process() {
  const [headerRef, headerVisible] = useScrollAnimation({ threshold: 0.2 })
  const [gridRef, gridVisible] = useScrollAnimation({ threshold: 0.1 })

  return (
    <section id="process" className="relative py-24 sm:py-32">
      {/* Background element */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 overflow-hidden">
        <div className="h-[250px] w-[250px] sm:h-[400px] sm:w-[400px] rounded-full bg-primary/[0.03] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div
          ref={headerRef}
          className="max-w-2xl"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary font-mono">
            How it works
          </p>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Engineered for invisible promotion
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Four precise steps. Zero footprint. Maximum impact.
          </p>
        </div>

        <div ref={gridRef} className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="group relative overflow-hidden rounded-xl border border-border bg-card/30 p-6 sm:p-8 backdrop-blur-sm transition-all duration-500 hover:border-primary/30 hover:bg-card/60"
              style={{
                opacity: gridVisible ? 1 : 0,
                transform: gridVisible ? "translateY(0)" : "translateY(40px)",
                transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.15}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.15}s`,
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-secondary/50">
                  <step.icon className="h-5 w-5 text-primary" />
                </div>
                <span className="text-5xl font-bold text-muted/50 font-mono">
                  {step.number}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-md border border-border/50 bg-secondary/30 px-3 py-1.5">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                <span className="text-xs text-muted-foreground font-mono">
                  {step.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
