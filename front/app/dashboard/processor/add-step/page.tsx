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
import { Leaf, Camera, CheckCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AddProcessingStepPage() {
  const [batchId, setBatchId] = useState("")
  const [stepType, setStepType] = useState("")
  const [inputQuantity, setInputQuantity] = useState("")
  const [outputQuantity, setOutputQuantity] = useState("")
  const [notes, setNotes] = useState("")
  const [photo, setPhoto] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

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
      router.push("/dashboard/processor")
    }, 2000)
  }

  if (success) {
    return (
      <AuthGuard allowedRoles={["processor"]}>
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Processing Step Added!</h2>
              <p className="text-muted-foreground mb-4">
                The processing step has been successfully recorded and added to the batch timeline.
              </p>
            </CardContent>
          </Card>
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard allowedRoles={["processor"]}>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard/processor">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <Leaf className="h-6 w-6 text-primary" />
                <span className="font-semibold">Add Processing Step</span>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Add Processing Step</CardTitle>
              <CardDescription>
                Record a new processing step for a batch with input/output quantities and documentation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Batch Selection */}
                <div className="space-y-2">
                  <Label htmlFor="batchId">Select Batch</Label>
                  <Select value={batchId} onValueChange={setBatchId} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose batch to process" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="BATCH-001">BATCH-001 - Ashwagandha (22 kg)</SelectItem>
                      <SelectItem value="BATCH-002">BATCH-002 - Tulsi (15 kg)</SelectItem>
                      <SelectItem value="BATCH-003">BATCH-003 - Amla (26 kg)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Step Type */}
                <div className="space-y-2">
                  <Label htmlFor="stepType">Processing Step Type</Label>
                  <Select value={stepType} onValueChange={setStepType} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select processing step" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="drying">Drying</SelectItem>
                      <SelectItem value="grinding">Grinding</SelectItem>
                      <SelectItem value="storage">Storage</SelectItem>
                      <SelectItem value="packaging">Packaging</SelectItem>
                      <SelectItem value="sorting">Sorting</SelectItem>
                      <SelectItem value="cleaning">Cleaning</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Input and Output Quantities */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="inputQuantity">Input Quantity (kg)</Label>
                    <Input
                      id="inputQuantity"
                      type="number"
                      step="0.1"
                      value={inputQuantity}
                      onChange={(e) => setInputQuantity(e.target.value)}
                      placeholder="Enter input quantity"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="outputQuantity">Output Quantity (kg)</Label>
                    <Input
                      id="outputQuantity"
                      type="number"
                      step="0.1"
                      value={outputQuantity}
                      onChange={(e) => setOutputQuantity(e.target.value)}
                      placeholder="Enter output quantity"
                      required
                    />
                  </div>
                </div>

                {/* Processing Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Processing Notes</Label>
                  <Textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add details about the processing step (temperature, duration, equipment used, etc.)"
                    rows={4}
                  />
                </div>

                {/* Photo Upload */}
                <div className="space-y-2">
                  <Label htmlFor="photo">Processing Photo</Label>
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

                {/* Quality Check */}
                {stepType && (
                  <Alert>
                    <Leaf className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Quality Check:</strong> Ensure {stepType} process meets quality standards before
                      submitting.
                    </AlertDescription>
                  </Alert>
                )}

                {/* Submit Button */}
                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Adding Processing Step..." : "Add Processing Step"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}
