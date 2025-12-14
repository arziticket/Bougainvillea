import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"

export const metadata = {
  title: "About | Bougainvillea Collection",
  description: "Learn about the history, origins, and fascinating facts about Bougainvillea plants.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance text-center">
              About Bougainvillea
            </h1>

            <div className="relative aspect-[21/9] rounded-xl overflow-hidden mb-12">
              <Image src="/beautiful-bougainvillea-garden-landscape-panoramic.jpg" alt="Bougainvillea garden" fill className="object-cover" />
            </div>

            <div className="prose prose-lg max-w-none">
              <div className="space-y-6 text-foreground/90 leading-relaxed">
                <p className="text-xl text-muted-foreground italic">
                  A botanical treasure discovered in the heart of South America, Bougainvillea has captivated gardeners
                  and plant enthusiasts worldwide for over two centuries.
                </p>

                <h2 className="font-serif text-3xl font-bold mt-12 mb-4">The Discovery</h2>
                <p>
                  In 1768, French botanist Philibert Commerçon discovered these remarkable plants during an expedition
                  to Rio de Janeiro, Brazil. He named the genus <em>Bougainvillea</em> in honor of his friend and
                  expedition leader, Admiral Louis-Antoine de Bougainville.
                </p>
                <p>
                  What Commerçon found was not just a plant, but a botanical marvel—what appears to be colorful flowers
                  are actually modified leaves called bracts, protecting the plant's tiny, inconspicuous true flowers.
                </p>

                <h2 className="font-serif text-3xl font-bold mt-12 mb-4">Natural Habitat</h2>
                <p>
                  Bougainvillea are native to South America, particularly Brazil, Peru, and Argentina, where they grow
                  as vigorous woody vines in tropical and subtropical regions. In their natural habitat, these plants
                  scramble through trees and over rocks, creating spectacular cascades of color.
                </p>
                <p>
                  Today, Bougainvillea have been successfully cultivated throughout the world's warm regions, thriving
                  in Mediterranean climates, tropical areas, and anywhere frost is rare or absent.
                </p>

                <h2 className="font-serif text-3xl font-bold mt-12 mb-4">The Bracts: Nature's Colorful Deception</h2>
                <p>
                  The stunning colors we admire in Bougainvillea are not flowers at all, but specialized leaves called
                  bracts. These paper-thin, vibrantly colored leaves surround and protect the plant's true
                  flowers—small, white, trumpet-shaped blooms that are often overlooked.
                </p>
                <p>
                  This evolutionary adaptation serves multiple purposes: the colorful bracts attract pollinators while
                  the tough, papery texture helps the plant conserve water in its native dry habitats. The bracts can
                  persist for months, providing long-lasting color that far exceeds typical flower displays.
                </p>

                <Card className="my-8 bg-muted/50">
                  <CardContent className="p-8">
                    <h3 className="font-serif text-2xl font-bold mb-4">Species & Hybrids</h3>
                    <div className="space-y-3">
                      <p>
                        <strong>Bougainvillea glabra:</strong> One of the most common species, known for its smooth
                        leaves and prolific blooming. This species has contributed to many popular cultivars.
                      </p>
                      <p>
                        <strong>Bougainvillea spectabilis:</strong> Features larger bracts and more vigorous growth.
                        Many spectacular garden varieties derive from this species.
                      </p>
                      <p>
                        <strong>Bougainvillea peruviana:</strong> A less common species with unique characteristics,
                        native to Peru and Ecuador.
                      </p>
                      <p>
                        <strong>Hybrids (B. × buttiana):</strong> Crosses between species have produced the majority of
                        modern cultivars, combining the best traits of parent species.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <h2 className="font-serif text-3xl font-bold mt-12 mb-4">Cultural Significance</h2>
                <p>
                  Bougainvillea have become deeply embedded in the cultures where they grow. In many Mediterranean and
                  tropical regions, these plants symbolize hospitality and are often planted near entrances. Their
                  vibrant colors brighten walls, pergolas, and public spaces, becoming iconic elements of regional
                  architecture and landscape design.
                </p>
                <p>
                  Several countries and cities have adopted Bougainvillea as official flowers, celebrating their beauty
                  and the tropical, relaxed lifestyle they represent.
                </p>

                <h2 className="font-serif text-3xl font-bold mt-12 mb-4">Modern Cultivation</h2>
                <p>
                  Today's gardeners have access to hundreds of cultivated varieties, ranging from compact dwarf forms
                  suitable for small gardens to vigorous climbers that can cover entire buildings. Colors span the
                  spectrum from pure whites and soft pastels to intense magentas, deep reds, and vibrant oranges.
                </p>
                <p>
                  Modern breeding programs continue to develop new varieties with improved characteristics: more compact
                  growth, enhanced cold tolerance, unique color combinations, and extended blooming periods.
                </p>

                <h2 className="font-serif text-3xl font-bold mt-12 mb-4">Our Mission</h2>
                <p>
                  This collection celebrates the incredible diversity and beauty of Bougainvillea. Whether you're an
                  experienced gardener or just discovering these remarkable plants, we hope to inspire appreciation for
                  their vibrant colors, remarkable adaptability, and the joy they bring to gardens worldwide.
                </p>
                <p>
                  From the compact container varieties perfect for patios to the vigorous climbers that transform walls
                  and arbors, there's a Bougainvillea for every garden and gardener.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
