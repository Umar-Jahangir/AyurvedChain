"use client";

import { Leaf, LogOut, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LaboratoryDetails() {
  const router = useRouter();

  const batchData = {
    batchId: "20230815-001",
    product: "Turmeric Powder", 
    quantity: "500 kg",
    harvestDate: "2023-07-15",
    processingDate: "2023-07-20",
    qaStatus: "Passed"
  };

  const provenanceTrail = [
    {
      step: "Harvest",
      actor: "Ramesh Patel",
      timestamp: "2023-07-15 10:00",
      details: "Harvested 500 kg of turmeric"
    },
    {
      step: "Processing", 
      actor: "Ayurvedic Processing Unit",
      timestamp: "2023-07-20 14:00",
      details: "Processed turmeric into powder"
    },
    {
      step: "Quality Check",
      actor: "Dr. Priya Sharma", 
      timestamp: "2023-07-25 09:00",
      details: "Quality check passed"
    },
    {
      step: "Packaging",
      actor: "Packaging Unit",
      timestamp: "2023-07-26 11:00", 
      details: "Packaged into 500g units"
    },
    {
      step: "Shipping",
      actor: "Delivery Logistics",
      timestamp: "2023-07-27 16:00",
      details: "Shipped to distributor"
    }
  ];

  const handleLogout = () => {
    router.push('/laboratory/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Link href="/laboratory/home">
              <ArrowLeft className="w-5 h-5 text-gray-600 hover:text-gray-800 cursor-pointer" />
            </Link>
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
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            {`Batch #${batchData.batchId}`}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Metadata Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Metadata</h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Batch ID</span>
                  <span className="font-medium">{batchData.batchId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Product</span>
                  <span className="font-medium">{batchData.product}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantity</span>
                  <span className="font-medium">{batchData.quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Harvest Date</span>
                  <span className="font-medium">{batchData.harvestDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Processing Date</span>
                  <span className="font-medium">{batchData.processingDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">QA Status</span>
                  <span className="inline-flex px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                    {batchData.qaStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Provenance Trail Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Provenance Trail</h2>
              
              {/* Trail Header */}
              <div className="grid grid-cols-4 gap-4 pb-3 mb-4 border-b border-gray-200">
                <div className="text-sm font-medium text-gray-500">STEP</div>
                <div className="text-sm font-medium text-gray-500">ACTOR</div>
                <div className="text-sm font-medium text-gray-500">TIMESTAMP</div>
                <div className="text-sm font-medium text-gray-500">DETAILS</div>
              </div>

              {/* Trail Items */}
              <div className="space-y-4">
                {provenanceTrail.map((item, index) => (
                  <div key={index} className="grid grid-cols-4 gap-4 py-3 border-b border-gray-100 last:border-b-0">
                    <div className="flex items-center">
                      <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-full mr-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      </div>
                      <span className="font-medium text-gray-900">{item.step}</span>
                    </div>
                    <div className="text-gray-600">{item.actor}</div>
                    <div className="text-gray-600 text-sm">{item.timestamp}</div>
                    <div className="text-gray-600 text-sm">{item.details}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}