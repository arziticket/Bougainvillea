import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { varieties } from "@/lib/varieties"
import { ArrowLeft, Sun, Droplets, Thermometer, Ruler, TrendingUp, Calendar, MapPin, Star } from "lucide-react"

export function generateStaticParams() {
  return varieties.map((variety) => ({
    id: variety.id,
  }))
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const variety = varieties.find((v) => v.id === params.id)

  if (!variety) {
    return {
      title: "Variety Not Found",
    }
  }

  return {
    title: `${variety.name} | Bougainvillea Collection`,
    description: variety.description,
  }
}

export default function VarietyDetailPage({ params }: { params: { id: string } }) {
  const variety = varieties.find((v) => v.id === params.id)

  if (!variety) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-24 pb-16">
        {/* Back Button */}
        <div className="container mx-auto px-4 mb-8">
          <Button asChild variant="ghost" size="sm">
            <Link href="/varieties">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Varieties
            </Link>
          </Button>
        </div>

        {/* Hero Section */}
        <div className="container mx-auto px-4 mb-12">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Image */}
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-2xl">
              <Image
                src={variety.imageUrl || "/placeholder.svg"}
                alt={variety.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Info */}
            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap gap-2 mb-4">
                {variety.colors.map((color) => (
                  <Badge key={color} variant="secondary" className="text-sm">
                    {color}
                  </Badge>
                ))}
                <Badge variant="outline" className="text-sm">
                  {variety.careLevel}
                </Badge>
              </div>

              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-3 text-balance">
                {variety.name}
              </h1>

              <p className="text-lg text-muted-foreground italic mb-6">{variety.scientificName}</p>

              <p className="text-lg leading-relaxed text-pretty mb-8">{variety.description}</p>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Origin: {variety.origin}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Growing Conditions */}
        <div className="bg-muted/50 py-12">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-8 text-center">Growing Conditions</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Sun className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Sun Requirement</h3>
                      <p className="text-sm text-muted-foreground">{variety.sunRequirement}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Droplets className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Water Needs</h3>
                      <p className="text-sm text-muted-foreground">{variety.waterRequirement}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Thermometer className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Hardiness</h3>
                      <p className="text-sm text-muted-foreground">{variety.hardiness}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Growth Rate</h3>
                      <p className="text-sm text-muted-foreground">{variety.growthRate}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Ruler className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Mature Height</h3>
                      <p className="text-sm text-muted-foreground">{variety.matureHeight}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Calendar className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Blooming Season</h3>
                      <p className="text-sm text-muted-foreground">{variety.bloomingSeason}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Characteristics */}
        <div className="container mx-auto px-4 py-12">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-8 text-center">Key Characteristics</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {variety.characteristics.map((characteristic, index) => (
              <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-muted/30">
                <Star className="h-5 w-5 text-primary flex-shrink-0" />
                <span>{characteristic}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="container mx-auto px-4 mt-12">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4 text-balance">
                Ready to Grow {variety.name}?
              </h2>
              <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto leading-relaxed">
                Learn everything you need to know about caring for your Bougainvillea and ensuring it thrives in your
                garden.
              </p>
              <Button asChild size="lg" variant="secondary">
                <Link href="/care-guide">View Complete Care Guide</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
