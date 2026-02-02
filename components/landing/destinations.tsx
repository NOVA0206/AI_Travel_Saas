"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowRight, MapPin, Plane, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

const destinations = [
  {
    name: "Santorini",
    country: "Greece",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80",
    price: "From $1,299",
    duration: "7 days",
    temp: "28°C",
    flights: "Direct",
  },
  {
    name: "Bali",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    price: "From $899",
    duration: "10 days",
    temp: "30°C",
    flights: "1 stop",
  },
  {
    name: "Tokyo",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    price: "From $1,499",
    duration: "12 days",
    temp: "22°C",
    flights: "Direct",
  },
  {
    name: "Amalfi Coast",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1534113414509-0eec2bfb493f?w=800&q=80",
    price: "From $1,899",
    duration: "8 days",
    temp: "26°C",
    flights: "1 stop",
  },
  {
    name: "Maldives",
    country: "Maldives",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    price: "From $2,499",
    duration: "6 days",
    temp: "29°C",
    flights: "1 stop",
  },
  {
    name: "Paris",
    country: "France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    price: "From $1,199",
    duration: "5 days",
    temp: "18°C",
    flights: "Direct",
  },
]

export function Destinations() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"))
            setVisibleItems((prev) => [...prev, index])
          }
        })
      },
      { threshold: 0.1 }
    )

    const items = containerRef.current?.querySelectorAll("[data-index]")
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-24 lg:py-32 bg-background relative overflow-hidden">
      <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Trending Destinations
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground">
              Where Will You{" "}
              <span className="text-primary">Explore</span> Next?
            </h2>
          </div>
          <Button
            variant="outline"
            className="self-start lg:self-auto group border-border hover:border-primary bg-transparent"
          >
            View All Destinations
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Destinations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination, index) => (
            <div
              key={destination.name}
              data-index={index}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ${
                visibleItems.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={destination.image || "/placeholder.svg"}
                  alt={destination.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                {/* Tags */}
                <div className="flex items-center gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                  <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs">
                    <Sun className="w-3 h-3" />
                    {destination.temp}
                  </span>
                  <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs">
                    <Plane className="w-3 h-3" />
                    {destination.flights}
                  </span>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
                  <MapPin className="w-4 h-4" />
                  {destination.country}
                </div>

                {/* Name & Price */}
                <div className="flex items-end justify-between">
                  <h3 className="text-2xl lg:text-3xl font-serif font-bold text-white group-hover:text-accent transition-colors duration-300">
                    {destination.name}
                  </h3>
                  <div className="text-right">
                    <div className="text-lg font-bold text-white">{destination.price}</div>
                    <div className="text-xs text-white/60">{destination.duration}</div>
                  </div>
                </div>

                {/* Hover Button */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                  <Button className="w-full bg-white text-foreground hover:bg-white/90">
                    Plan This Trip
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
