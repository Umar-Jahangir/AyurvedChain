"use client"

import { useState } from "react"
import Link from "next/link"
import { AuthGuard } from "@/components/auth-guard"
import { UserMenu } from "@/components/user-menu"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Leaf, Download, Search, Filter, CheckCircle, XCircle, ArrowLeft } from "lucide-react"



interface Batch {
  id: string
  supplier: string
  material: string
  quantity: string
  status: "Received" | "Testing" | "Awaiting Results"
  assignedDate: string
}

const initialBatches: Batch[] = [
  { id: "BTCH-2023-001", supplier: "Green Herbs Co.", material: "Ashwagandha Root", quantity: "500 kg", status: "Received", assignedDate: "2023-10-26" },
  { id: "BTCH-2023-002", supplier: "Organic Farms Ltd.", material: "Turmeric Rhizome", quantity: "300 kg", status: "Testing", assignedDate: "2023-10-27" },
  { id: "BTCH-2023-003", supplier: "Nature's Bounty", material: "Neem Leaves", quantity: "400 kg", status: "Awaiting Results", assignedDate: "2023-10-28" },
  { id: "BTCH-2023-004", supplier: "Herbal Solutions Inc.", material: "Saffron Threads", quantity: "10 kg", status: "Received", assignedDate: "2023-10-29" },
  { id: "BTCH-2023-005", supplier: "AyurSource", material: "Triphala Powder", quantity: "250 kg", status: "Testing", assignedDate: "2023-10-30" },
]

export default function AssignedBatches() {
  const [activeTab, setActiveTab] = useState<"All" | "Received" | "Testing" | "Awaiting Results">("All")

  const filteredBatches =
    activeTab === "All"
      ? initialBatches
      : initialBatches.filter((b) => b.status === activeTab)

  const statusColor = (status: Batch["status"]) => {
    switch (status) {
      case "Received":
        return "bg-green-100 text-green-700"
      case "Testing":
        return "bg-yellow-100 text-yellow-700"
      case "Awaiting Results":
        return "bg-orange-100 text-orange-700"
    }
  }

  return (
    <AuthGuard allowedRoles={["processor", "laboratory"]}>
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
                    <span className="font-semibold text-xl">Assigned Batches</span>
                </div>
            </div>

            {/* Right Side */}
            <nav className="flex items-center gap-6">
                {['Past-Tests', 'Upload Results', 'Settings', 'Logout'].map((item) => (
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
        <main className="container mx-auto px-4 py-8">
          {/* Page Title + Button */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">Assigned Batches</h2>
              <p className="text-muted-foreground">
                Track and manage your assigned batches through the supply chain.
              </p>
            </div>
            <Button>+ New Batch</Button>
          </div>

          {/* Tabs */}
          <div className="flex gap-6 border-b mb-6">
            {["All", "Received", "Testing", "Awaiting Results"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`pb-2 px-2 text-sm font-medium ${
                  activeTab === tab
                    ? "border-b-2 border-primary text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {tab} {tab === "All" && <span className="ml-1 text-xs text-muted-foreground">({initialBatches.length})</span>}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Batch ID</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Material</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assigned Date</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBatches.map((batch) => (
                  <TableRow key={batch.id}>
                    <TableCell className="font-medium">{batch.id}</TableCell>
                    <TableCell>{batch.supplier}</TableCell>
                    <TableCell>{batch.material}</TableCell>
                    <TableCell>{batch.quantity}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-md text-xs font-medium ${statusColor(batch.status)}`}
                      >
                        {batch.status}
                      </span>
                    </TableCell>
                    <TableCell>{batch.assignedDate}</TableCell>
                    <TableCell>
                      <Link href={`/batches/${batch.id}`} className="text-primary hover:underline">
                        View Details
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
