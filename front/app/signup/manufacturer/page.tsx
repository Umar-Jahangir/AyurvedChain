"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Leaf, CheckCircle, AlertCircle } from "lucide-react"

export default function ManufacturerSignupPage() {
  const [manufacturerName, setManufacturerName] = useState("")
  const [manufacturerId, setManufacturerId] = useState("")
  const [licenseNumber, setLicenseNumber] = useState("")
  const [address, setAddress] = useState("")
  const [contactName, setContactName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    if (!phone) {
      setError("Phone number is required.")
      setLoading(false)
      return
    }
    await new Promise((r) => setTimeout(r, 1000))
    setSuccess(true)
    setLoading(false)
    setTimeout(() => router.push("/login"), 1500)
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Manufacturer Account Created</h2>
            <p className="text-muted-foreground">Redirecting to login...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Leaf className="h-6 w-6 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl">Manufacturer Signup</CardTitle>
          <CardDescription>Register your manufacturing unit</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="space-y-2">
              <Label htmlFor="manufacturerName">Manufacturer name</Label>
              <Input id="manufacturerName" placeholder="e.g., AyurLife Naturals" value={manufacturerName} onChange={(e) => setManufacturerName(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="manufacturerId">Manufacturer ID</Label>
              <Input id="manufacturerId" placeholder="e.g., MFG-2207" value={manufacturerId} onChange={(e) => setManufacturerId(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="licenseNumber">License/Certification number (AYUSH/FSSAI)</Label>
              <Input id="licenseNumber" placeholder="e.g., FSSAI-1122334455" value={licenseNumber} onChange={(e) => setLicenseNumber(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address (factory/packaging unit)</Label>
              <Input id="address" placeholder="e.g., 12 Industrial Estate, Indore" value={address} onChange={(e) => setAddress(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactName">Contact person name</Label>
              <Input id="contactName" placeholder="e.g., Aman Gupta" value={contactName} onChange={(e) => setContactName(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email (optional)</Label>
              <Input id="email" type="email" placeholder="e.g., qa@manufacturer.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" type="tel" placeholder="e.g., +91 98765 43210" required value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Creating..." : "Create Manufacturer Account"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
