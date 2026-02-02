"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles, Wallet, MousePointerClick, Heart, TrendingDown, FileText } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Planning",
    description: "Our intelligent algorithms analyze thousands of options to create your perfect itinerary in seconds.",
    gradient: "from-primary to-primary/60",
  },
  {
    icon: Wallet,
    title: "Budget Optimization",
    description: "Maximize every dollar. Get premium experiences without premium prices with smart budget allocation.",
    gradient: "from-accent to-accent/60",
  },
  {
    icon: MousePointerClick,
    title: "One-Click Booking",
    description: "Book flights, hotels, and activities instantly. No more jumping between countless tabs and websites.",
    gradient: "from-primary to-accent",
  },
  {
    icon: Heart,
    title: "Personalized Itineraries",
    description: "Every trip is tailored to your interests, pace, and travel style. Because you're not like everyone else.",
    gradient: "from-accent/80 to-primary/80",
  },
  {
    icon: TrendingDown,
    title: "Real-Time Pricing",
    description: "Lock in the best deals with live price tracking and alerts. Never overpay for travel again.",
    gradient: "from-primary/70 to-primary",
  },
  {
    icon: FileText,
    title: "PDF Itinerary Export",
    description: "Download beautifully formatted travel documents. Share your plans offline, anywhere in the world.",
    gradient: "from-accent to-primary/70",
  },
]

export function Features() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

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
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" }
    )

    const items = sectionRef.current?.querySelectorAll("[data-index]")
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" className="py-24 lg:py-32 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            Everything You Need for{" "}
            <span className="text-primary">Effortless Travel</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From inspiration to booking, our AI handles the complexity so you can focus on the adventure.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              data-index={index}
              className={`group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 ${
                visibleItems.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Hover Gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon */}
              <div className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="relative text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="relative text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary/30 rounded-tr-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
