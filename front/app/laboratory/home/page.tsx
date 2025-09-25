"use client";

import { useState } from "react";
import { Leaf, LogOut, Eye, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LaboratoryHome() {
  const router = useRouter();

  const sampleBatches = [
    { id: "BTCH-2023-001", supplier: "Green Herbs Co.", material: "Ashwagandha Root", quantity: "500 kg", status: "Received", assignedDate: "2023-10-26" },
    { id: "BTCH-2023-002", supplier: "Organic Farms Ltd.", material: "Turmeric Rhizome", quantity: "300 kg", status: "Testing", assignedDate: "2023-10-27" },
    { id: "BTCH-2023-003", supplier: "Nature's Bounty", material: "Neem Leaves", quantity: "400 kg", status: "Awaiting Results", assignedDate: "2023-10-28" },
    { id: "BTCH-2023-004", supplier: "Herbal Solutions Inc.", material: "Saffron Threads", quantity: "10 kg", status: "Received", assignedDate: "2023-10-29" },
    { id: "BTCH-2023-005", supplier: "AyurSource", material: "Triphala Powder", quantity: "250 kg", status: "Testing", assignedDate: "2023-10-30" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Received":
        return "bg-green-100 text-green-800";
      case "Testing":
        return "bg-yellow-100 text-yellow-800";
      case "Awaiting Results":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleLogout = () => {
    router.push("/laboratory/Login");
  };

  // 👇 State for active filter
  const [activeTab, setActiveTab] = useState("All");

  // 👇 Filter logic
  const filteredBatches =
    activeTab === "All"
      ? sampleBatches
      : sampleBatches.filter((batch) => batch.status === activeTab);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Leaf className="w-6 h-6 text-green-500" />
            <span className="text-xl font-semibold text-gray-800">AyurChain</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Title and New Batch Button */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Assigned Batches</h1>
            <p className="text-gray-600 mt-1">
              Track and manage your assigned batches through the supply chain
            </p>
          </div>
          <Link href="/laboratory/form">
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <Plus className="w-4 h-4" />
              New Batch
            </button>
          </Link>
        </div>

        {/* Tabs */}
<div className="mb-6">
  <div className="border-b border-gray-200">
    <nav className="flex space-x-8">
      {["All Batches", "Received", "Testing", "Awaiting Results"].map((tab) => (
        <button
          key={tab}
          onClick={() =>
            setActiveTab(tab === "All Batches" ? "All" : tab)
          }
          className={`py-2 px-1 text-sm font-medium ${
            activeTab === (tab === "All Batches" ? "All" : tab)
              ? "border-b-2 border-green-500 text-green-600"
              : "border-b-2 border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          {tab}
          {tab === "All Batches" && (
            <span className="ml-2 bg-green-100 text-green-800 py-0.5 px-2 rounded-full text-xs">
              {sampleBatches.length}
            </span>
          )}
        </button>
      ))}
    </nav>
  </div>
</div>


        {/* Batch Table */}
        <div className="bg-white rounded-lg shadow">
          {/* Table Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="grid grid-cols-7 gap-4 text-sm font-medium text-gray-500">
              <div>Batch ID</div>
              <div>Supplier</div>
              <div>Material</div>
              <div>Quantity</div>
              <div>Status</div>
              <div>Assigned Date</div>
              <div>Actions</div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-200">
            {filteredBatches.map((batch) => (
              <div key={batch.id} className="px-6 py-4 hover:bg-gray-50">
                <div className="grid grid-cols-7 gap-4 items-center">
                  <div className="font-medium text-gray-900">{batch.id}</div>
                  <div className="text-gray-600">{batch.supplier}</div>
                  <div className="text-gray-600">{batch.material}</div>
                  <div className="text-gray-600">{batch.quantity}</div>
                  <div>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                        batch.status
                      )}`}
                    >
                      {batch.status}
                    </span>
                  </div>
                  <div className="text-gray-600">{batch.assignedDate}</div>
                  <div>
                    <Link href="/laboratory/details">
                      <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-green-600 hover:bg-green-50 rounded-md transition-colors">
                        <Eye className="w-4 h-4" />
                        View Details
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}

            {filteredBatches.length === 0 && (
              <div className="px-6 py-8 text-center text-gray-500 text-sm">
                No batches found for "{activeTab}".
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
