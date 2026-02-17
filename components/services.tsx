"use client"

import { MessageSquare, TrendingUp, Shield, BarChart3, Target, Clock } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const services = [
  {
    icon: MessageSquare,
    title: "Reddit Comment Campaigns",
    description:
      "Strategic placement of organic-looking comments in trending threads across targeted subreddits. Each comment is crafted to add value while naturally promoting your product.",
  },
  {
    icon: TrendingUp,
    title: "Thread Trend Analysis",
    description:
      "Real-time monitoring of Reddit's algorithm to identify threads with maximum visibility potential before they peak. Timing is everything.",
  },
  {
    icon: Shield,
    title: "Aged Account Network",
    description:
      "Access to our fleet of Reddit accounts with years of history and high karma scores. These accounts are trusted by the community and the algorithm.",
  },
  {
    icon: BarChart3,
    title: "Campaign Analytics",
    description:
      "Full transparency with real-time dashboards showing impressions, upvotes, reply engagement, and traffic driven to your product.",
  },
  {
    icon: Target,
    title: "Niche Targeting",
    description:
      "We don't do generic. Every campaign is tailored to your specific product niche, audience demographics, and the subreddits where your customers live.",
  },
  {
    icon: Clock,
    title: "Ongoing Management",
    description:
      "Set it and forget it. Our team continuously monitors threads, responds to replies, and adjusts strategy based on performance data.",
  },
]

export function Services() {
  const [headerRef, headerVisible] = useScrollAnimation({ threshold: 0.2 })
  const [gridRef, gridVisible] = useScrollAnimation({ threshold: 0.1 })

  return (
    <section id="services" className="relative py-24 sm:py-32">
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
            Services
          </p>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Everything you need to dominate Reddit
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            A full-stack Reddit promotion engine built for products that need
            organic, untraceable growth.
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3"
          style={{
            opacity: gridVisible ? 1 : 0,
            transform: gridVisible ? "translateY(0) scale(1)" : "translateY(30px) scale(0.98)",
            transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
          }}
        >
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative bg-background p-6 sm:p-8 transition-all duration-300 hover:bg-card/80"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <service.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
