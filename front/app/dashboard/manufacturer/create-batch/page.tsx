"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Leaf, QrCode, CheckCircle, ArrowLeft, Plus, Minus } from "lucide-react"
import Link from "next/link"

interface CollectionEvent {
  id: string
  species: string
  quantity: number
  unit: string
  selected: boolean
  percentage: number
}

export default function CreateBatchPage() {
  const [productName, setProductName] = useState("")
  const [totalQuantity, setTotalQuantity] = useState("")
  const [batchSerial, setBatchSerial] = useState("")
  const [qrGenerated, setQrGenerated] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const [collectionEvents, setCollectionEvents] = useState<CollectionEvent[]>([
    { id: "CE001", species: "Ashwagandha", quantity: 22, unit: "kg", selected: false, percentage: 0 },
    { id: "CE002", species: "Tulsi", quantity: 15, unit: "kg", selected: false, percentage: 0 },
    { id: "CE003", species: "Amla", quantity: 26, unit: "kg", selected: false, percentage: 0 },
    { id: "CE004", species: "Turmeric", quantity: 18, unit: "kg", selected: false, percentage: 0 },
    { id: "CE005", species: "Neem", quantity: 12, unit: "kg", selected: false, percentage: 0 },
  ])

  const generateBatchSerial = () => {
    const prefix = "AYU"
    const productCode = productName
      .split(" ")
      .map((word) => word.substring(0, 3).toUpperCase())
      .join("")
      .substring(0, 3)
    const number = String(Math.floor(Math.random() * 9999) + 1).padStart(4, "0")
    setBatchSerial(`${prefix}-${productCode}-${number}`)
  }

  const generateQRCode = () => {
    if (batchSerial) {
      setQrGenerated(true)
    }
  }

  const handleEventSelection = (eventId: string, checked: boolean) => {
    setCollectionEvents((prev) =>
      prev.map((event) =>
        event.id === eventId ? { ...event, selected: checked, percentage: checked ? 25 : 0 } : event,
      ),
    )
  }

  const handlePercentageChange = (eventId: string, percentage: number) => {
    setCollectionEvents((prev) =>
      prev.map((event) =>
        event.id === eventId ? { ...event, percentage: Math.max(0, Math.min(100, percentage)) } : event,
      ),
    )
  }

  const selectedEvents = collectionEvents.filter((event) => event.selected)
  const totalPercentage = selectedEvents.reduce((sum, event) => sum + event.percentage, 0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (totalPercentage !== 100) {
      alert("Total composition percentage must equal 100%")
      return
    }

    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setSuccess(true)
    setIsSubmitting(false)

    // Redirect after success
    setTimeout(() => {
      router.push("/dashboard/manufacturer")
    }, 2000)
  }

  if (success) {
    return (
      <AuthGuard allowedRoles={["manufacturer"]}>
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Batch Created Successfully!</h2>
              <p className="text-muted-foreground mb-4">
                Your product batch has been issued with complete traceability and QR code generation.
              </p>
            </CardContent>
          </Card>
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard allowedRoles={["manufacturer"]}>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard/manufacturer">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <Leaf className="h-6 w-6 text-primary" />
                <span className="font-semibold">Create New Batch</span>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Product Information */}
            <Card>
              <CardHeader>
                <CardTitle>Product Information</CardTitle>
                <CardDescription>Basic details about the final product</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="productName">Product Name</Label>
                  <Input
                    id="productName"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="Enter product name (e.g., Ashwagandha Root Powder)"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="totalQuantity">Total Quantity (units)</Label>
                  <Input
                    id="totalQuantity"
                    type="number"
                    value={totalQuantity}
                    onChange={(e) => setTotalQuantity(e.target.value)}
                    placeholder="Enter total quantity to produce"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="batchSerial">Batch Serial Number</Label>
                  <div className="flex gap-2">
                    <Input
                      id="batchSerial"
                      value={batchSerial}
                      onChange={(e) => setBatchSerial(e.target.value)}
                      placeholder="Auto-generated batch serial"
                      required
                    />
                    <Button type="button" variant="outline" onClick={generateBatchSerial}>
                      Generate
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Composition */}
            <Card>
              <CardHeader>
                <CardTitle>Product Composition</CardTitle>
                <CardDescription>
                  Select collection events and specify their percentage in the final product
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {collectionEvents.map((event) => (
                    <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <Checkbox
                          checked={event.selected}
                          onCheckedChange={(checked) => handleEventSelection(event.id, checked as boolean)}
                        />
                        <div>
                          <h4 className="font-medium">{event.species}</h4>
                          <p className="text-sm text-muted-foreground">
                            {event.id} • Available: {event.quantity} {event.unit}
                          </p>
                        </div>
                      </div>
                      {event.selected && (
                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => handlePercentageChange(event.id, event.percentage - 5)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <Input
                            type="number"
                            value={event.percentage}
                            onChange={(e) => handlePercentageChange(event.id, Number(e.target.value))}
                            className="w-20 text-center"
                            min="0"
                            max="100"
                          />
                          <span className="text-sm text-muted-foreground">%</span>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => handlePercentageChange(event.id, event.percentage + 5)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {selectedEvents.length > 0 && (
                  <Alert className={totalPercentage === 100 ? "" : "border-destructive"}>
                    <Leaf className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Total Composition:</strong> {totalPercentage}%{" "}
                      {totalPercentage !== 100 && <span className="text-destructive">(Must equal 100%)</span>}
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* QR Code Generation */}
            <Card>
              <CardHeader>
                <CardTitle>QR Code Generation</CardTitle>
                <CardDescription>Generate QR code for product traceability</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Product QR Code</h4>
                    <p className="text-sm text-muted-foreground">
                      {qrGenerated
                        ? `QR Code generated for ${batchSerial}`
                        : "Generate QR code to enable consumer verification"}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={generateQRCode}
                    disabled={!batchSerial || qrGenerated}
                  >
                    <QrCode className="h-4 w-4 mr-2" />
                    {qrGenerated ? "Generated" : "Generate QR"}
                  </Button>
                </div>

                {qrGenerated && (
                  <Alert className="mt-4">
                    <QrCode className="h-4 w-4" />
                    <AlertDescription>QR Code URL: https://herbalchain.com/verify/{batchSerial}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={isSubmitting || selectedEvents.length === 0 || totalPercentage !== 100 || !qrGenerated}
            >
              {isSubmitting ? "Creating Batch..." : "Issue Product Batch"}
            </Button>
          </form>
        </div>
      </div>
    </AuthGuard>
  )
}
