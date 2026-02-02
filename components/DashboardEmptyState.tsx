import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

export default function DashboardEmptyState() {
  return (
    <div className="container py-8">
      <Card>
        <CardContent className="py-16 text-center">
          <Loader2 className="w-8 h-8 mx-auto mb-4 animate-spin text-primary" />
          <h3 className="font-medium mb-2">Loading your dashboard...</h3>
          <p className="text-sm text-muted-foreground mb-4">
            If this takes too long, please try logging in again.
          </p>
          <Button asChild variant="outline">
            <Link href="/auth/login">Go to Login</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
