import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-foreground/10 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Brand block */}
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2 font-bold text-foreground font-[family-name:var(--font-heading)] tracking-tight">
              <span aria-hidden="true">🛟</span>
              <span>Dropcheck</span>
            </span>
            <p className="text-sm text-foreground/50 max-w-xs font-[family-name:var(--font-body)]">
              Real-time triage and life support for your glass box.
            </p>
          </div>

          {/* Nav links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-[family-name:var(--font-heading)]"
          >
            <Link
              href="#triage-demo"
              className="text-foreground/50 hover:text-foreground transition-colors"
            >
              Triage Demo
            </Link>
            <Link
              href="#pricing"
              className="text-foreground/50 hover:text-foreground transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/terms"
              className="text-foreground/50 hover:text-foreground transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/privacy"
              className="text-foreground/50 hover:text-foreground transition-colors"
            >
              Privacy
            </Link>
          </nav>
        </div>

        {/* Divider + copyright */}
        <div className="mt-8 pt-6 border-t border-foreground/10">
          <p className="text-xs text-foreground/30 font-[family-name:var(--font-body)]">
            &copy; 2026 Dropcheck. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
