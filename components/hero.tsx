"use client"

import { useEffect, useRef } from "react"

export function Hero() {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = grid.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      grid.style.setProperty("--mouse-x", `${x}px`)
      grid.style.setProperty("--mouse-y", `${y}px`)
    }

    grid.addEventListener("mousemove", handleMouseMove)
    return () => grid.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Animated grid background */}
      <div
        ref={gridRef}
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow orb */}
      <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2">
        <div className="h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center px-4 sm:px-6 pt-24 text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="text-xs font-medium tracking-wide text-muted-foreground font-mono uppercase">
            Reddit Growth Engine
          </span>
        </div>

        {/* Main heading */}
        <h1 className="max-w-4xl text-balance text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          We turn Reddit threads into your{" "}
          <span className="relative">
            <span className="relative text-primary">
              growth machine
            </span>
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
          Precision-crafted comments from aged, high-karma accounts placed in
          trending threads. Invisible promotion that drives real traffic to your
          product.
        </p>

        {/* CTA buttons */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-[0_0_30px_rgba(0,200,200,0.4)]"
          >
            Launch Your Campaign
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform group-hover:translate-x-0.5">
              <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="#process"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary/30 px-8 py-3.5 text-sm font-medium text-foreground backdrop-blur-sm transition-all hover:bg-secondary/60"
          >
            See How It Works
          </a>
        </div>

        {/* Live terminal mockup */}
        <div className="mt-16 w-full max-w-2xl">
          <div className="overflow-hidden rounded-xl border border-border bg-card/80 backdrop-blur-sm">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-muted-foreground/20" />
              <div className="h-3 w-3 rounded-full bg-muted-foreground/20" />
              <div className="h-3 w-3 rounded-full bg-muted-foreground/20" />
              <span className="ml-2 text-xs text-muted-foreground font-mono">aimaura-engine</span>
            </div>
            <div className="px-3 sm:px-5 py-4 font-mono text-xs sm:text-sm overflow-x-auto">
              <TerminalAnimation />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TerminalAnimation() {
  return (
    <div className="space-y-2 text-left">
      <div className="flex items-center gap-2 animate-[fadeIn_0.5s_ease-out]">
        <span className="text-primary">$</span>
        <span className="text-muted-foreground">aimaura scan --trending --niche &quot;saas-tools&quot;</span>
      </div>
      <div className="animate-[fadeIn_0.5s_ease-out_0.8s_both] text-muted-foreground/70">
        {">"} Found 47 high-traffic threads in r/SaaS, r/startups, r/Entrepreneur
      </div>
      <div className="flex items-center gap-2 animate-[fadeIn_0.5s_ease-out_1.6s_both]">
        <span className="text-primary">$</span>
        <span className="text-muted-foreground">aimaura deploy --accounts 12 --strategy organic</span>
      </div>
      <div className="animate-[fadeIn_0.5s_ease-out_2.4s_both] text-muted-foreground/70">
        {">"} Deploying 12 aged accounts (high avg. karma)
      </div>
      <div className="animate-[fadeIn_0.5s_ease-out_3.2s_both]">
        <span className="text-primary">{">"} Campaign live.</span>
        <span className="text-muted-foreground"> 156K impressions estimated.</span>
        <span className="ml-1 inline-block h-4 w-1.5 animate-pulse bg-primary" />
      </div>
    </div>
  )
}
