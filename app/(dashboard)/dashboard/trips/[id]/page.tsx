import React from "react"
import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Users,
  Edit,
  Trash2,
  Plus,
  Plane,
  Hotel,
  Utensils,
  Camera,
  Car,
  MoreHorizontal
} from "lucide-react"
import { TripActions } from "@/components/dashboard/trip-actions"
import { AddItineraryItem } from "@/components/dashboard/add-itinerary-item"

interface TripPageProps {
  params: Promise<{ id: string }>
}

export default async function TripPage({ params }: TripPageProps) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: trip } = await supabase
    .from("trips")
    .select("*")
    .eq("id", id)
    .eq("user_id", user?.id)
    .single()

  if (!trip) {
    notFound()
  }

  const { data: itineraryItems } = await supabase
    .from("itinerary_items")
    .select("*")
    .eq("trip_id", id)
    .order("day_number", { ascending: true })
    .order("start_time", { ascending: true })

  const statusColors: Record<string, string> = {
    planning: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    booked: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    ongoing: "bg-green-500/10 text-green-600 border-green-500/20",
    completed: "bg-muted text-muted-foreground border-border",
    cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  }

  const categoryIcons: Record<string, React.ElementType> = {
    flight: Plane,
    hotel: Hotel,
    restaurant: Utensils,
    activity: Camera,
    transport: Car,
    other: MoreHorizontal,
  }

  const tripDuration = trip.start_date && trip.end_date
    ? Math.ceil((new Date(trip.end_date).getTime() - new Date(trip.start_date).getTime()) / (1000 * 60 * 60 * 24)) + 1
    : null

  // Group itinerary items by day
  const itemsByDay = itineraryItems?.reduce((acc, item) => {
    const day = item.day_number
    if (!acc[day]) acc[day] = []
    acc[day].push(item)
    return acc
  }, {} as Record<number, typeof itineraryItems>) || {}

  return (
    <div className="container py-8 max-w-5xl">
      {/* Back Button */}
      <Button asChild variant="ghost" className="mb-6">
        <Link href="/dashboard/trips">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Trips
        </Link>
      </Button>

      {/* Trip Header */}
      <div className="relative mb-8">
        <div className="h-64 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
          {trip.cover_image && (
            <img
              src={trip.cover_image || "/placeholder.svg"}
              alt={trip.title}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <Badge
                variant="outline"
                className={`${statusColors[trip.status]} mb-3`}
              >
                {trip.status}
              </Badge>
              <h1 className="text-3xl font-serif font-bold text-white mb-2">
                {trip.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-white/80">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {trip.destination}
                  {trip.destination_country && `, ${trip.destination_country}`}
                </span>
                {trip.start_date && (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(trip.start_date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                    {trip.end_date && ` - ${new Date(trip.end_date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}`}
                  </span>
                )}
              </div>
            </div>
            <TripActions tripId={trip.id} />
          </div>
        </div>
      </div>

      {/* Trip Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {tripDuration && (
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-primary">{tripDuration}</p>
              <p className="text-sm text-muted-foreground">Days</p>
            </CardContent>
          </Card>
        )}
        {trip.budget && (
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-primary">
                {trip.currency === "USD" && "$"}
                {trip.currency === "EUR" && "€"}
                {trip.currency === "GBP" && "£"}
                {trip.budget.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Budget</p>
            </CardContent>
          </Card>
        )}
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">{trip.travelers_count || 1}</p>
            <p className="text-sm text-muted-foreground">Travelers</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">{itineraryItems?.length || 0}</p>
            <p className="text-sm text-muted-foreground">Activities</p>
          </CardContent>
        </Card>
      </div>

      {/* Notes */}
      {trip.notes && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-lg">Trip Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground whitespace-pre-wrap">{trip.notes}</p>
          </CardContent>
        </Card>
      )}

      {/* Itinerary */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-serif font-semibold">Itinerary</h2>
          <AddItineraryItem tripId={trip.id} />
        </div>

        {Object.keys(itemsByDay).length > 0 ? (
          <div className="space-y-6">
            {Object.entries(itemsByDay).map(([day, items]) => (
              <Card key={day}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      {day}
                    </span>
                    Day {day}
                    {trip.start_date && (
                      <span className="text-muted-foreground font-normal text-sm">
                        - {new Date(new Date(trip.start_date).getTime() + (parseInt(day) - 1) * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {items?.map((item) => {
                    const CategoryIcon = categoryIcons[item.category || "other"] || MoreHorizontal
                    return (
                      <div
                        key={item.id}
                        className="flex items-start gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center flex-shrink-0">
                          <CategoryIcon className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{item.title}</h4>
                            {item.booking_confirmed && (
                              <Badge variant="secondary" className="text-xs">
                                Confirmed
                              </Badge>
                            )}
                          </div>
                          {item.description && (
                            <p className="text-sm text-muted-foreground mt-1">
                              {item.description}
                            </p>
                          )}
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            {item.start_time && (
                              <span>{item.start_time.slice(0, 5)}</span>
                            )}
                            {item.location && (
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {item.location}
                              </span>
                            )}
                            {item.estimated_cost && (
                              <span className="flex items-center gap-1">
                                <DollarSign className="w-3 h-3" />
                                {item.estimated_cost}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-dashed">
            <CardContent className="py-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                <Calendar className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-medium mb-1">No itinerary items yet</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Start adding activities, flights, and hotels to your trip.
              </p>
              <AddItineraryItem tripId={trip.id} />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
