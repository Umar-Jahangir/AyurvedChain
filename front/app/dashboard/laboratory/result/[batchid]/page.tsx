"use client"
import Link from "next/link"
import { ArrowLeft, Leaf } from "lucide-react"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function BatchDetailPage() {
  const navItems = [
    { label: "Past-Tests", path: "/dashboard/laboratory/past-tests" },
    { label: "Assigned Batches", path: "/dashboard/laboratory/assigned-batches" },
    { label: "Upload-Results", path: "/dashboard/laboratory/upload-results" },
    { label: "Settings", path: "/settings" },
    { label: "Logout", path: "/logout" },
  ];

  // Mock Metadata
  const metadata = [
    { label: "Batch ID", value: "20230815-001" },
    { label: "Product", value: "Turmeric Powder" },
    { label: "Quantity", value: "500 kg" },
    { label: "Harvest Date", value: "2023-07-15" },
    { label: "Processing Date", value: "2023-07-20" },
    { label: "QR Status", value: "Active", highlight: true },
  ]

  // Mock Provenance Trail
  const provenanceTrail = [
    {
      step: "Harvest",
      actor: "Ramesh Patil",
      timestamp: "2023-07-15 08:00",
      details: "Harvested 500 kg of turmeric",
    },
    {
      step: "Processing",
      actor: "Ayurvedic Processing Unit",
      timestamp: "2023-07-20 14:00",
      details: "Processed turmeric into powder",
    },
    {
      step: "Quality Check",
      actor: "Dr. Priya Sharma",
      timestamp: "2023-07-25 09:00",
      details: "Quality check passed",
    },
    {
      step: "Packaging",
      actor: "Packaging Unit",
      timestamp: "2023-07-28 10:00",
      details: "Packaged into 50 kg units",
    },
    {
      step: "Shipping",
      actor: "Delivery Logistics",
      timestamp: "2023-07-29 16:00",
      details: "Shipped to distribution",
    },
  ]

  return (
    <AuthGuard allowedRoles={["laboratory"]}>
      <div className="min-h-screen bg-background">
        {/* Header */}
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
                <span className="font-semibold text-xl">Batch Details</span>
              </div>
            </div>
            {/* Right Side Navigation */}
            <nav className="flex items-center gap-6">
              {navItems.map(({ label, path }) => (
                <Link
                  key={label}
                  href={path}
                  className="group relative text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  <span
                    className="absolute -left-3 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-green-500 opacity-0 transition-opacity group-hover:opacity-100"
                  ></span>
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold mb-6">Batch #20230815-001</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Metadata */}
            <Card>
              <CardHeader>
                <CardTitle>Metadata</CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  {metadata.map(({ label, value, highlight }) => (
                    <div key={label}>
                      <dt className="font-medium text-foreground">{label}</dt>
                      <dd className={highlight ? "text-green-600 font-semibold" : ""}>
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>

            {/* Provenance Trail */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Provenance Trail</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-muted text-foreground">
                        <th className="px-4 py-2 text-left">Step</th>
                        <th className="px-4 py-2 text-left">Actor</th>
                        <th className="px-4 py-2 text-left">Timestamp</th>
                        <th className="px-4 py-2 text-left">Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {provenanceTrail.map((row, i) => (
                        <tr key={i} className="border-t">
                          <td className="px-4 py-2">{row.step}</td>
                          <td className="px-4 py-2">{row.actor}</td>
                          <td className="px-4 py-2">{row.timestamp}</td>
                          <td className="px-4 py-2">{row.details}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-6">
            <Button className="bg-primary text-white">Export Data</Button>
            <Button variant="secondary">View on Blockchain</Button>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}