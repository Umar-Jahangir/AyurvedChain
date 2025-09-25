"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"

const codes = [
  { id: "a7b3c1d9-e5f6-4a8b-9c1d-0e2fa6b8c7d", status: "Generated" },
  { id: "f8e7d6c5-b4a3-4f2e-8d1c-0b9a8c7d6e5f", status: "Affixed (Manual)" },
  { id: "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d", status: "First Scanned" },
  { id: "6e7f8a9b-0c1d-4e2f-3a4b-5c6d7e8f9a0b", status: "Generated" },
  { id: "d1e2f3a4-b5c6-4d7e-8f9a-0b1c2d3e4f5a", status: "Affixed (Manual)" },
  { id: "9a8b7c6d-5e4f-4a3b-2c1d-0e9f8a7b6c5d", status: "First Scanned" },
]

export default function CodePage() {
  const router = useRouter()

  const statusClasses = {
    "Generated": "bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm",
    "Affixed (Manual)": "bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full text-sm",
    "First Scanned": "bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm",
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={() => router.push("/manufacturer/home")}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <Leaf className="w-6 h-6 text-green-600" />
          <span className="font-bold text-lg">AyurChain</span>
        </div>
        <Button variant="outline" onClick={() => router.push("/manufacturer/login")}>
          Logout
        </Button>
      </div>

      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Serial Code Management</h1>
        <p className="text-gray-600">
          Generate and manage unique serial codes for product traceability.
        </p>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow p-4">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th className="py-3">Code ID</th>
              <th className="py-3">Status</th>
              <th className="py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {codes.map((code) => (
              <tr key={code.id} className="border-b">
                <td className="py-3 text-gray-800">{code.id}</td>
                <td className="py-3">
                  <span className={statusClasses[code.status as keyof typeof statusClasses]}>
                    {code.status}
                  </span>
                </td>
                <td className="py-3">
                  <button className="text-green-600 hover:underline font-medium">
                    Generate QR
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
