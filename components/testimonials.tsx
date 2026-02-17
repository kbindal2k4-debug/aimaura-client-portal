"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const testimonials = [
  {
    quote:
      "We went from 0 to 2,000 signups in three weeks. All from Reddit. AimAura's strategy was surgical.",
    author: "Founder",
    company: "SaaS Startup",
    metric: "+2,000 signups",
  },
  {
    quote:
      "The comments looked so natural that our own team couldn't tell which ones were placed. That's the kind of quality we needed.",
    author: "Head of Growth",
    company: "AI Tool Company",
    metric: "0% detection",
  },
  {
    quote:
      "150% ROI is conservative. We tracked 3x return on our first campaign. Already running our fourth.",
    author: "CEO",
    company: "E-commerce Brand",
    metric: "3x return",
  },
]

export function Testimonials() {
  const [headerRef, headerVisible] = useScrollAnimation({ threshold: 0.2 })
  const [cardsRef, cardsVisible] = useScrollAnimation({ threshold: 0.1 })

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          ref={headerRef}
          className="text-center"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary font-mono">
            Results
          </p>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            What our clients say
          </h2>
        </div>

        <div ref={cardsRef} className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-xl border border-border bg-card/30 p-6 sm:p-8 backdrop-blur-sm transition-all duration-500 hover:border-primary/30 hover:bg-card/60"
              style={{
                opacity: cardsVisible ? 1 : 0,
                transform: cardsVisible ? "translateY(0)" : "translateY(40px)",
                transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.15}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.15}s`,
              }}
            >
              <div className="mb-6 inline-flex rounded-md bg-primary/10 px-3 py-1">
                <span className="text-xs font-semibold text-primary font-mono">
                  {t.metric}
                </span>
              </div>
              <p className="text-sm text-foreground/90 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-medium text-foreground">{t.author}</p>
                <p className="text-xs text-muted-foreground">{t.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
