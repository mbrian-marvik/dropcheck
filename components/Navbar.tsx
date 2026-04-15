"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-foreground/10">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-foreground text-lg font-[family-name:var(--font-heading)] tracking-tight hover:text-primary transition-colors"
        >
          <span aria-hidden="true">🛟</span>
          <span>Dropcheck</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#triage-demo"
            className="text-sm text-foreground/70 hover:text-foreground transition-colors font-[family-name:var(--font-heading)]"
          >
            Triage Demo
          </Link>
          <Link
            href="#pricing"
            className="text-sm text-foreground/70 hover:text-foreground transition-colors font-[family-name:var(--font-heading)]"
          >
            Pricing
          </Link>
          <Link
            href="#triage-demo"
            className="bg-accent text-white text-sm font-bold px-4 py-2 rounded font-[family-name:var(--font-heading)] hover:bg-accent/90 transition-colors whitespace-nowrap"
          >
            Ping #health-emergencies
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 text-foreground/70 hover:text-foreground transition-colors"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-5 h-0.5 bg-current transition-transform duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-5 h-0.5 bg-current transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-5 h-0.5 bg-current transition-transform duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-foreground/10 bg-background px-6 py-4 flex flex-col gap-4">
          <Link
            href="#triage-demo"
            onClick={() => setMenuOpen(false)}
            className="text-sm text-foreground/70 hover:text-foreground transition-colors font-[family-name:var(--font-heading)]"
          >
            Triage Demo
          </Link>
          <Link
            href="#pricing"
            onClick={() => setMenuOpen(false)}
            className="text-sm text-foreground/70 hover:text-foreground transition-colors font-[family-name:var(--font-heading)]"
          >
            Pricing
          </Link>
          <Link
            href="#triage-demo"
            onClick={() => setMenuOpen(false)}
            className="bg-accent text-white text-sm font-bold px-4 py-2 rounded font-[family-name:var(--font-heading)] hover:bg-accent/90 transition-colors text-center"
          >
            Ping #health-emergencies
          </Link>
        </div>
      )}
    </header>
  );
}
