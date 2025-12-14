"use client"

import Link from "next/link"
import { Menu, X, Flower } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border/50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20 md:h-24">
          <Link href="/" className="flex items-center gap-3 group">
            <Flower className="h-8 w-8 md:h-9 md:w-9 text-primary transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />
            <div className="flex flex-col">
              <span className="font-serif text-2xl md:text-3xl font-semibold text-foreground tracking-tight leading-none">
                Bougainvillea
              </span>
              <span className="text-xs text-muted-foreground font-light tracking-wider hidden sm:block">
                BOTANICAL COLLECTION
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            <Link
              href="/"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-200 hover:after:w-full pb-1"
            >
              Home
            </Link>
            <Link
              href="/varieties"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-200 hover:after:w-full pb-1"
            >
              Varieties
            </Link>
            <Link
              href="/care-guide"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-200 hover:after:w-full pb-1"
            >
              Care Guide
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-200 hover:after:w-full pb-1"
            >
              About
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-6 border-t border-border/50">
            <div className="flex flex-col gap-5">
              <Link
                href="/"
                className="text-base font-medium text-foreground/80 hover:text-primary transition-colors pl-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/varieties"
                className="text-base font-medium text-foreground/80 hover:text-primary transition-colors pl-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Varieties
              </Link>
              <Link
                href="/care-guide"
                className="text-base font-medium text-foreground/80 hover:text-primary transition-colors pl-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Care Guide
              </Link>
              <Link
                href="/about"
                className="text-base font-medium text-foreground/80 hover:text-primary transition-colors pl-2"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
