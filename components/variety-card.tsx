import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"
import type { Variety } from "@/lib/varieties"

interface VarietyCardProps {
  variety: Variety
}

export function VarietyCard({ variety }: VarietyCardProps) {
  return (
    <Link href={`/varieties/${variety.id}`}>
      <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 h-full">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={variety.imageUrl || "/placeholder.svg"}
            alt={variety.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-3 right-3 flex flex-wrap gap-1 justify-end max-w-[70%]">
            {variety.colors.slice(0, 2).map((color) => (
              <Badge key={color} variant="secondary" className="text-xs backdrop-blur-sm bg-background/80">
                {color}
              </Badge>
            ))}
          </div>
        </div>
        <CardContent className="p-5">
          <h3 className="font-serif text-xl font-bold mb-1 text-balance group-hover:text-primary transition-colors">
            {variety.name}
          </h3>
          <p className="text-sm text-muted-foreground italic mb-3">{variety.scientificName}</p>
          <p className="text-sm text-foreground/80 mb-4 line-clamp-2 leading-relaxed">{variety.description}</p>
          <div className="flex items-center text-sm font-medium text-primary group-hover:gap-2 transition-all">
            Learn More
            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
