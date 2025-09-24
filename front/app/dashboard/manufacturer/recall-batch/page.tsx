"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Leaf, AlertTriangle, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function RecallBatchPage() {
  const [batchId, setBatchId] = useState("")
  const [recallReason, setRecallReason] = useState("")
  const [recallNotes, setRecallNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setShowConfirmation(true)
  }

  const confirmRecall = async () => {
    setIsSubmitting(true)

    // Simulate recall process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setSuccess(true)
    setIsSubmitting(false)

    // Redirect after success
    setTimeout(() => {
      router.push("/dashboard/manufacturer")
    }, 3000)
  }

  if (success) {
    return (
      <AuthGuard allowedRoles={["manufacturer"]}>
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="h-8 w-8 text-destructive" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Batch Recalled Successfully</h2>
              <p className="text-muted-foreground mb-4">
                The batch has been marked as recalled. Consumer notifications have been triggered and QR code scans will
                show recall status.
              </p>
            </CardContent>
          </Card>
        </div>
      </AuthGuard>
    )
  }

  if (showConfirmation) {
    return (
      <AuthGuard allowedRoles={["manufacturer"]}>
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="h-8 w-8 text-destructive" />
              </div>
              <CardTitle className="text-destructive">Confirm Batch Recall</CardTitle>
              <CardDescription>This action cannot be undone and will immediately notify consumers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Warning:</strong> Recalling batch {batchId} will:
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Mark all QR codes as recalled</li>
                    <li>Send notifications to supply chain partners</li>
                    <li>Alert consumers who scan the product</li>
                    <li>Create permanent recall record</li>
                  </ul>
                </AlertDescription>
              </Alert>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setShowConfirmation(false)} className="flex-1">
                  Cancel
                </Button>
                <Button variant="destructive" onClick={confirmRecall} disabled={isSubmitting} className="flex-1">
                  {isSubmitting ? "Processing..." : "Confirm Recall"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard allowedRoles={["manufacturer"]}>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard/manufacturer">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <Leaf className="h-6 w-6 text-primary" />
                <span className="font-semibold">Recall Batch</span>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                Recall Product Batch
              </CardTitle>
              <CardDescription>
                Initiate a product recall to remove batches from the market and notify consumers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Batch Selection */}
                <div className="space-y-2">
                  <Label htmlFor="batchId">Batch to Recall</Label>
                  <Select value={batchId} onValueChange={setBatchId} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select batch to recall" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="AYU-ASH-0001">AYU-ASH-0001 - Ashwagandha Root Powder</SelectItem>
                      <SelectItem value="AYU-IMM-0001">AYU-IMM-0001 - Herbal Immunity Blend</SelectItem>
                      <SelectItem value="AYU-TUR-0002">AYU-TUR-0002 - Turmeric Capsules</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Recall Reason */}
                <div className="space-y-2">
                  <Label htmlFor="recallReason">Recall Reason</Label>
                  <Select value={recallReason} onValueChange={setRecallReason} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select reason for recall" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="quality-issue">Quality Issue</SelectItem>
                      <SelectItem value="contamination">Contamination Detected</SelectItem>
                      <SelectItem value="labeling-error">Labeling Error</SelectItem>
                      <SelectItem value="safety-concern">Safety Concern</SelectItem>
                      <SelectItem value="regulatory-requirement">Regulatory Requirement</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Recall Notes */}
                <div className="space-y-2">
                  <Label htmlFor="recallNotes">Detailed Explanation</Label>
                  <Textarea
                    id="recallNotes"
                    value={recallNotes}
                    onChange={(e) => setRecallNotes(e.target.value)}
                    placeholder="Provide detailed information about the recall reason, affected products, and any consumer instructions..."
                    rows={4}
                    required
                  />
                </div>

                {/* Warning Alert */}
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Important:</strong> Product recalls are permanent and will immediately notify all
                    stakeholders in the supply chain. Consumers scanning QR codes will see recall warnings.
                  </AlertDescription>
                </Alert>

                {/* Submit Button */}
                <Button type="submit" variant="destructive" className="w-full" size="lg">
                  <AlertTriangle className="mr-2 h-5 w-5" />
                  Initiate Batch Recall
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}
