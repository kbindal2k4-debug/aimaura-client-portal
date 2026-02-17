"use client"

const items = [
  "r/SaaS",
  "r/startups",
  "r/Entrepreneur",
  "r/technology",
  "r/gadgets",
  "r/productivity",
  "r/webdev",
  "r/marketing",
  "r/smallbusiness",
  "r/artificial",
  "r/InternetIsBeautiful",
  "r/software",
]

export function MarqueeBanner() {
  return (
    <div className="relative overflow-hidden border-y border-border bg-secondary/20 py-4">
      <div className="flex animate-[scroll_30s_linear_infinite] whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="mx-6 inline-flex items-center gap-2 text-sm text-muted-foreground font-mono"
          >
            <span className="h-1 w-1 rounded-full bg-primary/50" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
