import Link from "next/link"
import { Flower, Instagram, Facebook, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t border-border/30 text-foreground mt-20">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <Flower className="h-7 w-7 text-primary transition-transform group-hover:scale-110" />
              <span className="font-serif text-xl font-semibold">Bougainvillea</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Celebrating the stunning beauty and diversity of Bougainvillea plants around the world.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wide mb-4 text-foreground/90">Explore</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/varieties" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  All Varieties
                </Link>
              </li>
              <li>
                <Link href="/care-guide" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Care Guide
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wide mb-4 text-foreground/90">Resources</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Growing Tips
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Disease Prevention
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Propagation Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wide mb-4 text-foreground/90">Connect</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-all duration-200 hover:scale-110"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-all duration-200 hover:scale-110"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-all duration-200 hover:scale-110"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border/30 mt-10 pt-8 text-center">
          <p className="text-sm text-muted-foreground/80">
            © {new Date().getFullYear()} Bougainvillea Collection. A botanical celebration.
          </p>
        </div>
      </div>
    </footer>
  )
}
