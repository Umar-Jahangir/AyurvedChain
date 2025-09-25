"use client"

import { Leaf } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <Leaf className="w-6 h-6 text-green-600" />
          <span className="font-bold text-lg">AyurChain</span>
        </div>
        <Button 
          variant="outline"
          onClick={() => router.push("/login")}
        >
          Logout
        </Button>
      </div>

      {/* Dashboard Title */}
      <h1 className="text-2xl font-bold mb-6">Manufacturer Dashboard</h1>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Verified Raw Material Inventory */}
        <Card>
          <CardHeader>
            <CardTitle>Verified Raw Material Inventory</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Total Weight</p>
            <p className="text-2xl font-bold">1500 kg</p>
            <p className="text-gray-600 mt-2">Species</p>
            <p className="text-2xl font-bold">12</p>
          </CardContent>
        </Card>

        {/* Production Status */}
        <Card>
          <CardHeader>
            <CardTitle>Production Status</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Batches in Formulation</p>
            <p className="text-2xl font-bold mb-4">3</p>
            <Button 
              className="w-full bg-green-600 hover:bg-green-700"
              onClick={() => router.push("/manufacturer/raw")}
            >
              Start New Formulation
            </Button>
          </CardContent>
        </Card>

        {/* Finished Product Inventory */}
        <Card>
          <CardHeader>
            <CardTitle>Finished Product Inventory</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Total QR-Coded Products</p>
            <p className="text-2xl font-bold mb-4">5000</p>
            <Button 
              className="w-full bg-green-600 hover:bg-green-700"
              onClick={() => router.push("/manufacturer/code")}
            >
              Manage Serial Codes
            </Button>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}
