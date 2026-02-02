import { createClient } from "@/lib/supabase/server"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, MapPin, Trash2, Plus } from "lucide-react"
import { SaveDestinationDialog } from "@/components/dashboard/save-destination-dialog"
import { DeleteSavedDestination } from "@/components/dashboard/delete-saved-destination"

export default async function SavedDestinationsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: savedDestinations } = await supabase
    .from("saved_destinations")
    .select("*")
    .eq("user_id", user?.id)
    .order("created_at", { ascending: false })

  const defaultImages = [
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=400&h=300&fit=crop",
  ]

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Saved Destinations</h1>
          <p className="text-muted-foreground mt-1">
            Your dream destinations wishlist
          </p>
        </div>
        <SaveDestinationDialog />
      </div>

      {/* Destinations Grid */}
      {savedDestinations && savedDestinations.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {savedDestinations.map((destination, index) => (
            <Card key={destination.id} className="group overflow-hidden hover:shadow-lg transition-all">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={destination.image_url || defaultImages[index % defaultImages.length]}
                  alt={destination.destination}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-3 right-3">
                  <DeleteSavedDestination destinationId={destination.id} />
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-lg font-semibold text-white">
                    {destination.destination}
                  </h3>
                  {destination.country && (
                    <p className="text-white/80 text-sm flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {destination.country}
                    </p>
                  )}
                </div>
              </div>
              {destination.notes && (
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {destination.notes}
                  </p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="py-16 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <Heart className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No saved destinations yet</h3>
            <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
              Start building your travel wishlist by saving destinations you&apos;d love to visit.
            </p>
            <SaveDestinationDialog />
          </CardContent>
        </Card>
      )}
    </div>
  )
}
