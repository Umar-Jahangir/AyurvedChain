"use client"

import { useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Leaf, Download, Search, Filter, CheckCircle, XCircle, ArrowLeft } from "lucide-react"
import { UserMenu } from "@/components/user-menu"

import Link from "next/link"
interface TestResult {
  id: string
  batchId: string
  species: string
  testDate: string
  moisture: number
  pesticideResidue: string
  dnaBarcodeResult: string
  status: "passed" | "failed"
  certificateUrl: string
  labTechnician: string
}

export default function PastTestsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [tests] = useState<TestResult[]>([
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
    {
      id: "TEST-004",
      batchId: "BATCH-004",
      species: "Turmeric",
      testDate: "2024-01-15",
      moisture: 7.8,
      pesticideResidue: "Not Detected",
      dnaBarcodeResult: "Confirmed - Curcuma longa",
      status: "passed",
      certificateUrl: "/certificates/TEST-004.pdf",
      labTechnician: "Dr. Smith",
    },
    {
      id: "TEST-005",
      batchId: "BATCH-005",
      species: "Neem",
      testDate: "2024-01-14",
      moisture: 11.5,
      pesticideResidue: "Above acceptable limits",
      dnaBarcodeResult: "Confirmed - Azadirachta indica",
      status: "failed",
      certificateUrl: "/certificates/TEST-005.pdf",
      labTechnician: "Dr. Johnson",
    },
  ])

  const filteredTests = tests.filter((test) => {
    const matchesSearch =
      test.batchId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.species.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.labTechnician.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || test.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: string) => {
    return status === "passed" ? (
      <CheckCircle className="h-4 w-4 text-primary" />
    ) : (
      <XCircle className="h-4 w-4 text-destructive" />
    )
  }

  const getStatusColor = (status: string) => {
    return status === "passed" ? "secondary" : "destructive"
  }

  return (
    <AuthGuard allowedRoles={["laboratory"]}>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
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
                    <span className="font-semibold text-xl">Past Tests</span>
                </div>
            </div>

            {/* Right Side */}
            <nav className="flex items-center gap-6">
                {['Assigned Batches', 'Upload Results', 'Settings', 'Logout'].map((item) => (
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

        <div className="container mx-auto px-4 py-8">
          <Card>
            <CardHeader>
              <CardTitle>Test History</CardTitle>
              <CardDescription>Complete record of all quality tests and certifications</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by batch ID, species, or technician..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="passed">Passed</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Results Table */}
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Test ID</TableHead>
                    <TableHead>Batch ID</TableHead>
                    <TableHead>Species</TableHead>
                    <TableHead>Test Date</TableHead>
                    <TableHead>Moisture %</TableHead>
                    <TableHead>Pesticide</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Technician</TableHead>
                    <TableHead>Certificate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTests.map((test) => (
                    <TableRow key={test.id}>
                      <TableCell className="font-medium">{test.id}</TableCell>
                      <TableCell>{test.batchId}</TableCell>
                      <TableCell>{test.species}</TableCell>
                      <TableCell>{test.testDate}</TableCell>
                      <TableCell>{test.moisture}%</TableCell>
                      <TableCell className="max-w-32 truncate" title={test.pesticideResidue}>
                        {test.pesticideResidue}
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(test.status)} className="flex items-center gap-1 w-fit">
                          {getStatusIcon(test.status)}
                          {test.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{test.labTechnician}</TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline">
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {filteredTests.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Search className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No tests found</p>
                  <p className="text-sm">Try adjusting your search or filter criteria</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}



