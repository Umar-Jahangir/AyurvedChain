"use client"

import { useState, useEffect } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { UserMenu } from "@/components/user-menu"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Leaf, Plus, MapPin, Calendar, Package, Wifi, WifiOff } from "lucide-react"
import Link from "next/link"

interface CollectionEvent {
  id: string
  species: string
  quantity: number
  unit: string
  date: string
  location: string
  status: "synced" | "pending"
}

export default function CollectorDashboard() {
  const [user, setUser] = useState<{ username: string; role: string } | null>(null)
  const [isOnline, setIsOnline] = useState(true)
  const [pendingSubmissions, setPendingSubmissions] = useState(2)
  const [collectionEvents, setCollectionEvents] = useState<CollectionEvent[]>([
    {
      id: "CE001",
      species: "Ashwagandha",
      quantity: 25,
      unit: "kg",
      date: "2024-01-15",
      location: "Farm Plot A-12",
      status: "synced",
    },
    {
      id: "CE002",
      species: "Tulsi",
      quantity: 15,
      unit: "kg",
      date: "2024-01-14",
      location: "Wild Collection Site B-5",
      status: "synced",
    },
    {
      id: "CE003",
      species: "Amla",
      quantity: 30,
      unit: "kg",
      date: "2024-01-13",
      location: "Orchard C-8",
      status: "pending",
    },
    {
      id: "CE004",
      species: "Ashwagandha",
      quantity: 20,
      unit: "kg",
      date: "2024-01-12",
      location: "Farm Plot A-15",
      status: "pending",
    },
  ])

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }

    // Simulate network status changes
    const interval = setInterval(() => {
      setIsOnline(Math.random() > 0.3) // 70% chance of being online
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const handleSync = () => {
    // Simulate syncing pending submissions
    setCollectionEvents((prev) =>
      prev.map((event) => (event.status === "pending" ? { ...event, status: "synced" } : event)),
    )
    setPendingSubmissions(0)
  }

  return (
    <AuthGuard allowedRoles={["collector"]}>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Leaf className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold">HerbalChain</span>
              </div>
              <Badge variant="secondary">Collector</Badge>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {isOnline ? (
                  <Wifi className="h-4 w-4 text-primary" />
                ) : (
                  <WifiOff className="h-4 w-4 text-destructive" />
                )}
                <span className="text-sm text-muted-foreground">{isOnline ? "Online" : "Offline"}</span>
              </div>
              <UserMenu />
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* Offline Sync Banner */}
          {!isOnline && pendingSubmissions > 0 && (
            <Alert className="mb-6">
              <WifiOff className="h-4 w-4" />
              <AlertDescription className="flex items-center justify-between">
                <span>Pending submissions: {pendingSubmissions}. Will auto-sync when connection is restored.</span>
                <Button variant="outline" size="sm" onClick={handleSync}>
                  Retry Sync
                </Button>
              </AlertDescription>
            </Alert>
          )}

          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 text-balance">Welcome back, {user?.username}!</h1>
            <p className="text-muted-foreground text-pretty">
              Record your herbal collections and track your contribution to the supply chain.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-primary">{collectionEvents.length}</p>
                    <p className="text-sm text-muted-foreground">Total Collections</p>
                  </div>
                  <Package className="h-8 w-8 text-primary/60" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-secondary">
                      {collectionEvents.reduce((sum, event) => sum + event.quantity, 0)}
                    </p>
                    <p className="text-sm text-muted-foreground">Total Quantity (kg)</p>
                  </div>
                  <Leaf className="h-8 w-8 text-secondary/60" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-accent">
                      {collectionEvents.filter((e) => e.status === "synced").length}
                    </p>
                    <p className="text-sm text-muted-foreground">Synced Records</p>
                  </div>
                  <Calendar className="h-8 w-8 text-accent/60" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Link href="/dashboard/collector/record-collection" className="flex-1">
              <Button size="lg" className="w-full">
                <Plus className="mr-2 h-5 w-5" />
                Record New Collection
              </Button>
            </Link>
          </div>

          {/* Collection Events */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Collection Events</CardTitle>
              <CardDescription>Your recorded herbal collections and their sync status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {collectionEvents.map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Leaf className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{event.species}</h3>
                        <p className="text-sm text-muted-foreground">
                          {event.quantity} {event.unit} • {event.date}
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">{event.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={event.status === "synced" ? "secondary" : "outline"}>
                        {event.status === "synced" ? "Synced" : "Pending"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}
