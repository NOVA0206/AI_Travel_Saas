import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { Badge } from "@/components/ui/badge"
import { FileText } from "lucide-react"

export default function TermsPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="pt-32 pb-8 bg-gradient-to-b from-primary/5 to-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              <FileText className="w-3 h-3 mr-1" />
              Legal
            </Badge>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Terms of Service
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
            <h2 className="text-2xl font-serif font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground mb-6">
              By accessing and using Wanderlust AI, you accept and agree to be bound by the terms 
              and provision of this agreement. If you do not agree to abide by these terms, please 
              do not use this service.
            </p>

            <h2 className="text-2xl font-serif font-bold mb-4">2. Description of Service</h2>
            <p className="text-muted-foreground mb-6">
              Wanderlust AI provides an AI-powered travel planning platform that helps users create 
              personalized trip itineraries, find travel deals, and manage their travel plans. The 
              service includes both free and paid subscription tiers.
            </p>

            <h2 className="text-2xl font-serif font-bold mb-4">3. User Accounts</h2>
            <p className="text-muted-foreground mb-4">
              When you create an account with us, you must provide accurate, complete, and current 
              information. You are responsible for:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Maintaining the confidentiality of your account and password</li>
              <li>Restricting access to your computer and account</li>
              <li>All activities that occur under your account</li>
            </ul>

            <h2 className="text-2xl font-serif font-bold mb-4">4. Subscription and Payments</h2>
            <p className="text-muted-foreground mb-6">
              Some parts of the service are billed on a subscription basis. You will be billed in 
              advance on a recurring and periodic basis. Billing cycles are set on a monthly or 
              annual basis. You can cancel your subscription at any time.
            </p>

            <h2 className="text-2xl font-serif font-bold mb-4">5. Intellectual Property</h2>
            <p className="text-muted-foreground mb-6">
              The service and its original content, features, and functionality are and will remain 
              the exclusive property of Wanderlust AI. The service is protected by copyright, 
              trademark, and other laws. Our trademarks may not be used without prior written consent.
            </p>

            <h2 className="text-2xl font-serif font-bold mb-4">6. User Content</h2>
            <p className="text-muted-foreground mb-6">
              You retain ownership of any content you submit, post, or display on or through the 
              service. By submitting content, you grant us a worldwide, non-exclusive, royalty-free 
              license to use, reproduce, and display such content in connection with providing the service.
            </p>

            <h2 className="text-2xl font-serif font-bold mb-4">7. Prohibited Uses</h2>
            <p className="text-muted-foreground mb-4">
              You may not use the service:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
              <li>To violate any international, federal, or state regulations or laws</li>
              <li>To infringe upon or violate our intellectual property rights</li>
              <li>To harass, abuse, insult, or discriminate against others</li>
              <li>To submit false or misleading information</li>
              <li>To upload or transmit viruses or malicious code</li>
            </ul>

            <h2 className="text-2xl font-serif font-bold mb-4">8. Disclaimer</h2>
            <p className="text-muted-foreground mb-6">
              The service is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis. We make no warranties, 
              expressed or implied, regarding the operation of the service or the information, 
              content, or materials included therein.
            </p>

            <h2 className="text-2xl font-serif font-bold mb-4">9. Limitation of Liability</h2>
            <p className="text-muted-foreground mb-6">
              In no event shall Wanderlust AI, its directors, employees, or agents be liable for 
              any indirect, incidental, special, consequential, or punitive damages arising out of 
              your access to or use of the service.
            </p>

            <h2 className="text-2xl font-serif font-bold mb-4">10. Changes to Terms</h2>
            <p className="text-muted-foreground mb-6">
              We reserve the right to modify or replace these terms at any time. If a revision is 
              material, we will provide at least 30 days notice prior to any new terms taking effect.
            </p>

            <h2 className="text-2xl font-serif font-bold mb-4">11. Contact Us</h2>
            <p className="text-muted-foreground mb-6">
              If you have any questions about these Terms, please contact us at legal@wanderlust.ai 
              or through our contact page.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
