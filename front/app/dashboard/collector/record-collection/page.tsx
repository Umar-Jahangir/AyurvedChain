"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Leaf, MapPin, Camera, CheckCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function RecordCollectionPage() {
  const [collectorId] = useState("COL-001") // Prefilled
  const [species, setSpecies] = useState("")
  const [quantity, setQuantity] = useState("")
  const [unit, setUnit] = useState("")
  const [notes, setNotes] = useState("")
  const [location, setLocation] = useState("")
  const [photo, setPhoto] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleGPSCapture = () => {
    // Simulate GPS capture
    const mockCoordinates = [
      "28.6139° N, 77.2090° E (New Delhi)",
      "19.0760° N, 72.8777° E (Mumbai)",
      "13.0827° N, 80.2707° E (Chennai)",
      "22.5726° N, 88.3639° E (Kolkata)",
    ]
    const randomLocation = mockCoordinates[Math.floor(Math.random() * mockCoordinates.length)]
    setLocation(randomLocation)
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(e.target.files[0])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setSuccess(true)
    setIsSubmitting(false)

    // Redirect after success
    setTimeout(() => {
      router.push("/dashboard/collector")
    }, 2000)
  }

  if (success) {
    return (
      <AuthGuard allowedRoles={["collector"]}>
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Collection Recorded!</h2>
              <p className="text-muted-foreground mb-4">
                Your collection event has been successfully recorded and will be synced to the blockchain.
              </p>
            </CardContent>
          </Card>
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard allowedRoles={["collector"]}>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard/collector">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <Leaf className="h-6 w-6 text-primary" />
                <span className="font-semibold">Record Collection</span>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Record New Collection Event</CardTitle>
              <CardDescription>
                Document your herbal collection with location data and quality photos for blockchain verification
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Collector ID (Prefilled) */}
                <div className="space-y-2">
                  <Label htmlFor="collectorId">Collector ID</Label>
                  <Input id="collectorId" value={collectorId} disabled className="bg-muted" />
                </div>

                {/* GPS Location */}
                <div className="space-y-2">
                  <Label htmlFor="location">GPS Location</Label>
                  <div className="flex gap-2">
                    <Input
                      id="location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Latitude, Longitude"
                      required
                    />
                    <Button type="button" variant="outline" onClick={handleGPSCapture}>
                      <MapPin className="h-4 w-4 mr-2" />
                      Capture GPS
                    </Button>
                  </div>
                  {location && (
                    <Alert>
                      <MapPin className="h-4 w-4" />
                      <AlertDescription>Location captured: {location}</AlertDescription>
                    </Alert>
                  )}
                </div>

                {/* Species */}
                <div className="space-y-2">
                  <Label htmlFor="species">Species</Label>
                  <Select value={species} onValueChange={setSpecies} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select herbal species" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ashwagandha">Ashwagandha</SelectItem>
                      <SelectItem value="tulsi">Tulsi</SelectItem>
                      <SelectItem value="amla">Amla</SelectItem>
                      <SelectItem value="turmeric">Turmeric</SelectItem>
                      <SelectItem value="neem">Neem</SelectItem>
                      <SelectItem value="brahmi">Brahmi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Quantity and Unit */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input
                      id="quantity"
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="Enter quantity"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="unit">Unit</Label>
                    <Select value={unit} onValueChange={setUnit} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select unit" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kg">Kilograms (kg)</SelectItem>
                        <SelectItem value="g">Grams (g)</SelectItem>
                        <SelectItem value="ton">Tons</SelectItem>
                        <SelectItem value="bundles">Bundles</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Collection Notes</Label>
                  <Textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add any relevant notes about the collection (weather, soil conditions, etc.)"
                    rows={3}
                  />
                </div>

                {/* Photo Upload */}
                <div className="space-y-2">
                  <Label htmlFor="photo">Collection Photo</Label>
                  <div className="flex items-center gap-4">
                    <Input id="photo" type="file" accept="image/*" onChange={handlePhotoUpload} className="flex-1" />
                    <Button type="button" variant="outline">
                      <Camera className="h-4 w-4 mr-2" />
                      Camera
                    </Button>
                  </div>
                  {photo && (
                    <Alert>
                      <Camera className="h-4 w-4" />
                      <AlertDescription>Photo selected: {photo.name}</AlertDescription>
                    </Alert>
                  )}
                </div>

                {/* Submit Button */}
                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Recording Collection..." : "Submit Collection Event"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}
