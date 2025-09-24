"use client"

import { useState, useEffect } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { UserMenu } from "@/components/user-menu"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Leaf, Plus, Package, AlertTriangle, QrCode, Calendar, Factory } from "lucide-react"
import Link from "next/link"

interface ManufacturerBatch {
  id: string
  productName: string
  batchSerial: string
  totalQuantity: number
  unit: string
  createdDate: string
  status: "issued" | "recalled"
  qrCode: string
  composition: Array<{
    collectionEventId: string
    species: string
    percentage: number
  }>
}

export default function ManufacturerDashboard() {
  const [user, setUser] = useState<{ username: string; role: string } | null>(null)
  const [batches, setBatches] = useState<ManufacturerBatch[]>([
    {
      id: "MFG-001",
      productName: "Ashwagandha Root Powder",
      batchSerial: "AYU-ASH-0001",
      totalQuantity: 500,
      unit: "units",
      createdDate: "2024-01-20",
      status: "issued",
      qrCode: "https://herbalchain.com/verify/AYU-ASH-0001",
      composition: [{ collectionEventId: "CE001", species: "Ashwagandha", percentage: 100 }],
    },
    {
      id: "MFG-002",
      productName: "Herbal Immunity Blend",
      batchSerial: "AYU-IMM-0001",
      totalQuantity: 300,
      unit: "units",
      createdDate: "2024-01-19",
      status: "issued",
      qrCode: "https://herbalchain.com/verify/AYU-IMM-0001",
      composition: [
        { collectionEventId: "CE002", species: "Tulsi", percentage: 40 },
        { collectionEventId: "CE003", species: "Amla", percentage: 35 },
        { collectionEventId: "CE001", species: "Ashwagandha", percentage: 25 },
      ],
    },
    {
      id: "MFG-003",
      productName: "Turmeric Capsules",
      batchSerial: "AYU-TUR-0001",
      totalQuantity: 200,
      unit: "units",
      createdDate: "2024-01-18",
      status: "recalled",
      qrCode: "https://herbalchain.com/verify/AYU-TUR-0001",
      composition: [{ collectionEventId: "CE004", species: "Turmeric", percentage: 100 }],
    },
  ])

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "issued":
        return "secondary"
      case "recalled":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const activeBatches = batches.filter((b) => b.status === "issued")
  const recalledBatches = batches.filter((b) => b.status === "recalled")

  return (
    <AuthGuard allowedRoles={["manufacturer"]}>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Leaf className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold">HerbalChain</span>
              </div>
              <Badge variant="secondary">Manufacturer</Badge>
            </div>
            <div className="flex items-center gap-4">
              <UserMenu />
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 text-balance">Manufacturing Dashboard</h1>
            <p className="text-muted-foreground text-pretty">
              Create final products with complete ingredient traceability and manage batch lifecycle.
            </p>
          </div>

          {/* Recall Alert */}
          {recalledBatches.length > 0 && (
            <Alert className="mb-8" variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription className="flex items-center justify-between">
                <span>
                  <strong>Active Recalls:</strong> {recalledBatches.length} batch(es) have been recalled. Monitor
                  consumer notifications.
                </span>
                <Link href="/dashboard/manufacturer/recall-batch">
                  <Button variant="outline" size="sm">
                    Manage Recalls
                  </Button>
                </Link>
              </AlertDescription>
            </Alert>
          )}

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-primary">{batches.length}</p>
                    <p className="text-sm text-muted-foreground">Total Batches</p>
                  </div>
                  <Package className="h-8 w-8 text-primary/60" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-secondary">{activeBatches.length}</p>
                    <p className="text-sm text-muted-foreground">Active Batches</p>
                  </div>
                  <Factory className="h-8 w-8 text-secondary/60" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-destructive">{recalledBatches.length}</p>
                    <p className="text-sm text-muted-foreground">Recalled Batches</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-destructive/60" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-accent">
                      {batches.reduce((sum, batch) => sum + batch.totalQuantity, 0)}
                    </p>
                    <p className="text-sm text-muted-foreground">Total Units</p>
                  </div>
                  <QrCode className="h-8 w-8 text-accent/60" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Link href="/dashboard/manufacturer/create-batch" className="flex-1">
              <Button size="lg" className="w-full">
                <Plus className="mr-2 h-5 w-5" />
                Create New Batch
              </Button>
            </Link>
            <Link href="/dashboard/manufacturer/recall-batch" className="flex-1">
              <Button variant="outline" size="lg" className="w-full bg-transparent">
                <AlertTriangle className="mr-2 h-5 w-5" />
                Recall Batch
              </Button>
            </Link>
          </div>

          {/* Active Batches */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Active Batches</CardTitle>
              <CardDescription>Currently issued products available in the market</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeBatches.map((batch) => (
                  <div key={batch.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Package className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{batch.productName}</h3>
                        <p className="text-sm text-muted-foreground">
                          {batch.batchSerial} • {batch.totalQuantity} {batch.unit}
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">Created {batch.createdDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={getStatusColor(batch.status)}>{batch.status}</Badge>
                      <Button size="sm" variant="outline">
                        <QrCode className="h-3 w-3 mr-1" />
                        QR Code
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              {activeBatches.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Package className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No active batches</p>
                  <p className="text-sm">Create your first batch to get started</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recalled Batches */}
          {recalledBatches.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  Recalled Batches
                </CardTitle>
                <CardDescription>Products that have been recalled from the market</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recalledBatches.map((batch) => (
                    <div
                      key={batch.id}
                      className="flex items-center justify-between p-4 border rounded-lg bg-destructive/5"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center">
                          <AlertTriangle className="h-6 w-6 text-destructive" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{batch.productName}</h3>
                          <p className="text-sm text-muted-foreground">
                            {batch.batchSerial} • {batch.totalQuantity} {batch.unit}
                          </p>
                          <div className="flex items-center gap-1 mt-1">
                            <Calendar className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">Created {batch.createdDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={getStatusColor(batch.status)}>{batch.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AuthGuard>
  )
}
