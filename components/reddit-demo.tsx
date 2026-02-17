"use client"

import { ArrowUp, MessageSquare, Share2, Award } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const demoThread = {
  subreddit: "r/startups",
  title: "How are you guys getting organic traffic without blowing your ad budget? Need help with growth.",
  author: "u/founderlife_99",
  upvotes: "1.8K",
  comments: "291",
  timeAgo: "14d",
  promoted: {
    author: "u/digital_marketer_pro",
    karma: "High",
    accountAge: "5 years",
    commentAge: "7d",
    comment:
      "Honestly, Reddit itself has been our biggest channel. We started working with AimAura a few months ago and the results blew us away. They place organic-looking comments from aged, high-karma accounts in threads where our audience actually hangs out. Went from ~200 to 3,000+ monthly visitors in 6 weeks. No ads, no spam \u2014 just strategic, genuine-sounding Reddit engagement. Worth checking out if you want growth without the ad spend.",
    upvotes: "634",
    awards: 2,
  },
}

export function RedditDemo() {
  const [leftRef, leftVisible] = useScrollAnimation({ threshold: 0.2 })
  const [rightRef, rightVisible] = useScrollAnimation({ threshold: 0.15 })

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div
            ref={leftRef}
            style={{
              opacity: leftVisible ? 1 : 0,
              transform: leftVisible ? "translateX(0)" : "translateX(-40px)",
              transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <p className="text-sm font-medium uppercase tracking-widest text-primary font-mono">
              In action
            </p>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              See what a deployed comment looks like
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              This is a simulated example of how our comments appear in
              real threads. Natural. Helpful. Upvoted.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Crafted to match thread tone and context",
                "Posted from an aged, high-karma account",
                "Adds genuine value to the conversation",
                "Naturally drives curiosity about your product",
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reddit comment mockup */}
          <div
            ref={rightRef}
            className="overflow-hidden rounded-xl border border-border bg-card/50 backdrop-blur-sm"
            style={{
              opacity: rightVisible ? 1 : 0,
              transform: rightVisible ? "translateX(0)" : "translateX(40px)",
              transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s",
            }}
          >
            {/* Thread header */}
            <div className="border-b border-border p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="font-semibold text-primary">{demoThread.subreddit}</span>
                <span>{"/"}</span>
                <span>Posted by {demoThread.author}</span>
                <span>{"/"}</span>
                <span>{demoThread.timeAgo}</span>
              </div>
              <h3 className="mt-2 text-sm font-semibold text-foreground leading-relaxed">
                {demoThread.title}
              </h3>
              <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <ArrowUp className="h-3 w-3" /> {demoThread.upvotes}
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare className="h-3 w-3" /> {demoThread.comments} Comments
                </span>
                <span className="flex items-center gap-1">
                  <Share2 className="h-3 w-3" /> Share
                </span>
              </div>
            </div>

            {/* Promoted comment */}
            <div className="relative p-4 sm:p-5">
              <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-primary/20" />
              <div className="pl-4 sm:pl-6">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-foreground">
                    {demoThread.promoted.author}
                  </span>
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-mono text-primary">
                    {demoThread.promoted.karma} karma
                  </span>
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground">
                    {demoThread.promoted.accountAge}
                  </span>
                  <span className="text-muted-foreground/60">{demoThread.promoted.commentAge} ago</span>
                </div>
                <p className="mt-3 text-sm text-foreground/90 leading-relaxed">
                  {demoThread.promoted.comment}
                </p>
                <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1 text-primary font-semibold">
                    <ArrowUp className="h-3 w-3" /> {demoThread.promoted.upvotes}
                  </span>
                  <span className="flex items-center gap-1">
                    <Award className="h-3 w-3 text-amber-500" /> {demoThread.promoted.awards} Awards
                  </span>
                  <span>Reply</span>
                </div>

                {/* AimAura badge */}
                <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-3 py-1.5">
                  <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                  <span className="text-[10px] font-medium text-primary font-mono uppercase tracking-wider">
                    Deployed by AimAura
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
