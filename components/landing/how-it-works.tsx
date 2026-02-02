"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { MapPin, Calendar, Sparkles, CreditCard } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: MapPin,
    title: "Tell Us Your Dream",
    description: "Share your destination, dates, budget, and what kind of experiences you're looking for. Beach? Adventure? Culture?",
    image: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=600&q=80",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AI Creates Your Plan",
    description: "Our AI analyzes millions of data points to craft a personalized itinerary that matches your style and budget perfectly.",
    image: "https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=600&q=80",
  },
  {
    number: "03",
    icon: Calendar,
    title: "Review & Customize",
    description: "Fine-tune your itinerary with drag-and-drop simplicity. Swap activities, adjust timing, make it yours.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80",
  },
  {
    number: "04",
    icon: CreditCard,
    title: "Book Everything",
    description: "Confirm your flights, hotels, and experiences with a single checkout. Your dream trip is ready to go.",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80",
  },
]

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0)
  const [visibleSteps, setVisibleSteps] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-step"))
            setVisibleSteps((prev) => [...prev, index])
            setActiveStep(index)
          }
        })
      },
      { threshold: 0.5 }
    )

    const items = sectionRef.current?.querySelectorAll("[data-step]")
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-muted/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            From Dream to Destination in{" "}
            <span className="text-accent">4 Simple Steps</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Planning a trip has never been this effortless. Let us show you how.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-24 lg:space-y-32">
          {steps.map((step, index) => (
            <div
              key={step.number}
              data-step={index}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center transition-all duration-700 ${
                visibleSteps.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-16"
              } ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="flex items-center gap-4">
                  <span className="text-6xl lg:text-7xl font-serif font-bold text-primary/20">
                    {step.number}
                  </span>
                  <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center">
                    <step.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                </div>
                <h3 className="text-2xl lg:text-3xl font-serif font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {step.description}
                </p>

                {/* Progress Line */}
                <div className="flex items-center gap-2 pt-4">
                  {steps.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i <= activeStep
                          ? "bg-primary w-12"
                          : "bg-border w-8"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Image */}
              <div className={`relative ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
                  <Image
                    src={step.image || "/placeholder.svg"}
                    alt={step.title}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                {/* Floating Card */}
                <div className={`absolute -bottom-6 ${index % 2 === 0 ? "-right-6 lg:-right-8" : "-left-6 lg:-left-8"} bg-card rounded-xl p-4 shadow-xl border border-border`}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <step.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">Step {index + 1}</div>
                      <div className="text-xs text-muted-foreground">Complete</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
