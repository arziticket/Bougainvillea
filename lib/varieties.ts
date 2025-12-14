export interface Variety {
  id: string
  name: string
  scientificName: string
  colors: string[]
  description: string
  imageUrl: string
  origin: string
  bloomingSeason: string
  sunRequirement: string
  waterRequirement: string
  hardiness: string
  growthRate: string
  matureHeight: string
  characteristics: string[]
  careLevel: string
}

export const varieties: Variety[] = [
  {
    id: "barbara-karst",
    name: "Barbara Karst",
    scientificName: "Bougainvillea × buttiana",
    colors: ["Deep Red", "Crimson"],
    description:
      "One of the most popular and vibrant varieties, Barbara Karst produces stunning deep red bracts that create a dramatic display. This vigorous grower is known for its reliable blooming and hardy nature.",
    imageUrl: "/vibrant-red-bougainvillea-barbara-karst-flowers.jpg",
    origin: "Hybrid cultivar",
    bloomingSeason: "Spring through Fall",
    sunRequirement: "Full sun (6-8 hours)",
    waterRequirement: "Moderate",
    hardiness: "USDA Zones 9-11",
    growthRate: "Fast",
    matureHeight: "15-20 feet",
    characteristics: ["Vigorous grower", "Disease resistant", "Excellent container plant", "Long blooming period"],
    careLevel: "Easy",
  },
  {
    id: "san-diego-red",
    name: "San Diego Red",
    scientificName: "Bougainvillea × spectoglabra",
    colors: ["Bright Red", "Scarlet"],
    description:
      "San Diego Red is prized for its brilliant scarlet bracts and compact growth habit. This variety blooms profusely and maintains its vibrant color throughout the season.",
    imageUrl: "/bright-red-bougainvillea-san-diego-flowers.jpg",
    origin: "California cultivar",
    bloomingSeason: "Year-round in warm climates",
    sunRequirement: "Full sun (6-8 hours)",
    waterRequirement: "Low to moderate",
    hardiness: "USDA Zones 9-11",
    growthRate: "Moderate to fast",
    matureHeight: "10-15 feet",
    characteristics: ["Compact growth", "Heat tolerant", "Drought resistant", "Intense color"],
    careLevel: "Easy",
  },
  {
    id: "royal-purple",
    name: "Royal Purple",
    scientificName: "Bougainvillea glabra",
    colors: ["Deep Purple", "Violet"],
    description:
      "Royal Purple showcases magnificent deep purple bracts that add elegance to any landscape. This variety is particularly stunning when allowed to cascade over walls or arbors.",
    imageUrl: "/deep-purple-bougainvillea-royal-purple-flowers.jpg",
    origin: "Cultivated variety",
    bloomingSeason: "Spring through Fall",
    sunRequirement: "Full sun (6-8 hours)",
    waterRequirement: "Moderate",
    hardiness: "USDA Zones 9-11",
    growthRate: "Fast",
    matureHeight: "20-30 feet",
    characteristics: ["Rich purple color", "Excellent climber", "Hardy", "Long-lasting blooms"],
    careLevel: "Easy to moderate",
  },
  {
    id: "california-gold",
    name: "California Gold",
    scientificName: "Bougainvillea × buttiana",
    colors: ["Golden Yellow", "Amber"],
    description:
      "California Gold illuminates gardens with its warm golden-yellow bracts. This cheerful variety brings a sunny disposition and works beautifully in Mediterranean-style landscapes.",
    imageUrl: "/golden-yellow-bougainvillea-california-gold-flower.jpg",
    origin: "California cultivar",
    bloomingSeason: "Spring through Summer",
    sunRequirement: "Full sun (6-8 hours)",
    waterRequirement: "Moderate",
    hardiness: "USDA Zones 9-11",
    growthRate: "Moderate",
    matureHeight: "12-15 feet",
    characteristics: ["Unique golden color", "Vigorous bloomer", "Drought tolerant", "Good for espalier"],
    careLevel: "Easy",
  },
  {
    id: "snow-white",
    name: "Snow White",
    scientificName: "Bougainvillea glabra",
    colors: ["Pure White", "Cream"],
    description:
      "Snow White offers a sophisticated palette with its pristine white bracts. This elegant variety provides a stunning contrast in the garden and works beautifully with colorful companions.",
    imageUrl: "/white-bougainvillea-snow-white-flowers.jpg",
    origin: "Cultivated variety",
    bloomingSeason: "Year-round in warm climates",
    sunRequirement: "Full sun (6-8 hours)",
    waterRequirement: "Low to moderate",
    hardiness: "USDA Zones 9-11",
    growthRate: "Moderate to fast",
    matureHeight: "15-20 feet",
    characteristics: ["Pure white bracts", "Elegant appearance", "Versatile", "Easy to maintain"],
    careLevel: "Easy",
  },
  {
    id: "raspberry-ice",
    name: "Raspberry Ice",
    scientificName: "Bougainvillea × buttiana",
    colors: ["Pink", "Cream", "Variegated"],
    description:
      "Raspberry Ice is a stunning variegated variety featuring pink bracts and creamy white-edged foliage. This unique combination creates a spectacular two-toned effect.",
    imageUrl: "/pink-variegated-bougainvillea-raspberry-ice-flower.jpg",
    origin: "Hybrid cultivar",
    bloomingSeason: "Spring through Fall",
    sunRequirement: "Full sun (6-8 hours)",
    waterRequirement: "Moderate",
    hardiness: "USDA Zones 9-11",
    growthRate: "Moderate",
    matureHeight: "10-12 feet",
    characteristics: ["Variegated foliage", "Unique appearance", "Compact habit", "Eye-catching"],
    careLevel: "Moderate",
  },
  {
    id: "orange-glow",
    name: "Orange Glow",
    scientificName: "Bougainvillea × spectoglabra",
    colors: ["Orange", "Coral"],
    description:
      "Orange Glow radiates warmth with its vibrant coral-orange bracts. This variety is perfect for adding tropical flair and creates a stunning focal point in any garden.",
    imageUrl: "/orange-coral-bougainvillea-flowers.jpg",
    origin: "Hybrid cultivar",
    bloomingSeason: "Spring through Fall",
    sunRequirement: "Full sun (6-8 hours)",
    waterRequirement: "Moderate",
    hardiness: "USDA Zones 9-11",
    growthRate: "Fast",
    matureHeight: "15-20 feet",
    characteristics: ["Tropical appearance", "Bright color", "Heat loving", "Attracts pollinators"],
    careLevel: "Easy",
  },
  {
    id: "lavender-lace",
    name: "Lavender Lace",
    scientificName: "Bougainvillea glabra",
    colors: ["Soft Lavender", "Light Purple"],
    description:
      "Lavender Lace enchants with its delicate lavender bracts and graceful growth habit. This romantic variety adds a touch of softness to Mediterranean and cottage-style gardens.",
    imageUrl: "/lavender-light-purple-bougainvillea-flowers.jpg",
    origin: "Cultivated variety",
    bloomingSeason: "Spring through Summer",
    sunRequirement: "Full sun (6-8 hours)",
    waterRequirement: "Moderate",
    hardiness: "USDA Zones 9-11",
    growthRate: "Moderate",
    matureHeight: "12-18 feet",
    characteristics: ["Soft color palette", "Romantic appeal", "Good climber", "Fragrant nearby foliage"],
    careLevel: "Easy",
  },
  {
    id: "singapore-pink",
    name: "Singapore Pink",
    scientificName: "Bougainvillea × buttiana",
    colors: ["Hot Pink", "Magenta"],
    description:
      "Singapore Pink dazzles with its electric magenta-pink bracts that seem to glow in sunlight. This variety is exceptionally vigorous and creates breathtaking displays.",
    imageUrl: "/hot-pink-magenta-bougainvillea-singapore-flowers.jpg",
    origin: "Asian cultivar",
    bloomingSeason: "Year-round in tropical climates",
    sunRequirement: "Full sun (6-8 hours)",
    waterRequirement: "Moderate",
    hardiness: "USDA Zones 9-11",
    growthRate: "Very fast",
    matureHeight: "20-30 feet",
    characteristics: ["Intense color", "Vigorous growth", "Prolific bloomer", "Tropical favorite"],
    careLevel: "Easy",
  },
]
