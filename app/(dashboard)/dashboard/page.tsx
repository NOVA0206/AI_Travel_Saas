import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Plus, 
  Map, 
  Calendar, 
  DollarSign, 
  Plane,
  ArrowRight,
  MapPin,
  Clock
} from "lucide-react"
import DashboardEmptyState from "@/components/DashboardEmptyState" // Declare the DashboardEmptyState component

export default async function DashboardPage() {
  const supabase = await createClient()
  
  let user = null
  let trips: Array<{
    id: string
    title: string
    destination: string
    status: string
    start_date: string | null
    budget: number | null
  }> | null = null
  let profile: { full_name: string | null } | null = null
  let totalTrips = 0
  let upcomingTrips = 0
  let completedTrips = 0

  try {
    const { data: { user: authUser }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !authUser) {
      // Layout will handle redirect, show empty state
      return <DashboardEmptyState />
    }
    
    user = authUser

    // Fetch user's trips
    const { data: tripsData } = await supabase
      .from("trips")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5)
    
    trips = tripsData

    // Fetch user's profile
    const { data: profileData } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .single()
    
    profile = profileData

    // Get trip statistics
    const { count: total } = await supabase
      .from("trips")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)

    const { count: upcoming } = await supabase
      .from("trips")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .in("status", ["planning", "booked"])

    const { count: completed } = await supabase
      .from("trips")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("status", "completed")

    totalTrips = total || 0
    upcomingTrips = upcoming || 0
    completedTrips = completed || 0
  } catch {
    return <DashboardEmptyState />
  }

  const firstName = profile?.full_name?.split(" ")[0] || "Traveler"

  const statusColors: Record<string, string> = {
    planning: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    booked: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    ongoing: "bg-green-500/10 text-green-600 border-green-500/20",
    completed: "bg-muted text-muted-foreground border-border",
    cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  }

  return (
    <div className="container py-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-foreground">
          Welcome back, {firstName}!
        </h1>
        <p className="text-muted-foreground mt-1">
          Ready to plan your next adventure?
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Map className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalTrips || 0}</p>
                <p className="text-sm text-muted-foreground">Total Trips</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">{upcomingTrips || 0}</p>
                <p className="text-sm text-muted-foreground">Upcoming</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                <Plane className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{completedTrips || 0}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions & Recent Trips */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Trips */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Recent Trips</h2>
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard/trips">
                View all
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>

          {trips && trips.length > 0 ? (
            <div className="space-y-3">
              {trips.map((trip) => (
                <Link key={trip.id} href={`/dashboard/trips/${trip.id}`}>
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-medium truncate">{trip.title}</h3>
                            <Badge
                              variant="outline"
                              className={statusColors[trip.status] || ""}
                            >
                              {trip.status}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {trip.destination}
                            </span>
                            {trip.start_date && (
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {new Date(trip.start_date).toLocaleDateString()}
                              </span>
                            )}
                            {trip.budget && (
                              <span className="flex items-center gap-1">
                                <DollarSign className="w-3 h-3" />
                                {trip.budget.toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>
                        <ArrowRight className="w-5 h-5 text-muted-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                  <Map className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-medium mb-1">No trips yet</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Start planning your first adventure!
                </p>
                <Button asChild>
                  <Link href="/dashboard/trips/new">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Trip
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Card className="hover:shadow-md transition-shadow">
              <Link href="/dashboard/trips/new">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Plus className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Plan New Trip</p>
                    <p className="text-sm text-muted-foreground">
                      Start your next adventure
                    </p>
                  </div>
                </CardContent>
              </Link>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <Link href="/dashboard/saved">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium">Saved Destinations</p>
                    <p className="text-sm text-muted-foreground">
                      View your wishlist
                    </p>
                  </div>
                </CardContent>
              </Link>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <Link href="/dashboard/profile">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium">Travel Preferences</p>
                    <p className="text-sm text-muted-foreground">
                      Update your profile
                    </p>
                  </div>
                </CardContent>
              </Link>
            </Card>
          </div>

          {/* Inspiration Card */}
          <Card className="mt-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg">Need inspiration?</CardTitle>
              <CardDescription>
                Discover trending destinations and travel ideas.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" className="w-full">
                <Link href="/destinations">
                  Explore Destinations
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
