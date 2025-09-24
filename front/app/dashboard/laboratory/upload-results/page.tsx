"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Leaf, Upload, CheckCircle, ArrowLeft, FileText } from "lucide-react"
import Link from "next/link"

export default function UploadResultsPage() {
  const searchParams = useSearchParams()
  const [batchId, setBatchId] = useState(searchParams.get("batch") || "")
  const [moisture, setMoisture] = useState("")
  const [pesticideResidue, setPesticideResidue] = useState("")
  const [dnaBarcodeResult, setDnaBarcodeResult] = useState("")
  const [testPassed, setTestPassed] = useState(true)
  const [certificate, setCertificate] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleCertificateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCertificate(e.target.files[0])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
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
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Test Results Uploaded!</h2>
              <p className="text-muted-foreground mb-4">
                The test results have been successfully recorded and the certificate has been uploaded to the
                blockchain.
              </p>
            </CardContent>
          </Card>
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard allowedRoles={["laboratory"]}>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard/laboratory">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <Leaf className="h-6 w-6 text-primary" />
                <span className="font-semibold">Upload Test Results</span>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Upload Test Results</CardTitle>
              <CardDescription>
                Record quality test results and upload certification documents for batch verification
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Batch Selection */}
                <div className="space-y-2">
                  <Label htmlFor="batchId">Batch ID</Label>
                  <Select value={batchId} onValueChange={setBatchId} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select batch to test" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="BATCH-004">BATCH-004 - Turmeric</SelectItem>
                      <SelectItem value="BATCH-005">BATCH-005 - Neem</SelectItem>
                      <SelectItem value="BATCH-006">BATCH-006 - Brahmi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Test Results */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Test Parameters</h3>

                  {/* Moisture Content */}
                  <div className="space-y-2">
                    <Label htmlFor="moisture">Moisture Content (%)</Label>
                    <Input
                      id="moisture"
                      type="number"
                      step="0.1"
                      value={moisture}
                      onChange={(e) => setMoisture(e.target.value)}
                      placeholder="Enter moisture percentage"
                      required
                    />
                  </div>

                  {/* Pesticide Residue */}
                  <div className="space-y-2">
                    <Label htmlFor="pesticideResidue">Pesticide Residue Analysis</Label>
                    <Select value={pesticideResidue} onValueChange={setPesticideResidue} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select pesticide test result" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="not-detected">Not Detected</SelectItem>
                        <SelectItem value="trace-amounts">Trace Amounts Detected</SelectItem>
                        <SelectItem value="above-limits">Above Acceptable Limits</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* DNA Barcode Result */}
                  <div className="space-y-2">
                    <Label htmlFor="dnaBarcodeResult">DNA Barcode Result</Label>
                    <Input
                      id="dnaBarcodeResult"
                      value={dnaBarcodeResult}
                      onChange={(e) => setDnaBarcodeResult(e.target.value)}
                      placeholder="Enter confirmed species name"
                      required
                    />
                  </div>
                </div>

                {/* Pass/Fail Toggle */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Test Result</h3>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <Label htmlFor="testPassed" className="text-base font-medium">
                        Overall Test Result
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Mark as passed if all parameters meet quality standards
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-sm ${testPassed ? "text-muted-foreground" : "font-medium"}`}>Failed</span>
                      <Switch id="testPassed" checked={testPassed} onCheckedChange={setTestPassed} />
                      <span className={`text-sm ${testPassed ? "font-medium" : "text-muted-foreground"}`}>Passed</span>
                    </div>
                  </div>
                </div>

                {/* Certificate Upload */}
                <div className="space-y-2">
                  <Label htmlFor="certificate">Test Certificate (PDF/Image)</Label>
                  <div className="flex items-center gap-4">
                    <Input
                      id="certificate"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleCertificateUpload}
                      className="flex-1"
                    />
                    <Button type="button" variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Browse
                    </Button>
                  </div>
                  {certificate && (
                    <Alert>
                      <FileText className="h-4 w-4" />
                      <AlertDescription>Certificate selected: {certificate.name}</AlertDescription>
                    </Alert>
                  )}
                </div>

                {/* Quality Standards Alert */}
                <Alert>
                  <Leaf className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Quality Standards:</strong> Ensure all test parameters meet industry standards before
                    marking as passed. Failed tests will trigger quality alerts in the supply chain.
                  </AlertDescription>
                </Alert>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isSubmitting}
                  variant={testPassed ? "default" : "destructive"}
                >
                  {isSubmitting ? "Uploading Results..." : `Submit ${testPassed ? "Passed" : "Failed"} Test Results`}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}
