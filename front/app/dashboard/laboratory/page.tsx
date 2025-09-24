"use client"

import { useState, useEffect } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { UserMenu } from "@/components/user-menu"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Leaf, Plus, FileText, CheckCircle, XCircle, Clock, Download } from "lucide-react"
import Link from "next/link"

interface TestResult {
  id: string
  batchId: string
  species: string
  testDate: string
  moisture: number
  pesticideResidue: string
  dnaBarcodeResult: string
  status: "passed" | "failed" | "pending"
  certificateUrl?: string
  labTechnician: string
}

export default function LaboratoryDashboard() {
  const [user, setUser] = useState<{ username: string; role: string } | null>(null)
  const [pendingTests, setPendingTests] = useState<TestResult[]>([
    {
      id: "TEST-004",
      batchId: "BATCH-004",
      species: "Turmeric",
      testDate: "",
      moisture: 0,
      pesticideResidue: "",
      dnaBarcodeResult: "",
      status: "pending",
      labTechnician: "",
    },
    {
      id: "TEST-005",
      batchId: "BATCH-005",
      species: "Neem",
      testDate: "",
      moisture: 0,
      pesticideResidue: "",
      dnaBarcodeResult: "",
      status: "pending",
      labTechnician: "",
    },
  ])

  const [completedTests, setCompletedTests] = useState<TestResult[]>([
    {
      id: "TEST-001",
      batchId: "BATCH-001",
      species: "Ashwagandha",
      testDate: "2024-01-18",
      moisture: 8.5,
      pesticideResidue: "Not Detected",
      dnaBarcodeResult: "Confirmed - Withania somnifera",
      status: "passed",
      certificateUrl: "/certificates/TEST-001.pdf",
      labTechnician: "Dr. Smith",
    },
    {
      id: "TEST-002",
      batchId: "BATCH-002",
      species: "Tulsi",
      testDate: "2024-01-17",
      moisture: 12.3,
      pesticideResidue: "Trace amounts detected",
      dnaBarcodeResult: "Confirmed - Ocimum tenuiflorum",
      status: "failed",
      certificateUrl: "/certificates/TEST-002.pdf",
      labTechnician: "Dr. Johnson",
    },
    {
      id: "TEST-003",
      batchId: "BATCH-003",
      species: "Amla",
      testDate: "2024-01-16",
      moisture: 9.2,
      pesticideResidue: "Not Detected",
      dnaBarcodeResult: "Confirmed - Phyllanthus emblica",
      status: "passed",
      certificateUrl: "/certificates/TEST-003.pdf",
      labTechnician: "Dr. Patel",
    },
  ])

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "passed":
        return <CheckCircle className="h-4 w-4 text-primary" />
      case "failed":
        return <XCircle className="h-4 w-4 text-destructive" />
      case "pending":
        return <Clock className="h-4 w-4 text-muted-foreground" />
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "passed":
        return "secondary"
      case "failed":
        return "destructive"
      case "pending":
        return "outline"
      default:
        return "outline"
    }
  }

  const navItems = [
    { label: "Past-Tests", path: "/dashboard/laboratory/past-tests" },
    { label: "Assigned Batches", path: "/dashboard/laboratory/assigned-batches" },
    { label: "Upload Results", path: "/dashboard/laboratory/upload-results" },
    { label: "Settings", path: "/settings" },
    { label: "Logout", path: "/logout" },
  ];
  return (
    <AuthGuard allowedRoles={["laboratory"]}>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
           {/* Header */}
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">

    <div className="w-full border-b">
  {/* Top Section */}
  <div className="container mx-auto px-4 py-4 flex items-center justify-between">
    {/* Logo + Badge */}
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <Leaf className="h-8 w-8 text-primary" />
        <span className="text-xl font-bold">HerbalChain</span>
      </div>
      <Badge variant="secondary">Laboratory</Badge>
    </div>

    {/* User Menu */}
    <div className="flex items-center gap-4">
      <UserMenu />
    </div>
  </div>

  {/* Bottom Navigation */}
  <div className="container mx-auto px-4 py-3 flex items-center justify-between">
<nav className="flex items-center gap-6">
  {navItems.map(({ label, path }) => (
    <Link
      key={label}
      href={path}
      className="group relative text-sm font-medium text-muted-foreground transition-colors hover:text-primary "
    >
      <span
        className="absolute -left-3 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-green-500 
                   opacity-0 transition-opacity group-hover:opacity-100"
      ></span>
      {label}
    </Link>
  ))}
</nav>
  </div>
</div>

    </header>

        <div className="container mx-auto px-4 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 text-balance">Laboratory Dashboard</h1>
            <p className="text-muted-foreground text-pretty">
              Conduct quality tests and verify herbal authenticity for supply chain integrity.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-primary">{completedTests.length + pendingTests.length}</p>
                    <p className="text-sm text-muted-foreground">Total Tests</p>
                  </div>
                  <FileText className="h-8 w-8 text-primary/60" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-secondary">{pendingTests.length}</p>
                    <p className="text-sm text-muted-foreground">Pending Tests</p>
                  </div>
                  <Clock className="h-8 w-8 text-secondary/60" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-accent">
                      {completedTests.filter((t) => t.status === "passed").length}
                    </p>
                    <p className="text-sm text-muted-foreground">Passed Tests</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-accent/60" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-destructive">
                      {completedTests.filter((t) => t.status === "failed").length}
                    </p>
                    <p className="text-sm text-muted-foreground">Failed Tests</p>
                  </div>
                  <XCircle className="h-8 w-8 text-destructive/60" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Link href="/dashboard/laboratory/upload-results" className="flex-1">
              <Button size="lg" className="w-full">
                <Plus className="mr-2 h-5 w-5" />
                Upload Test Results
              </Button>
            </Link>
            <Link href="/dashboard/laboratory/past-tests" className="flex-1">
              <Button variant="outline" size="lg" className="w-full bg-transparent">
                <FileText className="mr-2 h-5 w-5" />
                View Past Tests
              </Button>
            </Link>
          </div>

          {/* Pending Tests */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Batches Awaiting Tests</CardTitle>
              <CardDescription>Herbal batches that require quality testing and verification</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Batch ID</TableHead>
                    <TableHead>Species</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingTests.map((test) => (
                    <TableRow key={test.id}>
                      <TableCell className="font-medium">{test.batchId}</TableCell>
                      <TableCell>{test.species}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(test.status)} className="flex items-center gap-1 w-fit">
                          {getStatusIcon(test.status)}
                          {test.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Link href={`/dashboard/laboratory/upload-results?batch=${test.batchId}`}>
                          <Button size="sm">Start Testing</Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {pendingTests.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No pending tests</p>
                  <p className="text-sm">All batches have been tested</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Test Results */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Test Results</CardTitle>
              <CardDescription>Latest completed quality tests and certifications</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Batch ID</TableHead>
                    <TableHead>Species</TableHead>
                    <TableHead>Test Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Technician</TableHead>
                    <TableHead>Certificate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {completedTests.slice(0, 5).map((test) => (
                    <TableRow key={test.id}>
                      <TableCell className="font-medium">{test.batchId}</TableCell>
                      <TableCell>{test.species}</TableCell>
                      <TableCell>{test.testDate}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(test.status)} className="flex items-center gap-1 w-fit">
                          {getStatusIcon(test.status)}
                          {test.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{test.labTechnician}</TableCell>
                      <TableCell>
                        {test.certificateUrl && (
                          <Button size="sm" variant="outline">
                            <Download className="h-3 w-3 mr-1" />
                            Download
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}
