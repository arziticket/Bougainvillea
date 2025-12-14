import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VarietyCard } from "@/components/variety-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { varieties } from "@/lib/varieties"
import { ArrowRight, Sun, Droplets, Thermometer, Sparkles } from "lucide-react"

export default function HomePage() {
  const featuredVarieties = varieties.slice(0, 6)

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[80vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden mt-20 md:mt-24">
        <div className="absolute inset-0 z-0">
          <Image
            src="/soft-elegant-pink-bougainvillea-flowers-close-up-w.jpg"
            alt="Delicate Bougainvillea Blooms"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
        </div>

        <div className="container mx-auto px-4 z-10 text-center relative py-16">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-px bg-primary/50" />
            <div className="w-2 h-2 rounded-full bg-primary/60" />
            <div className="w-12 h-px bg-primary/50" />
          </div>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-semibold mb-8 text-balance leading-tight">
            <span className="text-foreground/90 block mb-3">A Celebration of</span>
            <span className="block text-primary text-5xl md:text-7xl lg:text-9xl font-bold tracking-tight">
              Bougainvillea
            </span>
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-foreground/70 max-w-3xl mx-auto mb-12 leading-relaxed text-balance font-light">
            Discover the breathtaking beauty and remarkable diversity of one of nature's most enchanting flowering
            plants
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Button asChild size="lg" className="text-base px-10 py-6 shadow-lg hover:shadow-xl transition-all">
              <Link href="/varieties">
                Explore Varieties
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-base px-10 py-6 bg-background/95 backdrop-blur-md hover:bg-background border-2 transition-all"
            >
              <Link href="/care-guide">Care Guide</Link>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-3 mt-10">
            <div className="w-12 h-px bg-primary/50" />
            <div className="w-2 h-2 rounded-full bg-primary/60" />
            <div className="w-12 h-px bg-primary/50" />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background via-background/80 to-transparent z-[5]" />
      </section>

      {/* Introduction Section */}
      <section className="container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-8 text-balance text-foreground/90">
            Nature's Most Vibrant Display
          </h2>
          <div className="w-20 h-1 bg-primary/30 mx-auto mb-8 rounded-full" />
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6 text-pretty">
            Bougainvillea plants are renowned for their spectacular displays of color, created not by their flowers but
            by their vibrant paper-like bracts. These remarkable plants have captured hearts across Mediterranean
            climates, tropical regions, and warm gardens worldwide.
          </p>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
            From deep crimsons to soft lavenders, pure whites to golden yellows, each variety tells its own story of
            beauty and resilience.
          </p>
        </div>
      </section>

      {/* Featured Varieties */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-foreground/90">Featured Varieties</h2>
          <div className="w-16 h-1 bg-primary/30 mx-auto mb-6 rounded-full" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Explore our curated collection of stunning Bougainvillea varieties
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featuredVarieties.map((variety) => (
            <VarietyCard key={variety.id} variety={variety} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="shadow-sm hover:shadow-md transition-shadow bg-transparent"
          >
            <Link href="/varieties">
              View All {varieties.length} Varieties
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Care Highlights */}
      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-foreground/90">Essential Care</h2>
            <div className="w-16 h-1 bg-primary/30 mx-auto mb-6 rounded-full" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Four key elements for thriving Bougainvillea plants
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-8 pb-6">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Sun className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Full Sunlight</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  6-8 hours of direct sun daily for optimal blooming
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-8 pb-6">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Droplets className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Moderate Water</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Allow soil to dry between waterings</p>
              </CardContent>
            </Card>

            <Card className="text-center border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-8 pb-6">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Thermometer className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Warm Climate</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Thrives in USDA zones 9-11</p>
              </CardContent>
            </Card>

            <Card className="text-center border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-8 pb-6">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Regular Feeding</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Bloom-boosting fertilizer monthly</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="default" size="lg" className="shadow-lg hover:shadow-xl transition-shadow">
              <Link href="/care-guide">
                Complete Care Guide
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Bougainvillea Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/beautiful-bougainvillea-covered-wall-mediterranean.jpg"
              alt="Bougainvillea covered wall"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-balance text-foreground/90">
              Why Choose Bougainvillea?
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2 text-lg">Spectacular Color Display</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Vibrant bracts in endless colors create stunning visual impact that lasts for months
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2 text-lg">Low Maintenance</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Once established, these hardy plants require minimal care and are drought tolerant
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2 text-lg">Versatile Growth</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Train as climbers, shape into hedges, or grow in containers for endless design possibilities
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2 text-lg">Year-Round Beauty</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    In warm climates, enjoy continuous blooms throughout the year
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
