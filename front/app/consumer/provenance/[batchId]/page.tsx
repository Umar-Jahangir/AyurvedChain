"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Leaf,
  MapPin,
  User,
  Factory,
  FlaskConical,
  Package,
  CheckCircle,
  AlertTriangle,
  Download,
  ArrowLeft,
  Calendar,
  Award,
} from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

interface ProvenanceData {
  batchId: string
  productName: string
  status: "active" | "recalled"
  totalQuantity: number
  unit: string
  createdDate: string
  collector: {
    id: string
    name: string
    location: string
    gpsCoords: string
    collectionDate: string
    species: string
    quantity: number
    photo: string
  }
  processing: Array<{
    id: string
    facility: string
    step: string
    date: string
    inputQuantity: number
    outputQuantity: number
  }>
  labResults: {
    testId: string
    testDate: string
    moisture: number
    pesticideResidue: string
    dnaBarcodeResult: string
    status: "passed" | "failed"
    technician: string
    certificateUrl: string
  }
  manufacturer: {
    name: string
    batchSerial: string
    composition: Array<{
      species: string
      percentage: number
    }>
  }
  sustainability: {
    organic: boolean
    fairTrade: boolean
    geoFenceVerified: boolean
  }
}

export default function ProvenancePage() {
  const params = useParams()
  const batchId = params.batchId as string
  const [provenanceData, setProvenanceData] = useState<ProvenanceData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call to fetch provenance data
    setTimeout(() => {
      const mockData: Record<string, ProvenanceData> = {
        "AYU-ASH-0001": {
          batchId: "AYU-ASH-0001",
          productName: "Ashwagandha Root Powder",
          status: "active",
          totalQuantity: 500,
          unit: "units",
          createdDate: "2024-01-20",
          collector: {
            id: "COL-001",
            name: "Farmer Rajesh Kumar",
            location: "Organic Farm, Rajasthan",
            gpsCoords: "26.9124° N, 75.7873° E",
            collectionDate: "2024-01-15",
            species: "Ashwagandha",
            quantity: 25,
            photo: "/ashwagandha-farm.jpg",
          },
          processing: [
            {
              id: "PROC-001",
              facility: "Green Valley Processing",
              step: "Drying",
              date: "2024-01-16",
              inputQuantity: 25,
              outputQuantity: 23,
            },
            {
              id: "PROC-002",
              facility: "Green Valley Processing",
              step: "Grinding",
              date: "2024-01-17",
              inputQuantity: 23,
              outputQuantity: 22,
            },
          ],
          labResults: {
            testId: "TEST-001",
            testDate: "2024-01-18",
            moisture: 8.5,
            pesticideResidue: "Not Detected",
            dnaBarcodeResult: "Confirmed - Withania somnifera",
            status: "passed",
            technician: "Dr. Smith",
            certificateUrl: "/certificates/TEST-001.pdf",
          },
          manufacturer: {
            name: "Ayurvedic Wellness Co.",
            batchSerial: "AYU-ASH-0001",
            composition: [{ species: "Ashwagandha", percentage: 100 }],
          },
          sustainability: {
            organic: true,
            fairTrade: true,
            geoFenceVerified: true,
          },
        },
        "AYU-TUR-0001": {
          batchId: "AYU-TUR-0001",
          productName: "Turmeric Capsules",
          status: "recalled",
          totalQuantity: 200,
          unit: "units",
          createdDate: "2024-01-18",
          collector: {
            id: "COL-003",
            name: "Farmer Priya Sharma",
            location: "Spice Gardens, Kerala",
            gpsCoords: "10.8505° N, 76.2711° E",
            collectionDate: "2024-01-12",
            species: "Turmeric",
            quantity: 18,
            photo: "/turmeric-farm.jpg",
          },
          processing: [
            {
              id: "PROC-003",
              facility: "Spice Processing Unit",
              step: "Drying",
              date: "2024-01-13",
              inputQuantity: 18,
              outputQuantity: 16,
            },
          ],
          labResults: {
            testId: "TEST-004",
            testDate: "2024-01-15",
            moisture: 11.5,
            pesticideResidue: "Above acceptable limits",
            dnaBarcodeResult: "Confirmed - Curcuma longa",
            status: "failed",
            technician: "Dr. Johnson",
            certificateUrl: "/certificates/TEST-004.pdf",
          },
          manufacturer: {
            name: "Ayurvedic Wellness Co.",
            batchSerial: "AYU-TUR-0001",
            composition: [{ species: "Turmeric", percentage: 100 }],
          },
          sustainability: {
            organic: false,
            fairTrade: true,
            geoFenceVerified: true,
          },
        },
      }

      setProvenanceData(mockData[batchId] || null)
      setLoading(false)
    }, 1000)
  }, [batchId])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Leaf className="h-6 w-6 text-primary" />
            </div>
            <p className="text-muted-foreground">Loading product information...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!provenanceData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="h-6 w-6 text-destructive" />
            </div>
            <h2 className="text-xl font-bold mb-2">Product Not Found</h2>
            <p className="text-muted-foreground mb-4">The batch token "{batchId}" was not found in our system.</p>
            <Link href="/consumer">
              <Button>Try Again</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/consumer" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            <Leaf className="h-6 w-6 text-primary" />
            <span className="font-semibold">Back to Scanner</span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Product Header */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">{provenanceData.productName}</CardTitle>
                <CardDescription className="text-lg">Batch ID: {provenanceData.batchId}</CardDescription>
              </div>
              <div className="text-right">
                <Badge
                  variant={provenanceData.status === "active" ? "secondary" : "destructive"}
                  className="text-lg px-4 py-2"
                >
                  {provenanceData.status === "active" ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Active
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Recalled
                    </>
                  )}
                </Badge>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Recall Alert */}
        {provenanceData.status === "recalled" && (
          <Alert variant="destructive" className="mb-8">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>PRODUCT RECALL NOTICE:</strong> This product has been recalled due to quality concerns. If you
              have this product, please discontinue use immediately and contact the manufacturer for a full refund.
            </AlertDescription>
          </Alert>
        )}

        {/* Supply Chain Journey */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Supply Chain Journey</CardTitle>
            <CardDescription>Complete traceability from farm to your hands</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Collection */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">Collection</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Collector</p>
                      <p className="font-medium">{provenanceData.collector.name}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3" />
                        {provenanceData.collector.location}
                      </p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {provenanceData.collector.collectionDate}
                      </p>
                    </div>
                    <div>
                      <img
                        src={provenanceData.collector.photo || "/placeholder.svg"}
                        alt="Collection site"
                        className="w-full h-32 object-cover rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Processing */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Factory className="h-6 w-6 text-secondary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">Processing</h3>
                  <div className="space-y-2 mt-4">
                    {provenanceData.processing.map((step, index) => (
                      <div key={step.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium">{step.step}</p>
                          <p className="text-sm text-muted-foreground">{step.facility}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{step.date}</p>
                          <p className="text-xs text-muted-foreground">
                            {step.inputQuantity}kg → {step.outputQuantity}kg
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Laboratory Testing */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <FlaskConical className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">Quality Testing</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Moisture Content</span>
                        <span className="font-medium">{provenanceData.labResults.moisture}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Pesticide Residue</span>
                        <span className="font-medium">{provenanceData.labResults.pesticideResidue}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">DNA Verification</span>
                        <span className="font-medium text-xs">{provenanceData.labResults.dnaBarcodeResult}</span>
                      </div>
                    </div>
                    <div>
                      <Badge
                        variant={provenanceData.labResults.status === "passed" ? "secondary" : "destructive"}
                        className="mb-2"
                      >
                        {provenanceData.labResults.status === "passed" ? "Passed" : "Failed"}
                      </Badge>
                      <Button size="sm" variant="outline" className="w-full bg-transparent">
                        <Download className="h-3 w-3 mr-2" />
                        View Certificate
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Manufacturing */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">Final Product</h3>
                  <div className="mt-4">
                    <p className="text-sm text-muted-foreground">Manufactured by</p>
                    <p className="font-medium">{provenanceData.manufacturer.name}</p>
                    <div className="mt-2">
                      <p className="text-sm text-muted-foreground mb-2">Composition</p>
                      {provenanceData.manufacturer.composition.map((ingredient, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm">{ingredient.species}</span>
                          <span className="text-sm font-medium">{ingredient.percentage}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sustainability Badges */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Sustainability Certifications
            </CardTitle>
            <CardDescription>Environmental and ethical standards met by this product</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Badge variant={provenanceData.sustainability.organic ? "secondary" : "outline"} className="px-4 py-2">
                <Leaf className="h-4 w-4 mr-2" />
                {provenanceData.sustainability.organic ? "Organic Certified" : "Not Organic"}
              </Badge>
              <Badge variant={provenanceData.sustainability.fairTrade ? "secondary" : "outline"} className="px-4 py-2">
                <CheckCircle className="h-4 w-4 mr-2" />
                {provenanceData.sustainability.fairTrade ? "Fair Trade" : "Not Fair Trade"}
              </Badge>
              <Badge
                variant={provenanceData.sustainability.geoFenceVerified ? "secondary" : "outline"}
                className="px-4 py-2"
              >
                <MapPin className="h-4 w-4 mr-2" />
                {provenanceData.sustainability.geoFenceVerified ? "Geo-fence Verified" : "Location Not Verified"}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
