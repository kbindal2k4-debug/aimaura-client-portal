"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const faqs = [
  {
    question: "Won't Reddit detect this as promotion?",
    answer:
      "Our accounts are aged with years of organic activity and high karma scores. Every comment is uniquely crafted to add genuine value to the conversation. We never use templates, copy-paste, or obvious promotional language. Our detection rate is virtually zero because we operate like real, engaged Reddit users.",
  },
  {
    question: "How do you find the right threads?",
    answer:
      "We monitor thousands of subreddits in real-time using our proprietary scanning engine. We identify threads that are trending, relevant to your niche, and have the highest potential for visibility before they peak. Timing and relevance are our competitive edge.",
  },
  {
    question: "What kind of products work best with this?",
    answer:
      "SaaS tools, tech products, apps, e-commerce brands, AI products, developer tools, and any product with a clear value proposition. If people talk about your category on Reddit, we can promote within those conversations.",
  },
  {
    question: "How long does it take to see results?",
    answer:
      "Most clients see traffic within the first 48-72 hours of campaign launch. Full campaign impact, including sustained traffic and conversions, typically materializes within the first 2-3 weeks as comments accumulate upvotes and visibility.",
  },
  {
    question: "Can I see the comments before they go live?",
    answer:
      "Absolutely. We offer a review-before-deployment option where you can approve every comment before it's posted. Most clients switch to auto-deploy after seeing the quality of our first batch.",
  },
  {
    question: "What if a comment gets removed?",
    answer:
      "It's rare, but we have a replacement guarantee. Any removed comment is immediately replaced with a new one in a different thread at no extra cost. We also analyze removals to continuously improve our approach.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [headerRef, headerVisible] = useScrollAnimation({ threshold: 0.2 })
  const [listRef, listVisible] = useScrollAnimation({ threshold: 0.1 })

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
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
            FAQ
          </p>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Questions we get asked
          </h2>
        </div>

        <div ref={listRef} className="mt-12 space-y-2">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-border bg-card/30 backdrop-blur-sm transition-colors hover:bg-card/50"
              style={{
                opacity: listVisible ? 1 : 0,
                transform: listVisible ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.08}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.08}s`,
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="pr-4 text-sm font-medium text-foreground">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
