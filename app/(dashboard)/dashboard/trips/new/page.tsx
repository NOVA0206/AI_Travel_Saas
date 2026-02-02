"use client"

import React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  ArrowLeft, 
  Loader2, 
  MapPin, 
  Calendar, 
  DollarSign,
  Users,
  Sparkles,
  Palmtree,
  Mountain,
  Building2,
  Compass
} from "lucide-react"

const tripStyles = [
  { value: "beach", label: "Beach & Relaxation", icon: Palmtree },
  { value: "adventure", label: "Adventure", icon: Compass },
  { value: "city", label: "City Break", icon: Building2 },
  { value: "mountain", label: "Mountains & Nature", icon: Mountain },
]

export default function NewTripPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const [formData, setFormData] = useState({
    title: "",
    destination: "",
    destinationCountry: "",
    startDate: "",
    endDate: "",
    budget: "",
    currency: "USD",
    travelersCount: "1",
    tripStyle: "",
    notes: "",
  })

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      setError("You must be logged in to create a trip")
      setIsLoading(false)
      return
    }

    const { data, error } = await supabase
      .from("trips")
      .insert({
        user_id: user.id,
        title: formData.title,
        destination: formData.destination,
        destination_country: formData.destinationCountry || null,
        start_date: formData.startDate || null,
        end_date: formData.endDate || null,
        budget: formData.budget ? parseFloat(formData.budget) : null,
        currency: formData.currency,
        travelers_count: parseInt(formData.travelersCount),
        trip_style: formData.tripStyle || null,
        notes: formData.notes || null,
        status: "planning",
      })
      .select()
      .single()

    if (error) {
      setError(error.message)
      setIsLoading(false)
      return
    }

    router.push(`/dashboard/trips/${data.id}`)
  }

  return (
    <div className="container py-8 max-w-3xl">
      {/* Back Button */}
      <Button asChild variant="ghost" className="mb-6">
        <Link href="/dashboard/trips">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Trips
        </Link>
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl font-serif">Plan a New Trip</CardTitle>
              <CardDescription>
                Tell us about your dream destination and we&apos;ll help you plan it.
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            {error && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                {error}
              </div>
            )}

            {/* Trip Name */}
            <div className="space-y-2">
              <Label htmlFor="title">Trip Name *</Label>
              <Input
                id="title"
                placeholder="e.g., Summer in Paris"
                value={formData.title}
                onChange={(e) => handleChange("title", e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            {/* Destination */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="destination">Destination *</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="destination"
                    placeholder="e.g., Paris"
                    value={formData.destination}
                    onChange={(e) => handleChange("destination", e.target.value)}
                    required
                    disabled={isLoading}
                    className="pl-9"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  placeholder="e.g., France"
                  value={formData.destinationCountry}
                  onChange={(e) => handleChange("destinationCountry", e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Dates */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => handleChange("startDate", e.target.value)}
                    disabled={isLoading}
                    className="pl-9"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => handleChange("endDate", e.target.value)}
                    disabled={isLoading}
                    className="pl-9"
                  />
                </div>
              </div>
            </div>

            {/* Budget & Travelers */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="budget">Budget</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="budget"
                    type="number"
                    placeholder="5000"
                    value={formData.budget}
                    onChange={(e) => handleChange("budget", e.target.value)}
                    disabled={isLoading}
                    className="pl-9"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Select
                  value={formData.currency}
                  onValueChange={(value) => handleChange("currency", value)}
                  disabled={isLoading}
                >
                  <SelectTrigger id="currency">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="EUR">EUR (&euro;)</SelectItem>
                    <SelectItem value="GBP">GBP (&pound;)</SelectItem>
                    <SelectItem value="JPY">JPY (&yen;)</SelectItem>
                    <SelectItem value="INR">INR (&rupee;)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="travelers">Travelers</Label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="travelers"
                    type="number"
                    min="1"
                    value={formData.travelersCount}
                    onChange={(e) => handleChange("travelersCount", e.target.value)}
                    disabled={isLoading}
                    className="pl-9"
                  />
                </div>
              </div>
            </div>

            {/* Trip Style */}
            <div className="space-y-3">
              <Label>Trip Style</Label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {tripStyles.map((style) => {
                  const Icon = style.icon
                  const isSelected = formData.tripStyle === style.value
                  return (
                    <button
                      key={style.value}
                      type="button"
                      onClick={() => handleChange("tripStyle", style.value)}
                      disabled={isLoading}
                      className={`p-4 rounded-xl border-2 text-center transition-all ${
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <Icon className={`w-6 h-6 mx-auto mb-2 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                      <span className={`text-sm font-medium ${isSelected ? "text-primary" : "text-foreground"}`}>
                        {style.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea
                id="notes"
                placeholder="Any specific preferences, must-see attractions, dietary restrictions..."
                value={formData.notes}
                onChange={(e) => handleChange("notes", e.target.value)}
                disabled={isLoading}
                rows={4}
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={isLoading}
                className="flex-1 sm:flex-none"
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading} className="flex-1">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Create Trip
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </form>
      </Card>
    </div>
  )
}
