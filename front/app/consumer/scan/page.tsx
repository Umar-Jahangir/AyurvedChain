"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Leaf, QrCode, Search, Camera } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function ConsumerPortal() {
  const [batchToken, setBatchToken] = useState("")
  const [isScanning, setIsScanning] = useState(false)
  const router = useRouter()

  const handleQRScan = () => {
    setIsScanning(true)
    // Simulate QR code scanning
    setTimeout(() => {
      const mockBatchTokens = ["AYU-ASH-0001", "AYU-IMM-0001", "AYU-TUR-0001"]
      const randomToken = mockBatchTokens[Math.floor(Math.random() * mockBatchTokens.length)]
      setBatchToken(randomToken)
      setIsScanning(false)
      // ✅ redirect to afterScan with token
      router.push(`/consumer/afterScan?token=${randomToken}`)
    }, 2000)
  }

  const handleVerify = () => {
    if (batchToken) {
      // ✅ redirect to afterScan with token
      router.push(`/consumer/afterScan?token=${batchToken}`)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">AyurChain</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          {/* Hero Section */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">Verify Your Herbal Product</h1>
            <p className="text-xl text-muted-foreground">
              Scan the QR code on your product or enter the batch token to see its complete journey from farm to shelf.
            </p>
          </div>

          {/* QR Scanner Card */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2">
                <QrCode className="h-6 w-6" />
                QR Code Scanner
              </CardTitle>
              <CardDescription>Use your camera to scan the QR code on your herbal product</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center gap-4">
                <div className="w-48 h-48 border-2 border-dashed border-muted-foreground/30 rounded-lg flex items-center justify-center bg-muted/20">
                  {isScanning ? (
                    <div className="text-center">
                      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Scanning QR Code...</p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Camera className="h-12 w-12 text-muted-foreground/50 mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Camera preview</p>
                    </div>
                  )}
                </div>
                <Button onClick={handleQRScan} disabled={isScanning} size="lg">
                  <QrCode className="mr-2 h-5 w-5" />
                  {isScanning ? "Scanning..." : "Start QR Scanner"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Manual Input Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2">
                <Search className="h-6 w-6" />
                Manual Verification
              </CardTitle>
              <CardDescription>Enter the batch token manually if you can't scan the QR code</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="batchToken">Batch Token</Label>
                  <Input
                    id="batchToken"
                    value={batchToken}
                    onChange={(e) => setBatchToken(e.target.value)}
                    placeholder="Enter batch token (e.g., AYU-ASH-0001)"
                    className="text-center text-lg"
                  />
                </div>
                <Button onClick={handleVerify} disabled={!batchToken} size="lg" className="w-full">
                  <Search className="mr-2 h-5 w-5" />
                  Verify Product
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Demo Tokens */}
          <div className="mt-8 p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">Try these demo batch tokens:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {["AYU-ASH-0001", "AYU-IMM-0001", "AYU-TUR-0001"].map((token) => (
                <Button
                  key={token}
                  variant="outline"
                  size="sm"
                  onClick={() => setBatchToken(token)}
                  className="text-xs"
                >
                  {token}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
