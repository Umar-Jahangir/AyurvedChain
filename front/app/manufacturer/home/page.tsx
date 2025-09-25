"use client"

import { Leaf, Package, Factory, QrCode, TrendingUp, Users, Award } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-green-600" />
              <span className="text-lg font-bold text-gray-900">AyurChain</span>
            </div>
            <Button 
              variant="outline"
              onClick={() => router.push("/manufacturer/login")}
              className="hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-colors"
            >
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">Manufacturer Dashboard</h1>
                <p className="text-green-100 mb-6">
                  Manage your Ayurvedic product manufacturing and quality control
                </p>
                <div className="flex space-x-4">
                  <Button
                    onClick={() => router.push("/manufacturer/raw")}
                    className="bg-white text-green-600 hover:bg-green-50 font-semibold px-6 py-3 rounded-lg transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Factory className="w-5 h-5 mr-2" />
                    Start New Formulation
                  </Button>
                  <Button
                    onClick={() => router.push("/manufacturer/code")}
                    className="bg-white text-green-600 hover:bg-green-50 font-semibold px-6 py-3 rounded-lg transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <QrCode className="w-5 h-5 mr-2" />
                    Manage QR Codes
                  </Button>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="bg-white/10 backdrop-blur-sm rounded-full p-8">
                  <Factory className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Raw Material Inventory */}
          <Card className="border-0 shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-gray-900">
                <Package className="w-5 h-5 mr-2 text-green-600" />
                Raw Material Inventory
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">Verified Stock</span>
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-1">1,500 kg</p>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>12 Species</span>
                  <span className="text-green-600 font-medium">✓ Verified</span>
                </div>
              </div>
              <div className="pt-2">
                <div className="text-xs text-gray-500 mb-2">Recent additions:</div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Ashwagandha</span>
                    <span className="text-gray-600">500kg</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Turmeric</span>
                    <span className="text-gray-600">300kg</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Neem</span>
                    <span className="text-gray-600">400kg</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Production Status */}
          <Card className="border-0 shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-gray-900">
                <Factory className="w-5 h-5 mr-2 text-green-600" />
                Production Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">Active Formulations</span>
                  <div className="bg-green-100 rounded-full px-2 py-1">
                    <span className="text-xs font-medium text-green-700">3 Active</span>
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-1">3</p>
                <p className="text-sm text-gray-600">Batches in progress</p>
              </div>
              <Button 
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                onClick={() => router.push("/manufacturer/raw")}
              >
                <Factory className="w-4 h-4 mr-2" />
                Start New Formulation
              </Button>
            </CardContent>
          </Card>

          {/* Product Management */}
          <Card className="border-0 shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-gray-900">
                <QrCode className="w-5 h-5 mr-2 text-green-600" />
                Product Management
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">QR-Coded Products</span>
                  <QrCode className="w-4 h-4 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-1">5,000</p>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Ready for market</span>
                  <span className="text-green-600 font-medium">✓ Traceable</span>
                </div>
              </div>
              <Button 
                className="w-full bg-gradient-to-r from-green-600 to-green-600 hover:from-green-700 hover:to-green-700 text-white font-semibold py-3 rounded-lg transform hover:-translate-y-0.5 transition-all duration-200"
                onClick={() => router.push("/manufacturer/code")}
              >
                <QrCode className="w-4 h-4 mr-2" />
                Manage Serial Codes
              </Button>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  )
}