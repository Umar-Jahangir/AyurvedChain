"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Leaf, User, FileText } from "lucide-react";

interface Batch {
  id: string;
  product: string;
  quantity: string;
  status: "Pending" | "In Progress" | "Completed";
  txId?: string;
}

const dummyBatches: Batch[] = [
  { id: "BTC001", product: "Ashwagandha Root", quantity: "500 kg", status: "Pending" },
  { id: "BTC002", product: "Turmeric Powder", quantity: "300 kg", status: "Pending" },
  { id: "BTC003", product: "Neem Leaves", quantity: "400 kg", status: "In Progress" },
  { id: "BTC004", product: "Triphala Churna", quantity: "250 kg", status: "Completed" },
];

export default function BatchManagement() {
  const router = useRouter();
  const [filter, setFilter] = useState<"All" | "Pending" | "In Progress" | "Completed">("All");

  const filtered = filter === "All" ? dummyBatches : dummyBatches.filter(b => b.status === filter);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("processor");
    router.push("/processor/login"); 
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header*/}
      <header className="bg-white shadow px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center space-x-2">
            <Leaf className="h-6 w-6 text-green-600" />
            <span className="text-lg font-bold text-gray-900">AyurChain</span>
        </div>
        <div className="flex items-center space-x-4">
          <Button 
            variant="outline" 
            onClick={() => router.push("/processor/report")}
            className="flex items-center space-x-2"
          >
            <FileText className="h-4 w-4" />
            <span>Reports</span>
          </Button>
          <Button variant="destructive" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </header>

      {/*Page Content */}
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Batch Management</h1>
          <Button onClick={() => router.push("/processor/form")}>
            + Create New Batch
          </Button>
        </div>

        {/* Filters */}
        <div className="flex space-x-4 mb-4">
          {["All", "Pending", "In Progress", "Completed"].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-4 py-2 rounded-md ${
                filter === f ? "bg-green-600 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Batch ID</th>
                <th className="p-3">Product</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(batch => (
                <tr key={batch.id} className="border-t">
                  <td className="p-3">{batch.id}</td>
                  <td className="p-3">{batch.product}</td>
                  <td className="p-3">{batch.quantity}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        batch.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : batch.status === "In Progress"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {batch.status}
                    </span>
                  </td>
                  <td className="p-3">
                    {batch.status === "Completed" && (
                      <Button
                        size="sm"
                        onClick={() => router.push("/processor/transfer")}
                      >
                        Dispatch
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}