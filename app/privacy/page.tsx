import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { Badge } from "@/components/ui/badge"
import { Shield } from "lucide-react"

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="pt-32 pb-8 bg-gradient-to-b from-primary/5 to-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              <Shield className="w-3 h-3 mr-1" />
              Legal
            </Badge>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground">
              Last updated: February 1, 2026
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-3xl">
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <h2 className="text-2xl font-serif font-bold mb-4">1. Introduction</h2>
            <p className="text-muted-foreground mb-6">
              Welcome to Wanderlust AI. We respect your privacy and are committed to protecting your 
              personal data. This privacy policy will inform you about how we look after your personal 
              data when you visit our website and tell you about your privacy rights.
            </p>

            <h2 className="text-2xl font-serif font-bold mb-4">2. Data We Collect</h2>
            <p className="text-muted-foreground mb-4">
              We may collect, use, store and transfer different kinds of personal data about you:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
              <li><strong>Contact Data</strong> includes email address and telephone numbers.</li>
              <li><strong>Technical Data</strong> includes internet protocol (IP) address, browser type and version.</li>
              <li><strong>Usage Data</strong> includes information about how you use our website and services.</li>
              <li><strong>Travel Data</strong> includes your travel preferences, trip history, and itineraries.</li>
            </ul>

            <h2 className="text-2xl font-serif font-bold mb-4">3. How We Use Your Data</h2>
            <p className="text-muted-foreground mb-4">
              We use your personal data for the following purposes:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>To provide and maintain our service</li>
              <li>To personalize your travel recommendations using AI</li>
              <li>To communicate with you about your account or trips</li>
              <li>To improve our services and develop new features</li>
              <li>To comply with legal obligations</li>
            </ul>

            <h2 className="text-2xl font-serif font-bold mb-4">4. Data Security</h2>
            <p className="text-muted-foreground mb-6">
              We have implemented appropriate security measures to prevent your personal data from 
              being accidentally lost, used, or accessed in an unauthorized way. We use encryption, 
              secure servers, and regular security audits to protect your information.
            </p>

            <h2 className="text-2xl font-serif font-bold mb-4">5. Data Retention</h2>
            <p className="text-muted-foreground mb-6">
              We will only retain your personal data for as long as necessary to fulfill the purposes 
              we collected it for. When you delete your account, we will delete or anonymize your 
              personal data within 30 days.
            </p>

            <h2 className="text-2xl font-serif font-bold mb-4">6. Your Rights</h2>
            <p className="text-muted-foreground mb-4">
              Under certain circumstances, you have rights under data protection laws in relation to your personal data:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Request access to your personal data</li>
              <li>Request correction of your personal data</li>
              <li>Request erasure of your personal data</li>
              <li>Object to processing of your personal data</li>
              <li>Request transfer of your personal data</li>
            </ul>

            <h2 className="text-2xl font-serif font-bold mb-4">7. Cookies</h2>
            <p className="text-muted-foreground mb-6">
              We use cookies and similar tracking technologies to track activity on our service and 
              hold certain information. You can instruct your browser to refuse all cookies or to 
              indicate when a cookie is being sent.
            </p>

            <h2 className="text-2xl font-serif font-bold mb-4">8. Contact Us</h2>
            <p className="text-muted-foreground mb-6">
              If you have any questions about this Privacy Policy, please contact us at 
              privacy@wanderlust.ai or through our contact page.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
