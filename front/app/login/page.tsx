"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Leaf, AlertCircle ,ArrowLeft } from "lucide-react"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const [userid, setuserid] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Simulate authentication with dummy data
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock role detection based on username
    const roleMap: Record<string, string> = {
      collector1: "collector",
      farmer1: "collector",
      processor1: "processor",
      lab1: "laboratory",
      manufacturer1: "manufacturer",
      admin: "manufacturer",
    }

    const role = roleMap[username.toLowerCase()]

    if (role && password === "password") {
      // Store user data in localStorage for demo purposes
      localStorage.setItem("user", JSON.stringify({ username, role }))

      // Redirect to role-based dashboard
      router.push(`/dashboard/${role}`)
    } else {
      setError(
        "Invalid username or password. Try: collector1/password, processor1/password, lab1/password, or manufacturer1/password",
      )
    }

    setIsLoading(false)
  }

  return (
    <div>
      {/* 🔹 Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            
            {/* Left Section: Back Button */}
            <button
              onClick={() => router.back()}
              className="flex items-center text-gray-600 hover:text-green-600 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-1" />
              Back
            </button>

            {/* Center: Brand */}
            <div className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-green-600" />
              <span className="text-lg font-bold text-gray-900">AyurChain</span>
            </div>

            {/* Right Empty (optional for future buttons) */}
            <div className="w-10" />
          </div>
        </div>
      </header>

    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Leaf className="h-6 w-6 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>Sign in to your HerbalChain account</CardDescription>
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
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="userid">Your ID</Label>
              <Input
                id="userid"
                type="text"
                value={userid}
                onChange={(e) => setuserid(e.target.value)}
                placeholder="Enter your Special ID "
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link href="/signup" className="text-primary hover:underline">
                Sign up
              </Link>
            </p>
          </div>

          <div className="mt-4 p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground text-center">
              Demo accounts: collector1, processor1, lab1, manufacturer1 (password: password)
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
    </div>
  )
}
