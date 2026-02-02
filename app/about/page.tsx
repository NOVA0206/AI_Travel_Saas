import Link from "next/link"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Plane, 
  Heart, 
  Globe, 
  Users,
  Target,
  Sparkles,
  ArrowRight
} from "lucide-react"

const stats = [
  { value: "50K+", label: "Happy Travelers" },
  { value: "180+", label: "Destinations" },
  { value: "1M+", label: "Trips Planned" },
  { value: "4.9", label: "User Rating" },
]

const values = [
  {
    icon: Heart,
    title: "Passion for Travel",
    description: "We believe travel transforms lives. Every trip planned is an opportunity for adventure and personal growth.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Innovation",
    description: "We harness the latest AI technology to make trip planning effortless, personalized, and intelligent.",
  },
  {
    icon: Users,
    title: "Community First",
    description: "Our community of travelers shares experiences, tips, and inspiration to help everyone explore better.",
  },
  {
    icon: Target,
    title: "Sustainability",
    description: "We're committed to promoting sustainable travel practices and supporting eco-friendly destinations.",
  },
]

const team = [
  {
    name: "Sarah Chen",
    role: "CEO & Co-founder",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    bio: "Former travel writer turned tech entrepreneur with a passion for making travel accessible to everyone.",
  },
  {
    name: "Marcus Johnson",
    role: "CTO & Co-founder",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    bio: "AI researcher and software engineer who believes technology should enhance human experiences.",
  },
  {
    name: "Elena Rodriguez",
    role: "Head of Product",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    bio: "Product design veteran with 10+ years creating delightful user experiences at top tech companies.",
  },
  {
    name: "David Kim",
    role: "Head of Partnerships",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
    bio: "Former airline executive bringing decades of travel industry expertise to our partnerships.",
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              <Globe className="w-3 h-3 mr-1" />
              Our Story
            </Badge>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Making Travel Dreams Come True
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Wanderlust AI was founded with a simple mission: to democratize travel planning. 
              We believe everyone deserves the perfect trip, and AI can make that happen.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-b border-border">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="outline" className="mb-4">Our Mission</Badge>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                Empowering Every Traveler
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We started Wanderlust AI because we experienced firsthand how overwhelming 
                trip planning can be. Hours spent researching destinations, comparing prices, 
                and creating itineraries that often don&apos;t work out as planned.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our AI technology changes that. It learns your preferences, understands your 
                budget, and creates personalized itineraries that feel like they were made 
                just for you—because they were.
              </p>
              <Button asChild>
                <Link href="/auth/sign-up">
                  Join Our Community
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=500&fit=crop"
                alt="Travel planning"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/10 rounded-2xl -z-10" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/10 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Our Values</Badge>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">
              What We Stand For
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <Card key={value.title} className="bg-background">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Our Team</Badge>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Meet the Wanderers
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A passionate team of travelers, engineers, and dreamers working to 
              make your next trip unforgettable.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <Card key={member.name} className="text-center">
                <CardContent className="pt-6">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="font-semibold">{member.name}</h3>
                  <p className="text-sm text-primary mb-2">{member.role}</p>
                  <p className="text-xs text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container text-center">
          <Plane className="w-12 h-12 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Join thousands of travelers who are already planning smarter with Wanderlust AI.
          </p>
          <Button asChild size="lg" variant="secondary">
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
