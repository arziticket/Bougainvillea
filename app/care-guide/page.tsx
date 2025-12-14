import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Sun, Droplets, Scissors, Sparkles, Wind, Bug, ThermometerSun, Sprout } from "lucide-react"

export const metadata = {
  title: "Care Guide | Bougainvillea Collection",
  description:
    "Complete guide to growing and caring for Bougainvillea plants. Learn about watering, pruning, fertilizing, and more.",
}

export default function CareGuidePage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">
              Bougainvillea Care Guide
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
              Everything you need to know to grow healthy, vibrant Bougainvillea plants that bloom abundantly
            </p>
          </div>

          {/* Care Topics Grid */}
          <div className="grid gap-8 max-w-5xl mx-auto">
            {/* Sunlight */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Sun className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold mb-2">Sunlight Requirements</h2>
                    <p className="text-muted-foreground">The key to abundant blooms</p>
                  </div>
                </div>
                <div className="space-y-3 text-foreground/90 leading-relaxed">
                  <p>
                    Bougainvillea are sun-loving plants that require{" "}
                    <strong>at least 6-8 hours of direct sunlight daily</strong> to produce their spectacular blooms.
                    The more sun they receive, the more vibrant and abundant their colorful bracts will be.
                  </p>
                  <p>
                    In partial shade, these plants will grow but bloom production will be significantly reduced. For
                    optimal performance, plant in the sunniest location available in your garden.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Watering */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Droplets className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold mb-2">Watering Guidelines</h2>
                    <p className="text-muted-foreground">Finding the right balance</p>
                  </div>
                </div>
                <div className="space-y-3 text-foreground/90 leading-relaxed">
                  <p>
                    <strong>Newly planted:</strong> Water regularly (2-3 times per week) for the first few months until
                    established. Keep soil consistently moist but never waterlogged.
                  </p>
                  <p>
                    <strong>Established plants:</strong> Once mature, Bougainvillea are quite drought-tolerant. Allow
                    the soil to dry out between waterings. Overwatering can actually reduce blooming.
                  </p>
                  <p>
                    <strong>Pro tip:</strong> Slight drought stress can trigger more abundant blooming. Water deeply but
                    infrequently rather than frequent shallow watering.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Soil & Fertilizing */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold mb-2">Soil & Fertilizing</h2>
                    <p className="text-muted-foreground">Feeding for maximum blooms</p>
                  </div>
                </div>
                <div className="space-y-3 text-foreground/90 leading-relaxed">
                  <p>
                    <strong>Soil:</strong> Well-draining soil is essential. A mixture of regular potting soil with added
                    perlite or sand works perfectly. Avoid heavy, clay-based soils that retain too much moisture.
                  </p>
                  <p>
                    <strong>Fertilizer:</strong> Feed monthly during the growing season (spring through fall) with a
                    balanced fertilizer or one formulated for blooming plants. Look for formulations with higher
                    phosphorus (the middle number) to encourage flowering.
                  </p>
                  <p>
                    <strong>Container plants:</strong> Require more frequent fertilizing as nutrients wash out with
                    watering. Feed every 2-3 weeks during active growth.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Pruning */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Scissors className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold mb-2">Pruning & Shaping</h2>
                    <p className="text-muted-foreground">Maintaining size and encouraging blooms</p>
                  </div>
                </div>
                <div className="space-y-3 text-foreground/90 leading-relaxed">
                  <p>
                    <strong>Best timing:</strong> Prune after each blooming cycle or in late winter/early spring before
                    new growth begins. Bougainvillea bloom on new growth, so pruning actually promotes more flowers.
                  </p>
                  <p>
                    <strong>How to prune:</strong> Cut back stems by one-third to one-half their length. Remove any
                    dead, damaged, or crossing branches. Always cut just above a node (where leaves emerge).
                  </p>
                  <p>
                    <strong>Shaping:</strong> Bougainvillea respond well to training and can be shaped into trees,
                    hedges, or trained along structures. Use soft ties and be patient—thorns make handling a bit
                    challenging!
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Temperature */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <ThermometerSun className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold mb-2">Temperature & Climate</h2>
                    <p className="text-muted-foreground">Thriving in warm conditions</p>
                  </div>
                </div>
                <div className="space-y-3 text-foreground/90 leading-relaxed">
                  <p>
                    Bougainvillea thrive in <strong>USDA zones 9-11</strong> where temperatures remain above 30°F
                    (-1°C). They prefer warm to hot conditions and bloom best when temperatures are consistently above
                    60°F (15°C).
                  </p>
                  <p>
                    <strong>Cold protection:</strong> In borderline zones, plant near south-facing walls for extra
                    warmth. Cover plants if frost is predicted. Container plants can be moved indoors during cold snaps.
                  </p>
                  <p>
                    <strong>Winter dormancy:</strong> In cooler climates, plants may lose leaves in winter. This is
                    normal—they'll return in spring when temperatures warm.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Pests & Problems */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Bug className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold mb-2">Common Pests & Problems</h2>
                    <p className="text-muted-foreground">Prevention and solutions</p>
                  </div>
                </div>
                <div className="space-y-3 text-foreground/90 leading-relaxed">
                  <p>
                    <strong>Aphids:</strong> Small green or black insects on new growth. Spray with water or use
                    insecticidal soap. Encourage beneficial insects like ladybugs.
                  </p>
                  <p>
                    <strong>Caterpillars:</strong> Can occasionally chew leaves. Hand-pick or use Bt (Bacillus
                    thuringiensis) if infestation is severe.
                  </p>
                  <p>
                    <strong>Yellowing leaves:</strong> Usually indicates overwatering or poor drainage. Allow soil to
                    dry more between waterings and ensure good drainage.
                  </p>
                  <p>
                    <strong>Poor blooming:</strong> Most often caused by insufficient sunlight or too much nitrogen
                    fertilizer. Increase sun exposure and switch to a bloom-formula fertilizer.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Propagation */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Sprout className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold mb-2">Propagation</h2>
                    <p className="text-muted-foreground">Growing new plants from cuttings</p>
                  </div>
                </div>
                <div className="space-y-3 text-foreground/90 leading-relaxed">
                  <p>
                    Bougainvillea are easily propagated from <strong>stem cuttings</strong> taken in spring or early
                    summer. This is the best way to create new plants that are identical to the parent.
                  </p>
                  <p>
                    <strong>Method:</strong> Take 6-inch cuttings from semi-hardwood stems. Remove lower leaves, dip cut
                    end in rooting hormone, and plant in well-draining potting mix. Keep warm and humid until roots
                    develop (4-8 weeks).
                  </p>
                  <p>
                    <strong>Success tips:</strong> Bottom heat and high humidity increase success rates. A clear plastic
                    bag over the cutting creates a mini greenhouse effect.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Container Growing */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Wind className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold mb-2">Container Growing</h2>
                    <p className="text-muted-foreground">Perfect for patios and small spaces</p>
                  </div>
                </div>
                <div className="space-y-3 text-foreground/90 leading-relaxed">
                  <p>
                    Bougainvillea adapt beautifully to <strong>container culture</strong>, making them ideal for patios,
                    balconies, or areas with limited space. Container growing also allows gardeners in cooler climates
                    to enjoy these tropical beauties.
                  </p>
                  <p>
                    <strong>Container size:</strong> Start with at least a 5-gallon pot and repot as needed. Larger
                    containers mean less frequent watering and better growth.
                  </p>
                  <p>
                    <strong>Special care:</strong> Container plants dry out faster and need more frequent watering and
                    feeding. Ensure pots have excellent drainage holes. Rotate containers regularly for even growth.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
