"use client"

import { useEffect, useState, useRef } from "react"
import Image from "next/image"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Solo Traveler",
    location: "New York, USA",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    rating: 5,
    quote: "I planned a 2-week Japan trip in under 10 minutes. The AI nailed my preferences for quiet temples and amazing ramen spots. Saved me at least 20 hours of research!",
    trip: "14 days in Japan",
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "Digital Nomad",
    location: "Singapore",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    rating: 5,
    quote: "As someone who travels monthly, this is a game-changer. The budget optimization alone has saved me thousands. Plus, it found hidden gems I'd never have discovered.",
    trip: "Bali & Thailand",
  },
  {
    id: 3,
    name: "Emma & James Wilson",
    role: "Honeymooners",
    location: "London, UK",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
    rating: 5,
    quote: "We told the AI we wanted romance and adventure for our honeymoon. It created this perfect mix of private villas, sunset dinners, and thrilling excursions in Santorini.",
    trip: "Greek Islands Honeymoon",
  },
  {
    id: 4,
    name: "David Park",
    role: "Family Traveler",
    location: "Toronto, Canada",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
    rating: 5,
    quote: "Planning trips with kids is chaos. This AI considered nap times, kid-friendly restaurants, and activities that wouldn't bore the adults. Our Disney trip was flawless.",
    trip: "Orlando Family Vacation",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const next = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const prev = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  useEffect(() => {
    const interval = setInterval(next, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/50 via-transparent to-muted/50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            Loved by{" "}
            <span className="text-primary">Travelers Worldwide</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands who've discovered the joy of effortless travel planning.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div ref={containerRef} className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="max-w-4xl mx-auto">
                    <div className="relative bg-card rounded-3xl p-8 lg:p-12 border border-border shadow-xl">
                      {/* Quote Icon */}
                      <Quote className="absolute top-8 right-8 w-16 h-16 text-primary/10" />

                      {/* Rating */}
                      <div className="flex gap-1 mb-6">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                        ))}
                      </div>

                      {/* Quote */}
                      <blockquote className="text-xl lg:text-2xl text-foreground font-medium leading-relaxed mb-8">
                        "{testimonial.quote}"
                      </blockquote>

                      {/* Author */}
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-4">
                          <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-primary/20">
                            <Image
                              src={testimonial.avatar || "/placeholder.svg"}
                              alt={testimonial.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <div className="font-semibold text-foreground">{testimonial.name}</div>
                            <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                            <div className="text-xs text-muted-foreground">{testimonial.location}</div>
                          </div>
                        </div>
                        <div className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                          {testimonial.trip}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full w-12 h-12 border-border hover:border-primary hover:bg-primary/5 bg-transparent"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === currentIndex
                      ? "bg-primary w-8"
                      : "bg-border hover:bg-primary/50"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full w-12 h-12 border-border hover:border-primary hover:bg-primary/5 bg-transparent"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 pt-16 border-t border-border">
          <div className="text-center mb-8">
            <p className="text-sm text-muted-foreground">Trusted by travelers and featured in</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 opacity-50">
            {["TechCrunch", "Forbes", "Travel+Leisure", "Condé Nast", "Lonely Planet"].map((brand) => (
              <span key={brand} className="text-lg lg:text-xl font-serif font-medium text-foreground">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
