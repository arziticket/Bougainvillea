import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VarietyCard } from "@/components/variety-card"
import { varieties } from "@/lib/varieties"

export const metadata = {
  title: "All Varieties | Bougainvillea Collection",
  description:
    "Explore our complete collection of Bougainvillea varieties with detailed information and stunning images.",
}

export default function VarietiesPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="container mx-auto px-4 pt-32 pb-16">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">
            Our Bougainvillea Collection
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
            Discover {varieties.length} stunning varieties, each with its own unique character, color palette, and
            charm. From classic favorites to rare specimens.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {varieties.map((variety) => (
            <VarietyCard key={variety.id} variety={variety} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
