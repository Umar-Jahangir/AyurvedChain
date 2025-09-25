"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ConfirmPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => router.back()}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <Leaf className="w-6 h-6 text-green-600" />
          <span className="font-bold text-lg">AyurChain</span>
        </div>
        <Button
          variant="outline"
          onClick={() => router.push("/manufacturer/login")}
        >
          Logout
        </Button>
      </div>

      {/* Page Title */}
      <h1 className="text-2xl font-bold mb-6">Confirm Batch Details</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Raw Materials Used */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Raw Materials Used</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full border-collapse">
              <thead>
                <tr className="text-left border-b">
                  <th className="py-2">Batch ID</th>
                  <th className="py-2">Material</th>
                  <th className="py-2">Weight (kg)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-2">B12345</td>
                  <td>Ashwagandha Root</td>
                  <td>50</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2">B67890</td>
                  <td>Turmeric Rhizome</td>
                  <td>30</td>
                </tr>
                <tr>
                  <td className="py-2">B24680</td>
                  <td>Ginger Root</td>
                  <td>20</td>
                </tr>
              </tbody>
              <tfoot>
                <tr className="font-bold border-t">
                  <td colSpan={2} className="py-2">Total Weight</td>
                  <td>100</td>
                </tr>
              </tfoot>
            </table>
          </CardContent>
        </Card>

        {/* Finished Product */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Finished Product</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p><span className="text-gray-600">Product Name:</span> <strong>Herbal Elixir</strong></p>
              <p><span className="text-gray-600">Production Date:</span> 2024-03-15</p>
              <p><span className="text-gray-600">Expiry Date:</span> 2026-03-14</p>
              <p><span className="text-gray-600">Unit Count:</span> 1000</p>
            </CardContent>
          </Card>

          {/* Action */}
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <Button
                className="w-full bg-green-600 hover:bg-green-700"
                onClick={() => router.push("/manufacturer/code")}
              >
                Finalize Batch & Generate QR Codes
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
