"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, Sparkles, Zap, Building2 } from "lucide-react"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Explorer",
    icon: Sparkles,
    description: "Perfect for occasional travelers",
    price: { monthly: 0, annually: 0 },
    features: [
      "3 AI-generated trips per month",
      "Basic itinerary planning",
      "Flight & hotel search",
      "Email support",
      "PDF export",
    ],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Adventurer",
    icon: Zap,
    description: "For frequent travelers who want more",
    price: { monthly: 12, annually: 99 },
    features: [
      "Unlimited AI-generated trips",
      "Advanced personalization",
      "Real-time price alerts",
      "Priority booking",
      "24/7 chat support",
      "Collaborative trip planning",
      "Exclusive deals & discounts",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    icon: Building2,
    description: "For teams and travel agencies",
    price: { monthly: 49, annually: 399 },
    features: [
      "Everything in Adventurer",
      "Unlimited team members",
      "Custom branding",
      "API access",
      "Dedicated account manager",
      "SLA guarantee",
      "Advanced analytics",
      "White-label options",
    ],
    cta: "Contact Sales",
    popular: false,
  },
]

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true)

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-muted/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            Plans for Every{" "}
            <span className="text-accent">Traveler</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Start free. Upgrade when you're ready. No hidden fees, ever.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-1.5 rounded-full bg-muted border border-border">
            <button
              type="button"
              onClick={() => setIsAnnual(false)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                !isAnnual
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setIsAnnual(true)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2",
                isAnnual
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Annual
              <span className="px-2 py-0.5 rounded-full bg-accent/20 text-accent text-xs">
                Save 30%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={cn(
                "relative rounded-2xl p-8 transition-all duration-300 hover:shadow-xl",
                plan.popular
                  ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/20 scale-105 z-10"
                  : "bg-card border border-border hover:border-primary/30"
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium">
                  Most Popular
                </div>
              )}

              {/* Icon & Name */}
              <div className="flex items-center gap-3 mb-4">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center",
                  plan.popular
                    ? "bg-primary-foreground/20"
                    : "bg-primary/10"
                )}>
                  <plan.icon className={cn(
                    "w-6 h-6",
                    plan.popular ? "text-primary-foreground" : "text-primary"
                  )} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <p className={cn(
                    "text-sm",
                    plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"
                  )}>
                    {plan.description}
                  </p>
                </div>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl lg:text-5xl font-bold">
                    ${isAnnual ? plan.price.annually : plan.price.monthly}
                  </span>
                  {plan.price.monthly > 0 && (
                    <span className={cn(
                      "text-sm",
                      plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"
                    )}>
                      /{isAnnual ? "year" : "month"}
                    </span>
                  )}
                </div>
                {plan.price.monthly === 0 && (
                  <p className={cn(
                    "text-sm mt-1",
                    plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}>
                    Free forever
                  </p>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={cn(
                      "w-5 h-5 mt-0.5 flex-shrink-0",
                      plan.popular ? "text-accent" : "text-primary"
                    )} />
                    <span className={cn(
                      "text-sm",
                      plan.popular ? "text-primary-foreground/90" : "text-foreground"
                    )}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                className={cn(
                  "w-full py-6 text-base font-medium transition-all duration-300",
                  plan.popular
                    ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                )}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            <span className="font-medium text-foreground">30-day money-back guarantee.</span>
            {" "}No questions asked. Cancel anytime.
          </p>
        </div>
      </div>
    </section>
  )
}
