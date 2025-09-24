"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, CheckCircle, FileText, Leaf, ArrowLeft } from "lucide-react"
import { UserMenu } from "@/components/user-menu"
import { Badge } from "@/components/ui/badge"


import Link from "next/link"

export default function EnterLabResultsPage() {
  const router = useRouter()

  // Form states
  const [batchId, setBatchId] = useState("")
  const [material, setMaterial] = useState("")
  const [labName, setLabName] = useState("")
  const [testDate, setTestDate] = useState("")

  const [moisture, setMoisture] = useState("")
  const [pesticideResidue, setPesticideResidue] = useState("")
  const [status, setStatus] = useState<"pass" | "fail">("pass")

  const [lead, setLead] = useState("")
  const [arsenic, setArsenic] = useState("")
  const [cadmium, setCadmium] = useState("")
  const [mercury, setMercury] = useState("")
  const [overallStatus, setOverallStatus] = useState<"pass" | "fail">("pass")

  const [dnaBarcodeResult, setDnaBarcodeResult] = useState("")
  const [dnaStatus, setDnaStatus] = useState<"pass" | "fail">("pass")
  const [certificate, setCertificate] = useState<File | null>(null)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleCertificateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCertificate(e.target.files[0])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setSuccess(true)
    setIsSubmitting(false)

    // Redirect after success
    setTimeout(() => {
      router.push("/dashboard/laboratory")
    }, 2000)
  }

  if (success) {
    return (
      <AuthGuard allowedRoles={["laboratory"]}>
        <div className="min-h-screen flex items-center justify-center bg-muted p-6">
          <Card className="w-full max-w-md text-center">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Lab Results Submitted!</h2>
              <p className="text-muted-foreground">
                The results were successfully recorded and the certificate hash was stored on blockchain.
              </p>
            </CardContent>
          </Card>
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard allowedRoles={["laboratory"]}>
      <div className="min-h-screen bg-background">
    {/* Header */}
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <Leaf className="h-8 w-8 text-primary" />
                    <span className="text-xl font-bold">HerbalChain</span>
                </div>
                <Badge variant="secondary">Laboratory</Badge>
            </div>
            <div className="flex items-center gap-4">
                <UserMenu />
            </div>
        </div>
    </header>

    <header className="border-b bg-background">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
            
            {/* Left Side */}
            <div className="flex items-center gap-4">
                <Link href="/dashboard">
                    <Button variant="ghost" size="sm">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to Dashboard
                    </Button>
                </Link>
                <div className="h-6 w-px bg-border"></div>
                <div className="flex items-center gap-2">
                    <Leaf className="h-7 w-7 text-primary" /> 
                    <span className="font-semibold text-xl">Upload Results</span>
                </div>
            </div>

            {/* Right Side */}
            <nav className="flex items-center gap-6">
                {['Past-Tests', 'Assigned Batches', 'Settings', 'Logout'].map((item) => (
                    <Link
                        key={item}
                        href="#"
                        className="group relative text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                    >
                        {/* The "Green Light" Indicator */}
                        <span 
                            className="absolute -left-3 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-green-500 
                                       opacity-0 transition-opacity group-hover:opacity-100"
                        ></span>
                        {item}
                    </Link>
                ))}
            </nav>

        </div>
    </header>
        <div className="container mx-auto px-4 py-8 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Enter Lab Results</CardTitle>
              <CardDescription>Fill in test parameters and upload lab certificate.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Batch Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Batch ID</Label>
                    <Input value={batchId} onChange={(e) => setBatchId(e.target.value)} placeholder="e.g. BTCH-2024-001" required />
                  </div>
                  <div>
                    <Label>Material</Label>
                    <Input value={material} onChange={(e) => setMaterial(e.target.value)} placeholder="e.g. Ashwagandha Root Powder" required />
                  </div>
                  <div>
                    <Label>Lab Name</Label>
                    <Input value={labName} onChange={(e) => setLabName(e.target.value)} placeholder="e.g. Ayurveda Labs Inc." required />
                  </div>
                  <div>
                    <Label>Test Date</Label>
                    <Input type="date" value={testDate} onChange={(e) => setTestDate(e.target.value)} required />
                  </div>
                </div>

                {/* Test Results */}
                <h3 className="text-lg font-semibold">Test Results</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Moisture %</Label>
                    <Input type="number" step="0.1" value={moisture} onChange={(e) => setMoisture(e.target.value)} placeholder="e.g. 5.4" />
                  </div>
                  <div>
                    <Label>Pesticide Residue (PPM)</Label>
                    <Input type="number" step="0.001" value={pesticideResidue} onChange={(e) => setPesticideResidue(e.target.value)} placeholder="e.g. 0.02" />
                  </div>
                  <div>
                    <Label>Status</Label>
                    <div className="flex gap-4 mt-2">
                      <label className="flex items-center gap-2">
                        <input type="radio" checked={status === "pass"} onChange={() => setStatus("pass")} /> Pass
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="radio" checked={status === "fail"} onChange={() => setStatus("fail")} /> Fail
                      </label>
                    </div>
                  </div>
                </div>

                {/* Heavy Metals */}
                <h3 className="text-lg font-semibold">Heavy Metals</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <Label>Lead (PPM)</Label>
                    <Input value={lead} onChange={(e) => setLead(e.target.value)} placeholder="e.g. 0.005" />
                  </div>
                  <div>
                    <Label>Arsenic (PPM)</Label>
                    <Input value={arsenic} onChange={(e) => setArsenic(e.target.value)} placeholder="e.g. 0.002" />
                  </div>
                  <div>
                    <Label>Cadmium (PPM)</Label>
                    <Input value={cadmium} onChange={(e) => setCadmium(e.target.value)} placeholder="e.g. 0.001" />
                  </div>
                  <div>
                    <Label>Mercury (PPM)</Label>
                    <Input value={mercury} onChange={(e) => setMercury(e.target.value)} placeholder="e.g. 0.001" />
                  </div>
                </div>
                <div>
                  <Label>Overall Status</Label>
                  <div className="flex gap-4 mt-2">
                    <label className="flex items-center gap-2">
                      <input type="radio" checked={overallStatus === "pass"} onChange={() => setOverallStatus("pass")} /> Pass
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" checked={overallStatus === "fail"} onChange={() => setOverallStatus("fail")} /> Fail
                    </label>
                  </div>
                </div>

                {/* DNA Barcode Test */}
                <h3 className="text-lg font-semibold">DNA Barcode Test</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>DNA Barcode Result</Label>
                    <Input value={dnaBarcodeResult} onChange={(e) => setDnaBarcodeResult(e.target.value)} placeholder="e.g. MATCH-99.8%" />
                  </div>
                  <div>
                    <Label>Status</Label>
                    <div className="flex gap-4 mt-2">
                      <label className="flex items-center gap-2">
                        <input type="radio" checked={dnaStatus === "pass"} onChange={() => setDnaStatus("pass")} /> Pass
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="radio" checked={dnaStatus === "fail"} onChange={() => setDnaStatus("fail")} /> Fail
                      </label>
                    </div>
                  </div>
                </div>

                {/* Certificate Upload */}
                <div>
                  <Label>Lab Certificate (PDF)</Label>
                  <div className="mt-2 flex items-center gap-4 border border-dashed rounded-lg p-4">
                    <Input type="file" accept=".pdf" onChange={handleCertificateUpload} className="flex-1" />
                    <Upload className="h-5 w-5 text-muted-foreground" />
                  </div>
                  {certificate && (
                    <Alert className="mt-2">
                      <FileText className="h-4 w-4" />
                      <AlertDescription>Selected: {certificate.name}</AlertDescription>
                    </Alert>
                  )}
                </div>

                {/* Submit Button */}
                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Results to Blockchain"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}
