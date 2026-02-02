import Link from "next/link"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, Star, ArrowRight, Plane } from "lucide-react"

const destinations = [
  {
    id: 1,
    name: "Paris",
    country: "France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop",
    rating: 4.9,
    trips: "50K+",
    tags: ["Romance", "Culture", "Food"],
    description: "The City of Light awaits with its iconic landmarks and world-class cuisine.",
  },
  {
    id: 2,
    name: "Tokyo",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&h=400&fit=crop",
    rating: 4.8,
    trips: "45K+",
    tags: ["Technology", "Culture", "Food"],
    description: "Where ancient traditions meet cutting-edge innovation.",
  },
  {
    id: 3,
    name: "Bali",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=400&fit=crop",
    rating: 4.9,
    trips: "40K+",
    tags: ["Beach", "Wellness", "Adventure"],
    description: "Tropical paradise with stunning temples and rice terraces.",
  },
  {
    id: 4,
    name: "New York",
    country: "USA",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&h=400&fit=crop",
    rating: 4.7,
    trips: "60K+",
    tags: ["City", "Culture", "Shopping"],
    description: "The city that never sleeps offers endless possibilities.",
  },
  {
    id: 5,
    name: "Santorini",
    country: "Greece",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600&h=400&fit=crop",
    rating: 4.9,
    trips: "35K+",
    tags: ["Romance", "Beach", "Photography"],
    description: "Iconic white-washed buildings overlooking the Aegean Sea.",
  },
  {
    id: 6,
    name: "Dubai",
    country: "UAE",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop",
    rating: 4.6,
    trips: "55K+",
    tags: ["Luxury", "Shopping", "Modern"],
    description: "Futuristic skyline meets Arabian hospitality.",
  },
  {
    id: 7,
    name: "Maldives",
    country: "Maldives",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&h=400&fit=crop",
    rating: 4.9,
    trips: "25K+",
    tags: ["Beach", "Luxury", "Romance"],
    description: "Crystal clear waters and overwater bungalows.",
  },
  {
    id: 8,
    name: "Rome",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&h=400&fit=crop",
    rating: 4.8,
    trips: "48K+",
    tags: ["History", "Food", "Culture"],
    description: "Ancient history meets Italian la dolce vita.",
  },
  {
    id: 9,
    name: "Barcelona",
    country: "Spain",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&h=400&fit=crop",
    rating: 4.7,
    trips: "42K+",
    tags: ["Beach", "Architecture", "Nightlife"],
    description: "Gaudi's masterpieces and Mediterranean beaches.",
  },
]

export default function DestinationsPage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container text-center">
          <Badge variant="secondary" className="mb-4">
            <MapPin className="w-3 h-3 mr-1" />
            180+ Destinations
          </Badge>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Explore the World
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Discover amazing destinations and let our AI help you plan the perfect trip.
          </p>

          {/* Search */}
          <div className="max-w-lg mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search destinations..."
              className="pl-12 h-14 text-lg rounded-full"
            />
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((destination) => (
              <Card key={destination.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-sm font-medium">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    {destination.rating}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-serif font-bold text-white">
                      {destination.name}
                    </h3>
                    <p className="text-white/80 flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {destination.country}
                    </p>
                  </div>
                </div>
                <CardContent className="p-5">
                  <p className="text-muted-foreground text-sm mb-4">
                    {destination.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {destination.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      <Plane className="w-4 h-4 inline mr-1" />
                      {destination.trips} trips planned
                    </span>
                    <Button asChild size="sm">
                      <Link href="/auth/sign-up">
                        Plan Trip
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/50">
        <div className="container text-center">
          <h2 className="text-3xl font-serif font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Create a free account and let our AI help you plan the perfect trip to any of these amazing destinations.
          </p>
          <Button asChild size="lg">
            <Link href="/auth/sign-up">
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
