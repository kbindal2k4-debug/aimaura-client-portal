import { Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-2">
            <div className="relative flex h-7 w-7 items-center justify-center">
              <div className="absolute inset-0 rounded-md bg-primary/20" />
              <span className="relative text-xs font-bold text-primary font-mono">A</span>
            </div>
            <span className="text-sm font-semibold text-foreground">AimAura Marketing</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a href="#process" className="text-xs text-muted-foreground transition-colors hover:text-foreground">Process</a>
            <a href="#services" className="text-xs text-muted-foreground transition-colors hover:text-foreground">Services</a>
            <a href="#faq" className="text-xs text-muted-foreground transition-colors hover:text-foreground">FAQ</a>
            <a href="#contact" className="text-xs text-muted-foreground transition-colors hover:text-foreground">Contact</a>
          </div>

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/navneet-singh-3b13133b1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-primary"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <span className="hidden sm:inline text-border">|</span>
              <a href="mailto:info@AimAuramarketing.com" className="text-xs text-muted-foreground transition-colors hover:text-primary">
                info@AimAuramarketing.com
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              {"\u00A9"} 2026 AimAura Marketing. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
